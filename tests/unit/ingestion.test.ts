import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { SabhaNode, validateSamvaadaBundle } from '../../src/index.js';

describe('Samvaada Bundle Ingestion & Validator — ST-201', () => {
  it('validates the real purushartha-alignment Round 1 seed bundle', () => {
    const seedPath = resolve(process.cwd(), 'data/seeds/purushartha-alignment-r1.samvaada.md');
    const markdown = readFileSync(seedPath, 'utf8');

    const result = validateSamvaadaBundle(markdown);
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
    expect(result.routeToQuarantine).toBe(false);
    expect(result.bundle?.sabha.slug).toBe('purushartha-alignment-r1');
    expect(result.graph?.listNodes().length).toBe(7);

    const axes = result.graph?.getThreeAxisSummary();
    expect(axes?.Value.length).toBe(1);
    expect(axes?.Inference.length).toBe(2);
    expect(axes?.Evidence.length).toBe(0);
  });

  it('flags missing Pramana citations and detects trigram duplicate hints without LLM calls', () => {
    const existing: SabhaNode[] = [
      {
        id: 'existing-1',
        canonicalKey: 'A-000-claim',
        nodeType: 'Claim',
        livingState: 'Contested',
        statement: 'The purushartha sequence dharma artha kama acts as a constraint-first ordering oriented toward moksha.',
        steelmanVerified: false,
        hasPramana: true,
        isPracticeSandbox: false,
        aiAssisted: false,
        createdByActorId: 'actor-1',
        createdAt: '2026-12-30T00:00:00Z',
      },
    ];

    const jsonBundle = {
      bundle_version: '0.1',
      sabha: {
        slug: 'test-sabha',
        title: 'Test Sabha',
        domain_category: 'Governance & Public Policy',
        subdomain: 'Public Policy & Legislation',
        framing_question: 'Should X apply?',
        human_steward: 'Test Steward',
      },
      nodes: [
        {
          id: 'new-claim',
          type: 'Claim',
          statement: 'The purushartha sequence dharma artha kama acts as a constraint-first ordering oriented toward moksha!',
          citations: [],
        },
      ],
    };

    const result = validateSamvaadaBundle(jsonBundle, { existingNodes: existing });
    expect(result.valid).toBe(true);
    expect(result.duplicateHints.length).toBe(1);
    expect(result.warnings.some((w) => w.code === 'MISSING_PRAMANA')).toBe(true);
    expect(result.warnings.some((w) => w.code === 'DUPLICATE_HINT')).toBe(true);
  });

  it('rejects bundles containing cyclic edges', () => {
    const cyclicBundle = {
      bundle_version: '0.1',
      sabha: {
        slug: 'cyclic',
        title: 'Cyclic Test',
        domain_category: 'Ethics, Culture & Values',
        subdomain: 'Value, Cultural & Lifestyle Debates',
        framing_question: 'Is A cyclic?',
        human_steward: 'Steward',
      },
      nodes: [
        { id: 'a', type: 'Claim', statement: 'Claim A', citations: ['S1'] },
        { id: 'b', type: 'Reasoning', statement: 'Reason B', citations: ['S1'] },
      ],
      edges: [
        { from: 'a', to: 'b', type: 'SUPPORTS' },
        { from: 'b', to: 'a', type: 'REFINES' },
      ],
    };

    const result = validateSamvaadaBundle(cyclicBundle);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.code === 'CYCLE_DETECTED')).toBe(true);
  });
});
