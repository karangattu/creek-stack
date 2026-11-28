import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const page = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const field = page.slice(page.indexOf('id="field"'), page.indexOf('id="binsRow"'));
assert.doesNotMatch(field, /fitGhost|targetPreview/, 'the target must stay out of the falling lanes');
assert.match(page, /Now<\/span><div class="preview-art" id="currentPreview"/);
assert.match(page, /Match this<\/span><div class="preview-art" id="targetPreview"/);
assert.match(page, /currentPreview\.innerHTML = needsFit \? itemArtwork\(item\.def\.type, item\.rotation, true\)/);
assert.match(page, /targetPreview\.innerHTML = needsFit \? itemArtwork\(item\.def\.type, item\.fitRotation, true\)/);
assert.match(page, /inspection\.classList\.toggle\('hidden', !needsFit\)/);
assert.match(page, /rotateButton\.classList\.toggle\('hidden', !needsFit\)/);
assert.match(page, /if \(!isFitted\(state\.activeItem\)\) \{\s+rotateButton\.focus\(\);\s+return;/, 'touching a bin must respect the same fit check as Drop');
assert.match(page, /id="fitStatus" role="status"/, 'fit feedback should be announced accessibly');
