#!/usr/bin/env node
// Fill the /* CONTRIBUTORS */ section of your humans.txt from git history, and set "Last update"
// to the date of the latest commit. Everything else in the file is kept as you wrote it.
//
// Usage (in your repository):   node humans-from-git.mjs public/humans.txt
// Needs Node.js 18+ and git. No dependencies. Email addresses are never written.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const file = process.argv[2] ?? 'public/humans.txt';
const SECTION = '/* CONTRIBUTORS */';
const isBot = (name, email) => /\[bot\]|^dependabot|^renovate|github-actions/i.test(name) || /noreply@github\.com$/i.test(email) && /\[bot\]/.test(email);

// Count commits per author name, most active first.
const log = execFileSync('git', ['log', '--format=%aN%x09%aE'], { encoding: 'utf8' }).trim().split('\n');
const counts = new Map();
for (const line of log) {
  const [name, email = ''] = line.split('\t');
  if (!name || isBot(name, email)) continue;
  counts.set(name, (counts.get(name) ?? 0) + 1);
}
const people = [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([name]) => name);
const lastCommit = execFileSync('git', ['log', '-1', '--format=%cs'], { encoding: 'utf8' }).trim().replace(/-/g, '/');

const block = `${SECTION}\n\n${people.map((n) => `\t${n}`).join('\n')}\n`;
let text = existsSync(file) ? readFileSync(file, 'utf8') : `/* TEAM */\n\n\tYour role: Your name\n\n/* SITE */\n\n\tLast update: ${lastCommit}\n`;

// Replace the existing section (up to the next /* HEADING */), or add it before /* SITE */.
const section = /\/\* CONTRIBUTORS \*\/[\s\S]*?(?=\n\/\* [A-Z][A-Z &-]* \*\/|$)/;
if (section.test(text)) text = text.replace(section, block);
else if (text.includes('/* SITE */')) text = text.replace('/* SITE */', `${block}\n/* SITE */`);
else text = `${text.trimEnd()}\n\n${block}`;

text = /^\s*Last update:.*$/m.test(text)
  ? text.replace(/^(\s*Last update:).*$/m, `$1 ${lastCommit}`)
  : text.replace('/* SITE */\n', `/* SITE */\n\n\tLast update: ${lastCommit}\n`);

writeFileSync(file, text.replace(/\n{3,}/g, '\n\n'));
console.log(`✔ ${file}: ${people.length} contributors, last update ${lastCommit}`);
