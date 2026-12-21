import { Pool } from "pg";

type Row = Record<string, unknown>;

const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL || "";

let pool: Pool | null = null;
let local: unknown = null;
let schemaReady: Promise<void> | null = null;

async function remote() {
  if (!pool) {
    pool = new Pool({
      connectionString,
      ssl: process.env.PGSSL === "disable" ? undefined : { rejectUnauthorized: false },
      max: 4,
      idleTimeoutMillis: 20_000,
    });
  }
  return pool;
}

async function localDb() {
  if (!local) {
    const mod = await import("@electric-sql/pglite");
    const { mkdirSync } = await import("node:fs");
    const dir = process.env.PGLITE_DIR || (process.env.VERCEL ? "/tmp/hibaka-pg" : "./data/pg");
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

export const usingRemoteDb = connectionString.length > 0;

export async function query<T = Row>(sql: string, params: unknown[] = []): Promise<T[]> {
  await ensureSchema();
  if (usingRemoteDb) {
    const p = await remote();
    const res = await p.query(sql, params as unknown[]);
    return res.rows as T[];
  }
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
  const db = (await localDb()) as unknown as {
    exec: (s: string) => Promise<unknown>;
    query: (s: string) => Promise<unknown>;
  };
  if (typeof db.exec === "function") await db.exec(sql);
  else await db.query(sql);
}
