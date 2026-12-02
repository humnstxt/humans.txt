// Cloudflare Workers: serves /humans.txt in front of any site.
// Add a route like example.com/humans.txt to this Worker, and update LAST_UPDATE when the team changes.
const LAST_UPDATE = '2026/12/01';

const team = [
  { role: 'Developer', name: 'Alex Doe', website: 'https://alex.example', from: 'Lisbon, Portugal' },
  { role: 'Designer', name: 'Sam Rivera', website: 'https://sam.example', from: 'Mexico City, Mexico' },
];

export default {
  async fetch() {
    const body = [
      '/* TEAM */',
      '',
      ...team.flatMap((p) => [`\t${p.role}: ${p.name}`, `\tWebsite: ${p.website}`, `\tFrom: ${p.from}`, '']),
      '/* SITE */',
      '',
      `\tLast update: ${LAST_UPDATE}`,
      '\tLanguage: English',
      '',
    ].join('\n');

    return new Response(body, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' },
    });
  },
};
