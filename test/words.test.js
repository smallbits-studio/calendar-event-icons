import test from 'node:test';
import assert from 'node:assert/strict';
import de from '../src/words/de.js';
import en from '../src/words/en.js';
import EMOJI from '../src/words/emoji.js';
import { ICON_NAMES } from '../src/index.js';
import { normalize } from '../src/match.js';

for (const [language, words] of Object.entries({ de, en })) {
  const lines = Object.entries(words).flatMap(([level, text]) => text.trim().split('\n').map(line => ({ level, icon: line.split(':')[0], terms: line.slice(line.indexOf(':') + 1).split(',').map(t => t.trim()) })));
  test(`${language}: only known icons, no empty words`, () => {
    for (const { icon, terms } of lines) {
      assert.ok(ICON_NAMES.includes(icon), icon);
      assert.ok(terms.every(t => normalize(t).trim()), icon);
    }
  });
  test(`${language}: every icon can be found`, () => {
    const found = new Set(lines.map(l => l.icon));
    assert.deepEqual(ICON_NAMES.filter(n => !found.has(n)), []);
  });
  test(`${language}: one icon per word`, () => {
    const seen = new Map(), twice = [];
    for (const { level, icon, terms } of lines) for (const t of terms) {
      const key = level + (t.startsWith('*') ? '' : ' ') + normalize(t).trim() + (t.endsWith('*') ? '' : ' ');
      if (seen.has(key)) twice.push(`${t}: ${seen.get(key)} / ${icon}`);
      seen.set(key, icon);
    }
    assert.deepEqual(twice, []);
  });
}
test('emoji: only known icons', () => assert.deepEqual(Object.keys(EMOJI).filter(n => !ICON_NAMES.includes(n)), []));
