import { NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";
import { SCHEMA_SQL } from "@/lib/schema";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 60;

const URL_RAW = (process.env.DATABASE_URL || process.env.POSTGRES_URL || "").trim();

function withTimeout<T>(p: Promise<T>, ms: number, label: string): Promise<T | { timeout: string }> {
  return Promise.race([
    p,
    new Promise<{ timeout: string }>((resolve) =>
      setTimeout(() => resolve({ timeout: `${label} exceeded ${ms}ms` }), ms),
    ),
  ]);
}

function statements(block: string): string[] {
  return block
    .split(/;\s*(?:\r?\n|$)/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && !s.startsWith("--"));
}

export async function GET() {
  const steps: Record<string, unknown>[] = [];
  const sql = neon(URL_RAW);

  // 1. The app's own query path: this triggers ensureSchema() + seedIfEmpty().
  try {
    const { query } = await import("@/lib/db");
    const t = Date.now();
    const rows = await withTimeout(query("select count(*)::text as c from products"), 25000, "app query");
    steps.push({ step: "app-query-products", ms: Date.now() - t, rows });
  } catch (err) {
    steps.push({ step: "app-query-products", error: String((err as Error)?.message ?? err).slice(0, 400) });
  }

  // 2. Run the schema statement by statement over the HTTP driver, timing each one.
  const all = statements(SCHEMA_SQL);
  const perStatement: Record<string, unknown>[] = [];
  for (let i = 0; i < all.length; i += 1) {
    const statement = all[i];
    const label = statement.replace(/\s+/g, " ").slice(0, 60);
    const t = Date.now();
    try {
      await withTimeout(sql.query(statement), 10000, `statement ${i}`);
      perStatement.push({ i, label, ms: Date.now() - t, ok: true });
    } catch (err) {
      perStatement.push({ i, label, ms: Date.now() - t, error: String((err as Error)?.message ?? err).slice(0, 200) });
    }
  }
  steps.push({ step: "schema-statements", count: all.length, perStatement });

  // 3. What is actually in the tables.
  try {
    const t = Date.now();
    const rows = await withTimeout(
      sql.query("select (select count(*) from products)::text as products, (select count(*) from categories)::text as categories, (select count(*) from orders)::text as orders"),
      10000,
      "counts",
    );
    steps.push({ step: "counts", ms: Date.now() - t, rows });
  } catch (err) {
    steps.push({ step: "counts", error: String((err as Error)?.message ?? err).slice(0, 200) });
  }

  return NextResponse.json({ ok: true, steps });
}
