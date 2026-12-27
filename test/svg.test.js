import test from 'node:test';
import assert from 'node:assert/strict';
import { CSS, GROUPS, ICON_NAMES, iconSvg } from '../src/index.js';
import { MOVE_NAMES, PREFIX, VARIANT_NAMES } from '../src/styles.js';

/* Small check instead of a parser: every tag is closed in the right order, attributes are quoted. */
const wellFormed = svg => {
  const open = [];
  const rest = svg.replace(/<style>[^<]*<\/style>/, '').replace(/<(\/?)([a-zA-Z]+)((?:\s+[\w:-]+="[^"<]*")*)\s*(\/?)>/g, (_, end, tag, _attrs, self) => {
    if (end) assert.equal(open.pop(), tag); else if (!self) open.push(tag);
    return '';
  });
  assert.deepEqual(open, []);
  assert.equal(rest.trim(), '');
};
test('no name is used twice', () => assert.equal(Object.values(GROUPS).reduce((n, g) => n + Object.keys(g).length, 0), ICON_NAMES.length));
test('every drawing is well-formed and has no odd numbers', () => {
  for (const name of ICON_NAMES) {
    wellFormed(iconSvg(name));
    assert.doesNotMatch(iconSvg(name, { css: false }), /undefined|NaN|\[object/, name);
  }
});
test('no drawing loads anything from outside, has scripts or ids', () => {
  for (const name of ICON_NAMES) assert.doesNotMatch(iconSvg(name).replace('xmlns="http://www.w3.org/2000/svg"', ''), /http|<script|href|\son\w+=|\sid=/i, name);
});
test('every class is a known movement', () => {
  const allowed = new Set([...MOVE_NAMES, ...VARIANT_NAMES, 'icon'].map(n => PREFIX + n));
  for (const name of ICON_NAMES) for (const [, list] of iconSvg(name, { css: false }).matchAll(/class="([^"]+)"/g)) for (const c of list.split(' ')) assert.ok(allowed.has(c), `${name}: ${c}`);
});
test('options', () => {
  assert.ok(iconSvg('cake').includes(CSS));
  assert.ok(!iconSvg('cake', { css: false }).includes('<style>'));
  assert.match(iconSvg('cake', { animated: false }), new RegExp(`${PREFIX}still`));
  assert.match(iconSvg('cake', { label: '<b>"' }), /aria-label="&lt;b&gt;&quot;"/);
  assert.doesNotMatch(iconSvg('cake', { color: 'red;x:url("a")' }), /;x|"a"/);
  assert.throws(() => iconSvg('nothing'), RangeError);
  assert.throws(() => iconSvg('constructor'), RangeError);
});
