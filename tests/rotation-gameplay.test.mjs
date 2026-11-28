import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const page = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const start = page.indexOf('  function isFitted(');
const end = page.indexOf('  function itemArtwork(', start);
assert.ok(start >= 0 && end > start, 'the fit check should be available to test');
const fits = vm.runInNewContext(page.slice(start, end) + '\nisFitted;');

for (const target of [0, 90, 180, 270]) {
  for (let angle = 0; angle < 720; angle += 90) {
    assert.equal(fits({ rotation: angle, fitRotation: target }), angle % 360 === target);
  }
}
assert.match(page, /const correct = matchesBin && isFitted\(item\);/, 'both bin and fit must match to score');
assert.match(page, /item\.rotation \+= 90;/, 'rotation should move clockwise through a full turn');
