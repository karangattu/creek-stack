import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const page = await readFile(new URL('../index.html', import.meta.url), 'utf8');

function color(selector, property) {
  const rule = page.split(selector + ' {')[1]?.split('}')[0];
  const value = rule?.match(new RegExp('(?:^|[;\\n])\\s*' + property + ':\\s*(#[0-9a-f]{6}|var\\(--[a-z]+\\))'))?.[1];
  assert.ok(value, selector + ' needs an explicit ' + property);
  return value.startsWith('var') ? color(':root', value.slice(4, -1)) : value;
}

function luminance(hex) {
  const [r, g, b] = hex.slice(1).match(/../g).map(channel => {
    const srgb = parseInt(channel, 16) / 255;
    return srgb <= .04045 ? srgb / 12.92 : ((srgb + .055) / 1.055) ** 2.4;
  });
  return .2126 * r + .7152 * g + .0722 * b;
}

for (const [foreground, background] of [
  [color('.mode-card', 'color'), color('.mode-card', 'background')],
  [color('.mode-desc', 'color'), color('.mode-card.rush', 'background')],
  [color('#fitStatus', 'color'), color('#station', 'background')],
  [color('#fitStatus[data-ready="true"]', 'color'), color('#station', 'background')],
  [color('.primary', 'color'), color('.primary', 'background')],
]) {
  const shades = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  assert.ok((shades[0] + .05) / (shades[1] + .05) >= 4.5, foreground + ' on ' + background);
}
