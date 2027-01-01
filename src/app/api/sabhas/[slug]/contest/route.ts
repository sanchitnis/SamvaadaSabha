import { NextResponse } from 'next/server';
import { z } from 'zod';
import { EpistemicDomainError } from '@/domain/index';
import { sabhaService } from '@/services/sabhaService';
import { rejectIfPublicWritesDisabled } from '@/services/writeGuard';

const ContestSchema = z.object({
  targetNodeId: z.string().min(1),
  purvapakshaSummary: z.string().min(1),
  steelmanConfirmed: z.boolean(),
  divergenceAxis: z.enum(['Evidence', 'Inference', 'Value']),
  counterStatement: z.string().min(1),
  citationKeys: z.array(z.string()).optional(),
  actorId: z.string().min(1).default('verified-web-contributor'),
  actorTier: z.enum(['Verified', 'ScopedAnonymous']).default('Verified'),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const rejected = rejectIfPublicWritesDisabled();
  if (rejected) return rejected;

  const { slug } = await context.params;
  try {
    const json = await request.json();
    const parsed = ContestSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues.map((i) => i.message).join('; ') },
        { status: 400 },
      );
    }

    const input = {
      targetNodeId: parsed.data.targetNodeId,
      purvapakshaSummary: parsed.data.purvapakshaSummary,
      steelmanConfirmed: parsed.data.steelmanConfirmed,
      divergenceAxis: parsed.data.divergenceAxis,
      counterStatement: parsed.data.counterStatement,
      actorId: parsed.data.actorId,
      actorTier: parsed.data.actorTier,
      ...(parsed.data.citationKeys !== undefined
        ? { citationKeys: parsed.data.citationKeys }
        : {}),
    };

    const result = await sabhaService.contestClaim(slug, input);
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    if (err instanceof EpistemicDomainError) {
      return NextResponse.json({ code: err.code, error: err.message }, { status: 422 });
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to submit contest claim.' },
      { status: 500 },
    );
  }
}
