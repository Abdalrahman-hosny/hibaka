import { Pool } from "pg";

type Row = Record<string, unknown>;

/**
 * Neon hands out two hosts for the same database: the direct one (IPv6 only, unreachable from
 * Vercel functions) and the pooled one with `-pooler` in the host label. We try every configured
 * connection string, then the same host with `-pooler` added, and fail fast on each attempt so a
 * bad endpoint surfaces as an error in seconds instead of a request that hangs for the full
 * function timeout.
 */
function withPooler(connectionString: string): string | null {
  try {
    const url = new URL(connectionString);
    if (url.hostname.includes("-pooler")) return null;
    const parts = url.hostname.split(".");
    if (parts.length < 2) return null;
    parts[0] = `${parts[0]}-pooler`;
    url.hostname = parts.join(".");
    return url.toString();
  } catch {
    return null;
  }
}

function connectionCandidates(): string[] {
  const out: string[] = [];
  for (const raw of [process.env.POSTGRES_URL, process.env.DATABASE_URL]) {
    const value = (raw || "").trim();
    if (!value) continue;
    if (!out.includes(value)) out.push(value);
    const pooled = withPooler(value);
    if (pooled && !out.includes(pooled)) out.push(pooled);
  }
  return out;
}

const urls = connectionCandidates();

/** True when a connection string is configured at all. */
export const usingRemoteDb = urls.length > 0;

const CONNECT_TIMEOUT_MS = Number(process.env.PG_CONNECT_TIMEOUT_MS || 8000);
const FAILURE_COOLDOWN_MS = 30_000;

let pool: Pool | null = null;
let poolAttempt: Promise<Pool> | null = null;
let lastFailure: { at: number; error: Error } | null = null;
let local: unknown = null;
let schemaReady: Promise<void> | null = null;

/** Host only, never the user or password, so a failure can be logged and shown safely. */
function hostOf(connectionString: string): string {
  try {
    return new URL(connectionString).host;
  } catch {
    return "(unparseable connection string)";
  }
}

async function connectRemote(): Promise<Pool> {
  const failures: string[] = [];
  for (const connectionString of urls) {
    const candidate = new Pool({
      connectionString,
      ssl: process.env.PGSSL === "disable" ? undefined : { rejectUnauthorized: false },
      max: 4,
      idleTimeoutMillis: 20_000,
      connectionTimeoutMillis: CONNECT_TIMEOUT_MS,
    });
    try {
      await candidate.query("select 1");
      return candidate;
    } catch (err) {
      failures.push(`${hostOf(connectionString)}: ${(err as Error).message}`);
      await candidate.end().catch(() => {});
    }
  }
  throw new Error(
    `No database connection could be established. Tried ${urls.length} endpoint(s): ${failures.join(" | ")}. ` +
      "Set POSTGRES_URL or DATABASE_URL to a reachable Postgres endpoint; for Neon use the -pooler host.",
  );
}

async function remote(): Promise<Pool> {
  if (pool) return pool;
  if (lastFailure && Date.now() - lastFailure.at < FAILURE_COOLDOWN_MS) throw lastFailure.error;
  if (!poolAttempt) {
    poolAttempt = connectRemote()
      .then((connected) => {
        pool = connected;
        lastFailure = null;
        return connected;
      })
      .catch((err: Error) => {
        lastFailure = { at: Date.now(), error: err };
        throw err;
      })
      .finally(() => {
        poolAttempt = null;
      });
  }
  return poolAttempt;
}

/** pglite is a development convenience only: its rows live in a temp directory and vanish. */
function localAllowed(): boolean {
  if (usingRemoteDb) return false;
  if (process.env.VERCEL) return false;
  return process.env.NODE_ENV !== "production";
}

function noDatabaseError(): Error {
  return new Error(
    "No database is configured. Set POSTGRES_URL or DATABASE_URL to a reachable Postgres endpoint. " +
      "The in-memory pglite database is only used in local development, never in production, " +
      "because orders written to it would disappear.",
  );
}

async function localDb() {
  if (!local) {
    const mod = await import("@electric-sql/pglite");
    const { mkdirSync } = await import("node:fs");
    const dir = process.env.PGLITE_DIR || "./data/pg";
    try {
      mkdirSync(dir, { recursive: true });
    } catch {
      /* already exists */
    }
    const PGlite = (mod as unknown as { PGlite: new (p: string) => unknown }).PGlite;
    local = new PGlite(dir);
  }
  return local as { query: (sql: string, params?: unknown[]) => Promise<{ rows: Row[] }> };
}

export async function query<T = Row>(sql: string, params: unknown[] = []): Promise<T[]> {
  await ensureSchema();
  if (usingRemoteDb) {
    const p = await remote();
    const res = await p.query(sql, params as unknown[]);
    return res.rows as T[];
  }
  if (!localAllowed()) throw noDatabaseError();
  const db = await localDb();
  const res = await db.query(sql, params);
  return res.rows as T[];
}

async function ensureSchema() {
  if (!schemaReady) {
    schemaReady = (async () => {
      const { SCHEMA_SQL } = await import("./schema");
      await rawRun(SCHEMA_SQL);
      const { seedIfEmpty } = await import("./seed");
      await seedIfEmpty();
    })().catch((err) => {
      schemaReady = null;
      throw err;
    });
  }
  return schemaReady;
}

async function rawRun(sql: string) {
  if (usingRemoteDb) {
    const p = await remote();
    await p.query(sql);
    return;
  }
  if (!localAllowed()) throw noDatabaseError();
  const db = (await localDb()) as unknown as {
    exec: (s: string) => Promise<unknown>;
    query: (s: string) => Promise<unknown>;
  };
  if (typeof db.exec === "function") await db.exec(sql);
  else await db.query(sql);
}
