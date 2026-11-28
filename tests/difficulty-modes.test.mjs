import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import vm from 'node:vm';

const page = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const start = page.indexOf('  function difficultyFor(');
const end = page.indexOf('  function fitRotationFor(', start);
assert.ok(start >= 0 && end > start, 'difficulty configuration should be available to test');

const context = vm.createContext({ state: { mode: 'kids' }, selectedMode: 'kids' });
vm.runInContext(page.slice(start, end) + '\nthis.getDifficulty = difficultyFor;', context);

for (const elapsed of [0, 20, 50, 74]) {
  context.state.mode = 'kids';
  const kids = context.getDifficulty(elapsed, 'kids');
  context.state.mode = 'rush';
  const rush = context.getDifficulty(elapsed, 'rush');

  assert.ok(rush.speed > kids.speed, `Rush Racer should fall faster at ${elapsed}s`);
  assert.ok(rush.spawnInterval < kids.spawnInterval, `Rush Racer should spawn faster at ${elapsed}s`);
  assert.ok(rush.rotationChance >= kids.rotationChance, `Rush Racer should require at least as much rotation at ${elapsed}s`);
  assert.equal(kids.concurrent, 1, 'Kid Explorer should keep one piece in play');
  if (elapsed >= 15) assert.equal(rush.concurrent, 2, 'Rush Racer should add a second piece after the warm-up');
}

assert.match(page, /function selectActive\(/, 'players need a way to take control of another falling piece');
assert.match(page, /function switchActive\(/, 'Rush Racer needs a piece-switch action');
assert.match(page, /state\.items\.length < difficulty\.concurrent/, 'spawning should respect the mode concurrency limit');
assert.match(page, /state\.mode === 'rush' && fitRotation !== 0/, 'Rush Racer rotation pieces should not start already fitted');
assert.match(page, /quickBonus/, 'fast correct sorts should earn a gameplay bonus');
assert.match(page, /cancelAnimationFrame\(state\.frameId\)/, 'restarting should cancel the previous game loop');
assert.match(page, /function fallScale\(/, 'fall speed should adapt to the visible play-field height');
assert.match(page, /function itemSize\(/, 'piece size should adapt after tablet rotation');

assert.match(page, /id="startBtn"[^>]*Start Kid Explorer mode/s, 'the kids mode should be clearly selectable');
assert.match(page, /id="rushStartBtn"[^>]*Rush Racer mode for young adults/s, 'the young-adult mode should be clearly selectable');
assert.match(page, /@media \(min-width: 700px\) and \(max-width: 899px\) and \(orientation: landscape\)/, 'small laptop landscapes should use the available width');
assert.match(page, /@media \(min-width: 900px\) and \(orientation: landscape\)/, 'tablet and laptop landscapes should have a wide layout');
assert.match(page, /@media \(max-height: 700px\) and \(orientation: landscape\)/, 'short landscape screens should use compact controls');
assert.match(page, /#field \{ touch-action: none;/, 'tablet steering should not scroll the page');
assert.match(page, /#app\[data-mode="rush"\] #btnSwitch \{ display: block; \}/, 'piece switching should be available in Rush Racer');
assert.match(page, /assets\/fonts\/bungee-latin\.woff2/, 'display fonts should be bundled for offline tablet play');
assert.match(page, /assets\/fonts\/nunito-sans-latin\.woff2/, 'body fonts should be bundled for offline tablet play');
await access(new URL('../assets/fonts/bungee-latin.woff2', import.meta.url));
await access(new URL('../assets/fonts/nunito-sans-latin.woff2', import.meta.url));

console.log('Difficulty modes, progression, and tablet layouts are configured.');
