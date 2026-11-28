import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const manifest = await readFile(new URL('../android/app/src/main/AndroidManifest.xml', import.meta.url), 'utf8');
const activity = await readFile(new URL('../android/app/src/main/java/com/creekstack/sortrush/MainActivity.kt', import.meta.url), 'utf8');
const buildGradle = await readFile(new URL('../android/app/build.gradle.kts', import.meta.url), 'utf8');

assert.match(manifest, /supports-screens/, 'manifest should declare tablet screen support');
assert.match(manifest, /largeScreens="true"/, 'manifest should support large tablet screens');
assert.match(manifest, /xlargeScreens="true"/, 'manifest should support extra large tablet screens');
assert.match(activity, /WebViewAssetLoader/, 'app should use WebViewAssetLoader for secure offline asset serving');
assert.match(activity, /appassets\.androidplatform\.net/, 'app should load offline assets via the local domain');
assert.match(buildGradle, /syncWebAssets/, 'build should synchronize web assets into the APK');

await access(new URL('../assets/icon.png', import.meta.url));
const apk = fileURLToPath(new URL('../SortRush.apk', import.meta.url));
for (const asset of ['index.html', 'assets/creek.webp', 'assets/items/banana.png', 'assets/bins/compost.png']) {
  const source = await readFile(new URL('../' + asset, import.meta.url));
  const bundled = await readFile(new URL('../android/app/src/main/assets/' + asset, import.meta.url));
  assert.deepEqual(bundled, source, asset + ' must match the web game');
  assert.deepEqual(execFileSync('unzip', ['-p', apk, 'assets/' + asset]), source, asset + ' must match the packaged game');
}
await access(new URL('../android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.webp', import.meta.url));

console.log('Android offline tablet package configuration is verified.');
