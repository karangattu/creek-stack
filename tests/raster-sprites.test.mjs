import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';

const page = await readFile(new URL('../index.html', import.meta.url), 'utf8');

assert.match(page, /<img class="item-art"/, 'falling items should use generated raster sprites');
const itemTypes = Array.from(page.matchAll(/type:'([^']+)', label:/g), match => match[1]);
assert.equal(itemTypes.length, 24);
for (const type of itemTypes) {
  await access(new URL(`../assets/items/${type}.png`, import.meta.url));
}

await access(new URL('../assets/creek.webp', import.meta.url));

console.log('All generated item sprites are available.');
