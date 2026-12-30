import { EpistemicGraph, SabhaEdge, SabhaNode } from '../domain/index';
import { BundleSource, SamvaadaBundle } from '../ingestion/index';

export interface DivergenceItem {
  edgeId: string;
  sourceKey: string;
  targetKey: string;
  sourceStatement: string;
  targetStatement: string;
  rationale?: string;
}

export interface DeliberativeBrief {
  '@context': 'https://schema.org';
  '@type': 'DeliberativeBrief';
  slug: string;
  title: string;
  domainCategory: string;
  subdomain: string;
  framingQuestion: string;
  generatedAt: string;
  convergedSiddhanta: SabhaNode[];
  divergenceMap: {
    Evidence: DivergenceItem[];
    Inference: DivergenceItem[];
    Value: DivergenceItem[];
  };
  purvapakshaSummaries: Array<{
    id: string;
    statement: string;
    steelmanVerified: boolean;
  }>;
  anirnitaOpenDebates: Array<{
    id: string;
    outcome: string;
    summary?: string;
    prayojana?: string;
  }>;
  falsificationTriggers: string[];
  citationManifest: BundleSource[];
}

export function compileDeliberativeBrief(
  bundle: SamvaadaBundle,
  graph: EpistemicGraph,
): DeliberativeBrief {
  const nodes = graph.listNodes();
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const axisSummary = graph.getThreeAxisSummary();

  const mapEdges = (edges: readonly SabhaEdge[]): DivergenceItem[] =>
    edges.map((e) => {
      const src = nodeMap.get(e.sourceNodeId);
      const tgt = nodeMap.get(e.targetNodeId);
      return {
        edgeId: e.id,
        sourceKey: src?.canonicalKey ?? e.sourceNodeId,
        targetKey: tgt?.canonicalKey ?? e.targetNodeId,
        sourceStatement: src?.statement ?? '',
        targetStatement: tgt?.statement ?? '',
        ...(e.rationale !== undefined ? { rationale: e.rationale } : {}),
      };
    });

  const convergedSiddhanta = nodes.filter(
    (n) => n.livingState === 'ProvisionalSiddhanta',
  );

  const purvapakshaSummaries = nodes
    .filter((n) => n.nodeType === 'Purvapaksha')
    .map((n) => ({
      id: n.canonicalKey,
      statement: n.statement,
      steelmanVerified: n.steelmanVerified,
    }));

  const anirnitaOpenDebates = bundle.syntheses
    .filter((s) => s.outcome === 'ANIRNITA' || s.outcome === 'SIDDHANTA_WITH_DISSENT')
    .map((s) => ({
      id: s.id,
      outcome: s.outcome,
      ...(s.summary !== undefined ? { summary: s.summary } : {}),
      ...(s.prayojana !== undefined ? { prayojana: s.prayojana } : {}),
    }));

  const falsificationTriggers = Array.from(
    new Set(bundle.nodes.flatMap((n) => n.falsification_triggers)),
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'DeliberativeBrief',
    slug: bundle.sabha.slug,
    title: bundle.sabha.title,
    domainCategory: bundle.sabha.domain_category,
    subdomain: bundle.sabha.subdomain,
    framingQuestion: bundle.sabha.framing_question,
    generatedAt: new Date().toISOString(),
    convergedSiddhanta,
    divergenceMap: {
      Evidence: mapEdges(axisSummary.Evidence),
      Inference: mapEdges(axisSummary.Inference),
      Value: mapEdges(axisSummary.Value),
    },
    purvapakshaSummaries,
    anirnitaOpenDebates,
    falsificationTriggers,
    citationManifest: bundle.sources,
  };
}

export function compileDeliberativeBriefMarkdown(brief: DeliberativeBrief): string {
  const lines: string[] = [
    `# Deliberative Brief: ${brief.title}`,
    '',
    `**Domain:** ${brief.domainCategory} → ${brief.subdomain}`,
    `**Framing Question (Saṃśaya):** ${brief.framingQuestion}`,
    `**Generated:** ${brief.generatedAt}`,
    '',
    '---',
    '',
    '## 1. Points of Convergence (Provisional Siddhānta)',
  ];

  if (brief.convergedSiddhanta.length === 0) {
    lines.push('*No nodes have reached Provisional Siddhānta yet.*');
  } else {
    for (const node of brief.convergedSiddhanta) {
      lines.push(`- **${node.canonicalKey}:** ${node.statement}`);
    }
  }

  lines.push('', '## 2. Three-Axis Divergence Map');

  const renderAxis = (label: string, items: DivergenceItem[]) => {
    lines.push('', `### ${label}`);
    if (items.length === 0) {
      lines.push('*None recorded.*');
      return;
    }
    for (const item of items) {
      lines.push(
        `- **${item.sourceKey} → ${item.targetKey}:** ${item.sourceStatement}${
          item.rationale ? ` *(Rationale: ${item.rationale})*` : ''
        }`,
      );
    }
  };

  renderAxis('Evidentiary Divergence (Pramāṇa)', brief.divergenceMap.Evidence);
  renderAxis('Inferential Divergence (Tarka)', brief.divergenceMap.Inference);
  renderAxis('Axiomatic / Value Divergence', brief.divergenceMap.Value);

  lines.push('', '## 3. Best Opposing Views (Pūrvapakṣa / Steelman)');
  if (brief.purvapakshaSummaries.length === 0) {
    lines.push('*No counter-views recorded yet.*');
  } else {
    for (const p of brief.purvapakshaSummaries) {
      lines.push(
        `- **${p.id}** (${p.steelmanVerified ? 'Steelman-Verified' : 'Pending Endorsement'}): ${p.statement}`,
      );
    }
  }

  lines.push('', '## 4. Open Debates (Anirṇīta & Preserved Dissent)');
  if (brief.anirnitaOpenDebates.length === 0) {
    lines.push('*None recorded.*');
  } else {
    for (const d of brief.anirnitaOpenDebates) {
      lines.push(
        `- **${d.id} [${d.outcome}]:** ${d.summary ?? ''}${
          d.prayojana ? ` — *Impact (Prayojana):* ${d.prayojana}` : ''
        }`,
      );
    }
  }

  lines.push('', '## 5. Falsification Triggers & Adversarial Scenarios');
  if (brief.falsificationTriggers.length === 0) {
    lines.push('*None recorded.*');
  } else {
    for (const trigger of brief.falsificationTriggers) {
      lines.push(`- ${trigger}`);
    }
  }

  lines.push('', '## 6. Pramāṇa Citation Manifest');
  if (brief.citationManifest.length === 0) {
    lines.push('*No sources registered.*');
  } else {
    for (const src of brief.citationManifest) {
      lines.push(
        `- **${src.key}** [\`${src.status}\`]: ${src.citation}${src.locator ? ` (${src.locator})` : ''}`,
      );
    }
  }

  return lines.join('\n');
}
