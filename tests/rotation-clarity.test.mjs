import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const page = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const field = page.slice(page.indexOf('id="field"'), page.indexOf('id="binsRow"'));
assert.doesNotMatch(field, /fitGhost|targetPreview/, 'the target must stay out of the falling lanes');
assert.match(page, /Now<\/span><div class="preview-art" id="currentPreview"/);
assert.match(page, /Match this<\/span><div class="preview-art" id="targetPreview"/);
assert.match(page, /currentPreview\.innerHTML = item \? itemArtwork\(item\.def\.type, item\.rotation\)/);
assert.match(page, /targetPreview\.innerHTML = item \? itemArtwork\(item\.def\.type, item\.fitRotation\)/);
assert.match(page, /dropButton\.disabled = !fitted \|\| item\.dropping;/);
assert.match(page, /if \(!isFitted\(state\.activeItem\)\) \{\s+rotateButton\.focus\(\);\s+return;/, 'touching a bin must respect the same fit check as Drop');
assert.match(page, /id="fitStatus" role="status"/, 'fit feedback should be announced accessibly');
