import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { validateSamvaadaBundle } from '../../src/ingestion/index.js';
import {
  compileDeliberativeBrief,
  compileDeliberativeBriefMarkdown,
} from '../../src/services/briefCompiler.js';
import { sabhaService } from '../../src/services/sabhaService.js';

describe('Deliberative Brief Compiler & SabhaService — Sprint 2 (ST-203, ST-301, ST-302)', () => {
  it('compiles a Deliberative Brief with 3-axis divergences and Anirnita open debates', () => {
    const seedPath = resolve(process.cwd(), 'data/seeds/purushartha-alignment-r1.samvaada.md');
    const validated = validateSamvaadaBundle(readFileSync(seedPath, 'utf8'));
    expect(validated.valid).toBe(true);

    const brief = compileDeliberativeBrief(validated.bundle!, validated.graph!);
    expect(brief['@type']).toBe('DeliberativeBrief');
    expect(brief.divergenceMap.Inference.length).toBe(2);
    expect(brief.divergenceMap.Value.length).toBe(1);
    expect(brief.anirnitaOpenDebates.length).toBe(1);

    const md = compileDeliberativeBriefMarkdown(brief);
    expect(md).toContain('# Deliberative Brief:');
    expect(md).toContain('Open Debates (Anirṇīta & Preserved Dissent)');
    expect(md).toContain('Pramāṇa Citation Manifest');
  });

  it('enforces Purvapaksha gate and Sensitive-Sabha quarantine in SabhaService', async () => {
    await expect(
      sabhaService.contestClaim('purushartha-alignment-r1', {
        targetNodeId: 'A-000-claim',
        purvapakshaSummary: 'Strongest view',
        steelmanConfirmed: false,
        divergenceAxis: 'Inference',
        counterStatement: 'My rebuttal',
        actorId: 'tester-1',
        actorTier: 'Verified',
      }),
    ).rejects.toThrowError(/Purvapaksha First gate/i);

    const quarantined = await sabhaService.contestClaim('ai-audit-whistleblower-protections', {
      targetNodeId: 'whistle-claim-1',
      purvapakshaSummary: 'External auditors require legal protection before disclosure.',
      steelmanConfirmed: true,
      divergenceAxis: 'Inference',
      counterStatement: 'Escrow bodies also need cryptographic tamper logs.',
      actorId: 'anon-tester',
      actorTier: 'ScopedAnonymous',
    });
    expect(quarantined.status).toBe('quarantined');
  });
});
