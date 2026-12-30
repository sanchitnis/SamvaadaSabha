export type TerminologyMode = 'dual' | 'plain' | 'nyaya';

export interface TermEntry {
  key: string;
  plain: string;
  nyaya: string;
  devanagari: string;
  gloss: string;
}

export const DUAL_TERMS: Record<string, TermEntry> = {
  pramana: {
    key: 'pramana',
    plain: 'Evidence & Sources',
    nyaya: 'Pramāṇa',
    devanagari: 'प्रमाण',
    gloss: 'Verifiable data, primary records, explicit inference, or perception backing a claim.',
  },
  purvapaksha: {
    key: 'purvapaksha',
    plain: 'Best Opposing View (Steelman)',
    nyaya: 'Pūrvapakṣa',
    devanagari: 'पूर्वपक्ष',
    gloss: 'The strongest, fairest formulation of an opposing stance—endorsed by its proponents before rebuttal.',
  },
  tarka: {
    key: 'tarka',
    plain: 'Causal & Logical Reasoning',
    nyaya: 'Tarka',
    devanagari: 'तर्क',
    gloss: 'Explicit causal chain, assumptions, and falsification conditions linking evidence to a conclusion.',
  },
  siddhanta: {
    key: 'siddhanta',
    plain: 'Provisional Synthesis',
    nyaya: 'Siddhānta',
    devanagari: 'सिद्धान्त',
    gloss: 'Settled or provisional convergence given current evidence and reasoning—always revisable.',
  },
  anirnita: {
    key: 'anirnita',
    plain: 'Unsettled Open Debate',
    nyaya: 'Anirṇīta',
    devanagari: 'अनिर्णीत',
    gloss: 'A genuinely unresolved point preserved honestly with both sides recorded.',
  },
  samsaya: {
    key: 'samsaya',
    plain: 'Framing Doubt / Question',
    nyaya: 'Saṃśaya',
    devanagari: 'संशय',
    gloss: 'The precise open question showing why two competing views remain contested.',
  },
};

export function formatTerm(key: keyof typeof DUAL_TERMS, mode: TerminologyMode): string {
  const entry = DUAL_TERMS[key];
  if (!entry) return String(key);
  if (mode === 'plain') return entry.plain;
  if (mode === 'nyaya') return `${entry.nyaya} (${entry.devanagari})`;
  return `${entry.plain} (${entry.nyaya})`;
}
