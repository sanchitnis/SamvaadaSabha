import { getNeonDb } from '../src/db/client';
import { ensureTrgmExtension } from '../src/db/queries';
import { sabhaService } from '../src/services/sabhaService';

async function main() {
  const db = getNeonDb();
  if (!db) {
    console.error('DATABASE_URL is not set. Run `neon init` or configure .env.local first.');
    process.exit(1);
  }

  await ensureTrgmExtension(db);
  const count = await sabhaService.seedAllStarterBundlesToNeon();
  console.log(`Seeded ${count} starter Sabhas into Neon Postgres.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
