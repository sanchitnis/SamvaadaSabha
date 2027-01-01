import { NextResponse } from 'next/server';
import { sabhaService } from '@/services/sabhaService';
import { rejectIfPublicWritesDisabled } from '@/services/writeGuard';

export async function GET() {
  return NextResponse.json({
    sabhas: await sabhaService.listSabhas(),
  });
}

export async function POST(request: Request) {
  const rejected = rejectIfPublicWritesDisabled();
  if (rejected) return rejected;

  try {
    const body = (await request.json()) as { slug?: string; bundle?: unknown };
    const rawBundle = body.bundle ?? body;
    const slugHint = typeof body.slug === 'string' ? body.slug : 'purushartha-alignment-r1';
    const result = await sabhaService.ingestBundle(slugHint, rawBundle);
    return NextResponse.json(result, { status: result.valid ? 200 : 400 });
  } catch (err) {
    return NextResponse.json(
      {
        valid: false,
        errors: [
          {
            code: 'BAD_REQUEST',
            message: err instanceof Error ? err.message : 'Invalid request payload',
          },
        ],
      },
      { status: 400 },
    );
  }
}
