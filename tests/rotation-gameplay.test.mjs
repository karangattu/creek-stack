import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const page = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const start = page.indexOf('  function specialFor(');
const end = page.indexOf('  function itemArtwork(', start);
assert.ok(start >= 0 && end > start, 'the fit check should be available to test');
const { fits, specialFor } = vm.runInNewContext(page.slice(start, end) + '\n({ fits: isFitted, specialFor });');

for (let spawn = 1; spawn <= 30; spawn++) {
  const special = specialFor(spawn);
  assert.equal(special, spawn % 10 === 5 ? 'fit' : spawn % 10 === 0 ? 'cleanup' : null);
  if (special !== 'fit') assert.equal(fits({ special, rotation: 0, fitRotation: 90 }), true);
}

for (const target of [0, 90, 180, 270]) {
  for (let angle = 0; angle < 720; angle += 90) {
    assert.equal(fits({ special: 'fit', rotation: angle, fitRotation: target }), angle % 360 === target);
  }
}
assert.match(page, /const correct = matchesBin && isFitted\(item\);/, 'both bin and fit must match to score');
assert.match(page, /item\.rotation \+= 90;/, 'rotation should move clockwise through a full turn');
