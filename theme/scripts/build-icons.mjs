import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ICON_MAP } from './icon-map.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const LUCIDE = join(ROOT, 'node_modules', 'lucide-static', 'icons');
const SVG_BODY = /<svg[^>]*>([\s\S]*?)<\/svg>/;

const toSvgString = (lucideName) => {
  const body = SVG_BODY.exec(readFileSync(join(LUCIDE, `${lucideName}.svg`), 'utf8'))[1].trim();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g class="web-icon">${body}</g></svg>`;
};

const missing = Object.values(ICON_MAP).filter((name) => !existsSync(join(LUCIDE, `${name}.svg`)));
if (missing.length > 0) {
  throw new Error(`Lucide icons not found: ${[...new Set(missing)].join(', ')}`);
}

const entries = Object.entries(ICON_MAP).map(([name, lucide]) => [`ui-components:${name}`, toSvgString(lucide)]);
writeFileSync(
  join(ROOT, 'src', 'icons.generated.ts'),
  `export const ICONS: Readonly<Record<string, string>> = ${JSON.stringify(Object.fromEntries(entries), null, 2)};\n`
);
console.log(`${entries.length} icons written`);
