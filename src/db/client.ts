import { existsSync } from 'node:fs';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';

export type NeonDatabase = ReturnType<typeof drizzle<typeof schema>>;

let cachedDb: NeonDatabase | null | undefined;

function ensureEnvLoaded(): void {
  if (!process.env.DATABASE_URL) {
    if (existsSync('.env.local')) {
      process.loadEnvFile('.env.local');
    } else if (existsSync('.env')) {
      process.loadEnvFile('.env');
    }
  }
}

/**
 * Returns a Drizzle client bound to Neon Serverless Postgres when DATABASE_URL is configured.
 * Returns null in zero-config local/test mode when no database URL is set.
 */
export function getNeonDb(): NeonDatabase | null {
  if (cachedDb !== undefined) {
    return cachedDb;
  }

  ensureEnvLoaded();

  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) {
    cachedDb = null;
    return null;
  }

  const sql = neon(databaseUrl);
  cachedDb = drizzle(sql, { schema });
  return cachedDb;
}
