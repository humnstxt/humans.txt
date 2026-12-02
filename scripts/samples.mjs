// Checks every samples/*/humans.txt against the humanstxt.org conventions.
// Usage: node scripts/samples.mjs
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function check(buf) {
  const problems = [];
  const text = buf.toString('utf8');
  if (buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) problems.push('starts with a byte order mark; save as UTF-8 without BOM');
  if (Buffer.from(text, 'utf8').compare(buf) !== 0) problems.push('not valid UTF-8');
  if (/\r/.test(text)) problems.push('uses CRLF line endings; use LF');
  if (!text.endsWith('\n')) problems.push('does not end with a newline');
  const sections = [...text.matchAll(/^\/\* *([A-Z][A-Z &-]*[A-Z]) *\*\/$/gm)].map((m) => m[1]);
  if (!sections.length) problems.push('no section headings like /* TEAM */');
  if (!sections.includes('SITE')) problems.push('no /* SITE */ section');
  const update = /^\s*Last update: *(.+)$/m.exec(text)?.[1]?.trim();
  if (!update) problems.push('no "Last update:" line in /* SITE */');
  else if (!/^\d{4}\/\d{2}\/\d{2}$/.test(update) || Number.isNaN(Date.parse(update.replace(/\//g, '-')))) problems.push(`"Last update" must be YYYY/MM/DD, got "${update}"`);
  if (/@(?!\w+\b(?!\.))[\w-]+\.[a-z]{2,}/i.test(text.replace(/https?:\/\/\S+/g, ''))) problems.push('contains a plain email address; write it as "name [at] example.com" to avoid spam');
  for (const m of text.matchAll(/https?:\/\/[^\s)]+/g)) {
    const host = new URL(m[0]).hostname;
    if (!/(^|\.)example(\.com)?$|\.example$/.test(host)) problems.push(`links to a real site (${host}); samples use example.com or .example`);
  }
  return problems;
}

let failed = 0;
for (const dir of readdirSync(join(ROOT, 'samples'))) {
  const file = join(ROOT, 'samples', dir, 'humans.txt');
  const problems = check(readFileSync(file));
  if (problems.length) {
    failed++;
    console.error(`✖ samples/${dir}/humans.txt\n${problems.map((p) => `    ${p}`).join('\n')}`);
  } else console.log(`✔ samples/${dir}/humans.txt`);
}
process.exit(failed ? 1 : 0);
