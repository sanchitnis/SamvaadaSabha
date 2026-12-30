import { readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';

const memoryDir = resolve(process.cwd(), 'memory');

function walkMarkdown(dir: string): string[] {
  const files: string[] = [];
  for (const entry of readdirSync(dir)) {
    if (entry.startsWith('.')) {
      continue;
    }
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      files.push(...walkMarkdown(full));
    } else if (entry.endsWith('.md')) {
      files.push(full);
    }
  }
  return files;
}

const mdFiles = walkMarkdown(memoryDir);
const knownNotes = new Set(mdFiles.map((f) => basename(f, '.md')));
const errors: string[] = [];

for (const file of mdFiles) {
  const content = readFileSync(file, 'utf8');
  if (!/^---\r?\n[\s\S]*?\r?\n---/.test(content)) {
    errors.push(`Missing YAML frontmatter: ${file}`);
  }

  const wikiMatches = content.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g);
  for (const m of mdFiles.length ? wikiMatches : []) {
    const target = m[1]?.trim();
    if (target && !target.includes('XXX') && !knownNotes.has(target)) {
      errors.push(`Broken wikilink [[${target}]] in ${file}`);
    }
  }
}

if (errors.length > 0) {
  console.error('Memory vault check failed:');
  for (const e of errors) {
    console.error(` - ${e}`);
  }
  process.exit(1);
}

console.log(`Memory vault check passed (${mdFiles.length} notes verified, 0 broken wikilinks).`);
