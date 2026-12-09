import { copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = join(ROOT, 'style', 'themes');
const TARGET = join(ROOT, 'web_laboratory', 'labextension', 'themes', 'jupyterlab-web-laboratory');

for (const file of ['midnight.css', 'ceramic.css']) {
  copyFileSync(join(SOURCE, file), join(TARGET, file));
}
console.log('themes copied to', TARGET);
