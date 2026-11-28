import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const page = await readFile(new URL('../index.html', import.meta.url), 'utf8');

assert.match(page, /\.legend-item\s*\{[^}]*color:\s*#f7fbff[^}]*text-shadow:/s, 'legend labels need a light foreground on dark cards');
assert.match(page, /class="subtitle start-copy"/, 'the main game instruction should have a dedicated readable treatment');
assert.match(page, /\.start-copy\s*\{[^}]*background:\s*rgba\(255,253,245,\.78\)/s, 'the main instruction needs a high-contrast backing panel');
assert.match(page, /class="mode-card kid"/, 'the kids mode should have a dedicated high-contrast card');
assert.match(page, /\.mode-card\s*\{[^}]*background:\s*rgba\(255,253,245,\.94\)/s, 'the kids mode card needs a light readable background');
assert.match(page, /\.mode-card\.rush\s*\{[^}]*background:\s*#18314a[^}]*color:\s*#fff/s, 'the Rush Racer card needs dark backgrounds and light text');

console.log('Start-screen contrast treatments are present.');
