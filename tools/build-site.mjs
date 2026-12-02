// Renders the pages into dist/. Run: node tools/build-site.mjs
import { writeFileSync } from 'node:fs';
import { layout } from './site/layout.mjs';
import { pages } from './site/pages.mjs';

for (const page of pages) {
  writeFileSync(new URL(`../dist/${page.file}`, import.meta.url), layout(page));
}
console.log(`Built ${pages.length} pages into dist/`);
