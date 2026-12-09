import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'style', 'themes');
const read = (...parts) => readFileSync(join(ROOT, ...parts), 'utf8');

const logoSvg = read('assets', 'logo.svg').replace(/\s+/g, ' ').trim();
const logoUri = `url("data:image/svg+xml,${encodeURIComponent(logoSvg)}")`;
const FONTS = [
  { family: 'WEB Inter', style: 'normal', weights: '100 900', file: '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2' },
  { family: 'WEB Inter', style: 'italic', weights: '100 900', file: '@fontsource-variable/inter/files/inter-latin-wght-italic.woff2' },
  { family: 'WEB JetBrains Mono', style: 'normal', weights: '100 800', file: '@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2' },
  { family: 'WEB JetBrains Mono', style: 'italic', weights: '100 800', file: '@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-italic.woff2' }
];

const fontFace = ({ family, style, weights, file }) => {
  const data = readFileSync(join(ROOT, 'node_modules', file)).toString('base64');
  return `@font-face{font-family:'${family}';font-style:${style};font-weight:${weights};font-display:swap;src:url(data:font/woff2;base64,${data}) format('woff2');}`;
};

const fonts = FONTS.map(fontFace).join('\n');
const components = [read('style', 'components.css'), read('style', 'marks.css')].join('\n').replaceAll('__LOGO_URI__', logoUri);

const THEMES = [
  { file: 'midnight.css', base: 'jupyterlab-dark-base.css', tokens: 'midnight.css' },
  { file: 'ceramic.css', base: 'jupyterlab-light-base.css', tokens: 'ceramic.css' }
];

mkdirSync(OUT, { recursive: true });
for (const { file, base, tokens } of THEMES) {
  const css = [fonts, read('style', 'vendor', base), read('style', 'tokens', tokens), read('style', 'mapping.css'), components].join('\n');
  writeFileSync(join(OUT, file), css);
}
writeFileSync(join(OUT, 'index.css'), '/* WEB Laboratory themes live in midnight.css and ceramic.css */\n');
console.log('themes written to', OUT);
