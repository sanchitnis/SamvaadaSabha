import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';

export type NeonDatabase = ReturnType<typeof drizzle<typeof schema>>;

let cachedDb: NeonDatabase | null | undefined;

/**
 * Returns a Drizzle client bound to Neon Serverless Postgres when DATABASE_URL is configured.
 * Returns null in zero-config local/seed mode so R0.1 prototype runs cleanly offline too.
 */
export function getNeonDb(): NeonDatabase | null {
  if (cachedDb !== undefined) {
    return cachedDb;
  }

  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) {
    cachedDb = null;
    return null;
  }

  const sql = neon(databaseUrl);
  cachedDb = drizzle(sql, { schema });
  return cachedDb;
}
