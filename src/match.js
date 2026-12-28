import { ICON_NAMES } from './svg.js';
import de from './words/de.js';
import en from './words/en.js';
import EMOJI from './words/emoji.js';

const WORDS = { de, en };
const LEVELS = ['strong', 'normal', 'weak'];
const known = new Set(ICON_NAMES);
const UMLAUTS = { ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' };

/** " maedelsabend bei anna ": lower case, no accents, single spaces, one space at both ends. */
export const normalize = text => ` ${String(text ?? '').normalize('NFC').toLowerCase().replace(/[äöüß]/g, c => UMLAUTS[c])
  .normalize('NFD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `;

/* "word" -> " word ", "word*" -> " word", "*word" -> "word ", "*word*" -> "word" */
const parseTerm = (icon, term) => {
  const bare = normalize(term).trim();
  if (!bare) throw new TypeError(`Empty word for icon "${icon}"`);
  return { icon, find: `${term.startsWith('*') ? '' : ' '}${bare}${term.endsWith('*') ? '' : ' '}`, length: bare.length };
};
const parseList = text => text.trim().split('\n').flatMap(line => {
  const colon = line.indexOf(':'), icon = line.slice(0, colon);
  return line.slice(colon + 1).split(',').map(term => parseTerm(icon, term.trim()));
});

const parsed = new Map();
const levelsOf = language => {
  if (!Object.hasOwn(WORDS, language)) throw new RangeError(`Unknown language "${language}", available: ${Object.keys(WORDS).join(', ')}`);
  if (!parsed.has(language)) parsed.set(language, LEVELS.map(level => parseList(WORDS[language][level])));
  return parsed.get(language);
};

/* The longest word wins, then the one that comes first in the title. */
const best = (text, terms) => {
  let winner = null;
  for (const { icon, find, length } of terms) {
    if (winner && length < winner.length) continue;
    const at = text.indexOf(find);
    if (at >= 0 && (!winner || length > winner.length || at < winner.at)) winner = { icon, length, at };
  }
  return winner?.icon;
};

const emojiIcons = new Map(Object.entries(EMOJI).flatMap(([icon, list]) => [...new Intl.Segmenter().segment(list)].map(s => [s.segment, icon])));
const flagIcon = pair => `flag-${[...pair].map(c => String.fromCharCode(c.codePointAt(0) - 0x1F1E6 + 97)).join('')}`;
const byEmoji = title => {
  if (!/[^\u0000-\u024F]/.test(title)) return undefined;
  for (const { segment } of new Intl.Segmenter().segment(title)) {
    if (/^[\u{1F1E6}-\u{1F1FF}]{2}$/u.test(segment) && known.has(flagIcon(segment))) return flagIcon(segment);
    const icon = emojiIcons.get(segment.replace(/[\uFE0F\u{1F3FB}-\u{1F3FF}]/gu, ''));
    if (icon) return icon;
  }
  return undefined;
};

/* Own words of the caller: { icon: 'word' | RegExp | [ ... ] } */
const byRules = (title, text, rules) => {
  const terms = [];
  for (const [icon, value] of Object.entries(rules)) {
    if (!known.has(icon)) throw new RangeError(`Unknown icon "${icon}" in rules`);
    for (const rule of [value].flat()) {
      if (!(rule instanceof RegExp)) terms.push(parseTerm(icon, String(rule)));
      else if (title.search(rule) >= 0) return icon;
    }
  }
  return best(text, terms);
};

/* "City trip to Rome": the place says more than the word for travelling, and a city more than its country. */
const TRAVEL = new Set(['city', 'palm', 'trip', 'signpost', 'suitcase']);
const morePrecise = (icon, text, terms) => {
  const place = prefix => best(text, terms.filter(t => t.icon.startsWith(prefix)));
  if (TRAVEL.has(icon)) return place('city-') ?? place('flag-') ?? icon;
  return icon?.startsWith('flag-') ? place('city-') ?? icon : icon;
};

/** Name of the icon that fits the title, or fallback. Own rules come first, then emoji, then the word lists. */
export function matchIcon(title, { languages = ['de', 'en'], rules, fallback = 'calendar' } = {}) {
  const raw = String(title ?? ''), text = normalize(raw);
  const own = rules && byRules(raw, text, rules);
  if (own) return own;
  const lists = languages.map(levelsOf);
  const emoji = byEmoji(raw);
  if (emoji) return emoji;
  for (let level = 0; level < LEVELS.length; level++) {
    const terms = lists.flatMap(list => list[level]);
    const icon = morePrecise(best(text, terms), text, terms);
    if (icon) return icon;
  }
  return fallback;
}
