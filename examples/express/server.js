// Express: serves /humans.txt. "Last update" is the date the server started (your last deploy).
const express = require('express');
const app = express();

const team = [
  { role: 'Developer', name: 'Alex Doe', website: 'https://alex.example', from: 'Lisbon, Portugal' },
  { role: 'Designer', name: 'Sam Rivera', website: 'https://sam.example', from: 'Mexico City, Mexico' },
];
const lastUpdate = new Date().toISOString().slice(0, 10).replace(/-/g, '/');

const humansTxt = [
  '/* TEAM */',
  '',
  ...team.flatMap((p) => [`\t${p.role}: ${p.name}`, `\tWebsite: ${p.website}`, `\tFrom: ${p.from}`, '']),
  '/* SITE */',
  '',
  `\tLast update: ${lastUpdate}`,
  '\tLanguage: English',
  '\tComponents: Express, Node.js',
  '',
].join('\n');

app.get('/humans.txt', (req, res) => res.type('text/plain; charset=utf-8').send(humansTxt));

// Or serve a static public/humans.txt:
// app.use(express.static('public'));

app.listen(3000);
