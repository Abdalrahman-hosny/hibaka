import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function describe(raw: string | undefined) {
  if (!raw) return "(missing)";
  try {
    const url = new URL(raw);
    return `${url.host}${url.search || ""}`.replace(/:[^:@/]+@/, ":***@");
  } catch {
    return "(unparseable)";
  }
}

function withTimeout<T>(p: Promise<T>, ms: number, label: string): Promise<T | { timeout: string }> {
  return Promise.race([
    p,
    new Promise<{ timeout: string }>((resolve) =>
      setTimeout(() => resolve({ timeout: `${label} exceeded ${ms}ms` }), ms),
    ),
  ]);
}

export async function GET() {
  const steps: Record<string, unknown>[] = [];
  const raw = process.env.DATABASE_URL || process.env.POSTGRES_URL || "";
  const rawPooled = process.env.POSTGRES_URL || process.env.DATABASE_URL || "";

  steps.push({
    step: "env",
    region: process.env.VERCEL_REGION ?? "(none)",
    DATABASE_URL: describe(process.env.DATABASE_URL),
    POSTGRES_URL: describe(process.env.POSTGRES_URL),
    node: process.version,
  });

  // 1. HTTP driver (fetch based, no sockets)
  try {
    const { neon } = await import("@neondatabase/serverless");
    const t = Date.now();
    const sql = neon(raw);
    const rows = await withTimeout(sql.query("select 1 as ok"), 12000, "http driver");
    steps.push({ step: "http-driver", ms: Date.now() - t, rows });
  } catch (err) {
    steps.push({ step: "http-driver", error: String((err as Error)?.message ?? err) });
  }

  // 2. WebSocket pool (what the app currently uses)
  try {
    const mod = await import("@neondatabase/serverless");
    const ws = await import("ws");
    mod.neonConfig.webSocketConstructor = (ws.default ?? ws) as never;
    const t = Date.now();
    const pool = new mod.Pool({ connectionString: rawPooled, connectionTimeoutMillis: 8000, max: 1 });
    const rows = await withTimeout(pool.query("select 1 as ok"), 12000, "ws pool");
    await pool.end().catch(() => {});
    steps.push({ step: "ws-pool", ms: Date.now() - t, rows });
  } catch (err) {
    steps.push({ step: "ws-pool", error: String((err as Error)?.message ?? err) });
  }

  // 3. Plain TCP reachability to the host on 443, and DNS result
  try {
    const url = new URL(raw);
    const dns = await import("node:dns/promises");
    const t = Date.now();
    const [v4, v6] = await Promise.all([
      dns.resolve4(url.hostname).catch(() => []),
      dns.resolve6(url.hostname).catch(() => []),
    ]);
    steps.push({ step: "dns", host: url.hostname, ms: Date.now() - t, v4, v6 });
  } catch (err) {
    steps.push({ step: "dns", error: String((err as Error)?.message ?? err) });
  }

  return NextResponse.json({ ok: true, steps });
}
