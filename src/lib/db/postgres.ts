import { Pool } from "pg";

let pool: Pool | null = null;
let schemaInitialized = false;

export function isPostgresConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0);
}

function getPool(): Pool {
  if (pool) return pool;
  const connectionString = process.env.DATABASE_URL!.trim();
  const isInternalOrLocal =
    connectionString.includes("localhost") ||
    connectionString.includes("127.0.0.1") ||
    connectionString.includes(".railway.internal");

  pool = new Pool({
    connectionString,
    max: 5,
    ssl: isInternalOrLocal ? false : { rejectUnauthorized: false },
  });
  return pool;
}

export async function ensurePostgresSchema(): Promise<void> {
  if (!isPostgresConfigured() || schemaInitialized) return;
  const client = getPool();
  await client.query(`
    CREATE TABLE IF NOT EXISTS examora_platform_state (
      id TEXT PRIMARY KEY,
      state_json JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  schemaInitialized = true;
}

export async function loadStateFromPostgres<T>(): Promise<T | null> {
  if (!isPostgresConfigured()) return null;
  await ensurePostgresSchema();
  const client = getPool();
  const res = await client.query<{ state_json: T }>(
    `SELECT state_json FROM examora_platform_state WHERE id = 'primary' LIMIT 1`
  );
  if (res.rows.length === 0) return null;
  return res.rows[0].state_json;
}

export async function saveStateToPostgres<T>(state: T): Promise<void> {
  if (!isPostgresConfigured()) return;
  await ensurePostgresSchema();
  const client = getPool();
  await client.query(
    `
      INSERT INTO examora_platform_state (id, state_json, updated_at)
      VALUES ('primary', $1::jsonb, NOW())
      ON CONFLICT (id)
      DO UPDATE SET state_json = EXCLUDED.state_json, updated_at = NOW()
    `,
    [JSON.stringify(state)]
  );
}
