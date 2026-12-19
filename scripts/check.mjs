import { existsSync, readFileSync } from 'node:fs';

const site = new URL('../site/', import.meta.url);
const read = (path) => readFileSync(new URL(path, site), 'utf8');
const errors = [];

const languages = JSON.parse(read('i18n/languages.json'));
const keySets = languages.map(({ code }) => ({ code, keys: new Set(Object.keys(JSON.parse(read(`i18n/${code}/ui.json`)))) }));
const [reference] = keySets;

for (const { code, keys } of keySets) {
  for (const key of reference.keys) if (!keys.has(key)) errors.push(`i18n/${code}/ui.json: missing "${key}"`);
  for (const key of keys) if (!reference.keys.has(key)) errors.push(`i18n/${code}/ui.json: extra "${key}" (not in ${reference.code})`);
  if (!existsSync(new URL(`i18n/${code}/data.js`, site))) errors.push(`i18n/${code}/data.js: missing`);
}

const locs = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const base = locs.reduce((shortest, loc) => (loc.length < shortest.length ? loc : shortest), locs[0] ?? '');
for (const { code, path } of languages) {
  if (!locs.includes(base + path)) errors.push(`sitemap.xml: no <loc> for ${code} (${base + path})`);
  if (!existsSync(new URL(`${path}index.html`, site))) errors.push(`${path}index.html: missing page for ${code}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`i18n check passed: ${languages.length} languages, ${reference.keys.size} ui keys`);
