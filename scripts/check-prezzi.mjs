// check-prezzi: elenca le cifre in euro fuori dal listino.
//
// I miei prezzi vivono SOLO in src/app/core/prezzi.ts e compaiono SOLO in /servizi,
// /google e /preventivo. Altrove (home, FAQ, articoli, footer, meta, JSON-LD...) una
// cifra in euro è ammessa solo se è una cifra di mercato o di terzi, marcata così:
//   - HTML: dentro un elemento con l'attributo data-mercato, es. <span data-mercato>10-15€ al giorno</span>
//   - TS:   sulla stessa riga il commento  // check-prezzi: mercato
//
// Uso: npm run check-prezzi (gira anche in prebuild: se trova qualcosa la build fallisce).
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const SCAN = ['src', 'scripts/gen-og.mjs'];
// File e cartelle dove i prezzi sono ammessi (percorsi relativi, con /).
const ALLOWED = [
  'src/app/core/prezzi.ts',
  'src/app/pages/servizi/',
  'src/app/pages/google/',
  'src/app/pages/preventivo/',
];
const EXT = /\.(html|ts|mjs)$/;
// Cifra + € / euro / EUR (anche "k€", "euros"), oppure €/EUR/euro + cifra, e le entità HTML dell'euro.
// "2 milioni di euro" e "qualche centinaio di euro" non sono prezzi.
const MONEY = /\d[\d.,]*\s*k?(?:€|euros?\b|EUR\b|&euro;|&#8364;|\\u20ac)|(?:€|&euro;|&#8364;|\bEUR|\beuro)\s*\d/i;
const MARK_TS = /\/\/\s*check-prezzi:\s*mercato/;
// Solo elementi "in linea" (span, b, strong, em): un contenitore marcato nasconderebbe anche i miei prezzi.
const MARK_HTML = /<(span|b|strong|em)\b[^>]*\sdata-mercato(?=[\s>=])[^>]*>[\s\S]*?<\/\1>/gi;
// Chi può importare il listino: le tre pagine ammesse e il SeoService (JSON-LD).
const IMPORT_PREZZI = /from\s+['"][^'"]*core\/prezzi['"]/;
const IMPORT_OK = ['src/app/core/seo.service.ts'];

function walk(p, out = []) {
  const abs = join(ROOT, p);
  if (statSync(abs).isDirectory()) {
    for (const f of readdirSync(abs)) walk(join(p, f), out);
  } else if (EXT.test(p)) out.push(p.split(sep).join('/'));
  return out;
}

const found = [];
for (const file of SCAN.flatMap((p) => walk(p))) {
  if (ALLOWED.some((a) => file === a || (a.endsWith('/') && file.startsWith(a)))) continue;
  let text = readFileSync(join(ROOT, file), 'utf8');
  // Toglie le cifre marcate come mercato mantenendo le righe (per i numeri di riga).
  if (file.endsWith('.html')) text = text.replace(MARK_HTML, (m) => m.replace(/[^\n]/g, ' '));
  text.split(/\r?\n/).forEach((line, i) => {
    if (IMPORT_PREZZI.test(line) && !IMPORT_OK.includes(file)) found.push(`${file}:${i + 1}  importa prezzi.ts fuori da /servizi, /google, /preventivo`);
    if (MARK_TS.test(line)) return;
    const m = line.match(MONEY);
    if (m) found.push(`${file}:${i + 1}  ${line.trim().slice(0, 140)}`);
  });
}

if (found.length) {
  console.error(`\ncheck-prezzi: ${found.length} cifre in euro fuori dal listino (prezzi.ts, /servizi, /google, /preventivo).`);
  console.error('Se è un mio prezzo: toglilo e rimanda al listino. Se è una cifra di mercato: marcala (data-mercato o // check-prezzi: mercato).\n');
  found.forEach((f) => console.error('  ' + f));
  console.error('');
  process.exit(1);
}
console.log('check-prezzi: ok, nessuna cifra in euro fuori dal listino.');
