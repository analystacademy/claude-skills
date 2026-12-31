import { writeFile, mkdir, rm, readdir, rename } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const BASE = process.env.ES_BASE || 'https://raw.githubusercontent.com/analystacademy/claude-skills/tmp-executive-summary-assets/';
const FILES = {
  "index.html": "22be6d651f6742272f491e1d7a3cba9062c682e8b9c5331a0d131c123cc96be9",
  "the-executive-summary.pdf": "f48d8ee065c9b7b0b43197448c58b0706c33281b57fcb9f05fa126761f658533",
  "cover-preview.webp": "82e2b7678e5e6278ba4f2373a0183c23b0f637d7e3912d70e3a24db4fc445a62",
  "og.jpg": "3e8af75609dc32175d561e468711512c69c4a9f0913eebc7e54f2747df1c06e3"
};
const KEEP = new Set(['public', 'node_modules', 'package.json', 'package-lock.json', 'build.mjs', 'vercel.json']);
await mkdir('public', { recursive: true });
for (const name of await readdir('.')) {
  if (KEEP.has(name) || name.startsWith('.')) continue;
  await rename(name, 'public/' + name);
}
await mkdir('public/executive-summary', { recursive: true });
for (const [name, sha] of Object.entries(FILES)) {
  const r = await fetch(BASE + name);
  if (!r.ok) throw new Error('fetch failed ' + name + ' ' + r.status);
  const buf = Buffer.from(await r.arrayBuffer());
  const got = createHash('sha256').update(buf).digest('hex');
  if (got !== sha) throw new Error('hash mismatch for ' + name);
  await writeFile('public/executive-summary/' + name, buf);
  console.log('ok', name, buf.length);
}
console.log('public:', (await readdir('public')).join(' '));
