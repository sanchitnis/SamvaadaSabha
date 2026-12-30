import { NextResponse } from 'next/server';
import { compileDeliberativeBriefMarkdown } from '@/services/briefCompiler';
import { sabhaService } from '@/services/sabhaService';

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const data = await sabhaService.getSabha(slug);
  if (!data) {
    return NextResponse.json({ error: `Sabha "${slug}" not found.` }, { status: 404 });
  }

  const { searchParams } = new URL(request.url);
  const format = searchParams.get('format') ?? 'md';

  if (format === 'jsonld') {
    return NextResponse.json(data.brief, {
      headers: {
        'Content-Disposition': `attachment; filename="${slug}-brief.jsonld"`,
      },
    });
  }

  const markdown = compileDeliberativeBriefMarkdown(data.brief);
  return new NextResponse(markdown, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Content-Disposition': `attachment; filename="${slug}-brief.md"`,
    },
  });
}
