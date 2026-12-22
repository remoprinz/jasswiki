// Prueflisten-Zeilen: sucht zu jedem Begriff einen ganzen Beispielsatz im Bestand der Zielsprache.
// Aufruf im Repo: node i18n/pruefliste/beispiel.mjs <lang> i18n/pruefliste/<lang>.tsv (Spalten mit ' ¦ ' getrennt: DE, Uebersetzung, Suchmuster, warum, Alternative)
import fs from 'node:fs';
const R = process.cwd();
const [lang, ein] = process.argv.slice(2);
const de = JSON.parse(fs.readFileSync(`${R}/src/data/jass-content-v2.json`, 'utf8'));
const tr = JSON.parse(fs.readFileSync(`${R}/src/data/i18n/${lang}.json`, 'utf8'));
const sauber = (s) => s.replace(/\u00a0/g, ' ').replace(/\s*\(siehe Begriff "[^"]+"\)/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '').replace(/\|/g, '/').replace(/^[•\-\d.]+\s*/, '').trim();
const saetze = [];
for (const [id, e] of Object.entries(tr)) {
  const teile = [e.text, ...(e.faqs || []).flatMap((f) => [f.question, f.answer])].join('\n')
    .split('\n').filter((z) => !z.startsWith('[[karten') && !z.startsWith('#') && !/^\|[-| ]+\|$/.test(z)).flatMap((z) => z.startsWith('|') ? [z.split('|').map((c) => c.trim()).filter(Boolean).join(' · ')] : [z])
    .flatMap((z) => z.split(/(?<=[.!?])\s+(?=[A-ZÀ-Ü«])/));
  for (const s of teile) if (s.trim().length > 20) saetze.push({ id, s: sauber(s) });
}
const KOPF = process.env.KOPF;
const zeilen = [];
let ohne = 0;
for (const z of fs.readFileSync(ein, 'utf8').split('\n')) {
  if (z.startsWith('## ')) { zeilen.push('', '### ' + z.slice(3), '', KOPF, '|---|---|---|---|---|---|---|'); continue; }
  if (!z.trim() || z.startsWith('#')) continue;
  const [d, t, muster, warum, alt] = z.split(' ¦ ').map((x) => x.replace(/\s*¦\s*$/, ''));
  const re = new RegExp(muster, 'u');
  const treffer = saetze.filter((x) => re.test(x.s)).sort((a, b) => a.s.length - b.s.length);
  const best = treffer.find((x) => x.s.length >= 40 && x.s.length <= 220) || treffer[0];
  if (!best) ohne++;
  const adr = best ? `${de[best.id]?.metadata?.adresse || ''} (${best.id})` : ({ fr: 'pas encore dans un article', it: 'non ancora in un articolo' }[lang] || 'noch in keinem Artikel');
  zeilen.push(`| ${d} | ${t} | ${best ? best.s : ''} | ${adr} | ${warum || ''} | ${alt || ''} | |`);
}
process.stdout.write(zeilen.join('\n') + '\n');
console.error(`${zeilen.length} Zeilen, ${ohne} ohne Beispiel`);
