import { getNeonDb } from '../src/db/client';
import { syncSeedContent } from '../src/services/seedSync';
import { getAllStarterBundles } from '../src/services/starterBundles';

async function main() {
  const db = getNeonDb();
  if (!db) {
    console.error('DATABASE_URL is not set. Configure .env.local first.');
    process.exit(1);
  }
  const apply = process.argv.includes('--apply');
  for (const bundle of getAllStarterBundles()) {
    for (const change of await syncSeedContent(db, bundle, apply)) console.log(change);
  }
  console.log(apply ? 'Done.' : 'Dry run. Add --apply to write these changes.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
