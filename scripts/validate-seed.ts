import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { validateSamvaadaBundle } from '../src/index';

const seedPath = resolve(process.cwd(), 'data/seeds/purushartha-alignment-r1.samvaada.md');
const content = readFileSync(seedPath, 'utf8');
const result = validateSamvaadaBundle(content);

console.log('Seed Bundle Valid:', result.valid);
console.log('Route to Quarantine:', result.routeToQuarantine);
console.log('Nodes Loaded:', result.graph?.listNodes().length ?? 0);
console.log('Edges Loaded:', result.graph?.listEdges().length ?? 0);
console.log('3-Axis Summary:', {
  Evidence: result.graph?.getThreeAxisSummary().Evidence.length ?? 0,
  Inference: result.graph?.getThreeAxisSummary().Inference.length ?? 0,
  Value: result.graph?.getThreeAxisSummary().Value.length ?? 0,
});
console.log('Warnings:', result.warnings.map((w) => `${w.code}: ${w.message}`));
if (!result.valid) {
  console.error('Errors:', result.errors);
  process.exit(1);
}
