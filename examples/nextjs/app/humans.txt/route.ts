// Next.js (App Router): serves https://your-site/humans.txt
// Easiest option: put a static file at public/humans.txt instead.
// This route is built once at build time, so "Last update" is the date of your last deploy.

export const dynamic = 'force-static';

const team = [
  { role: 'Developer', name: 'Alex Doe', website: 'https://alex.example', from: 'Lisbon, Portugal' },
  { role: 'Designer', name: 'Sam Rivera', website: 'https://sam.example', from: 'Mexico City, Mexico' },
];

export function GET() {
  const today = new Date().toISOString().slice(0, 10).replace(/-/g, '/');
  const lines = ['/* TEAM */', ''];
  for (const p of team) {
    lines.push(`\t${p.role}: ${p.name}`, `\tWebsite: ${p.website}`, `\tFrom: ${p.from}`, '');
  }
  lines.push('/* SITE */', '', `\tLast update: ${today}`, '\tLanguage: English', '\tComponents: Next.js, React', '');

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
