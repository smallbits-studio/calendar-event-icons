/* Country flags on a pole, "flag-" + ISO code. Coats of arms are left out or simplified, 34 x 24 units are enough for the colours only. */
const X = 11, Y = 7, W = 34, H = 24;
const rect = (x, y, w, h, color) => `<path d="M${X + x} ${Y + y} h${w} v${h} h${-w} Z" fill="${color}"/>`;
const flag = body => `<path d="M8 4 V45" stroke="#b0bec5" stroke-width="3.2"/><circle cx="8" cy="4" r="2.4" fill="#ffca28"/><g class="tilt">${body}</g>`;
const bands = (colors, sizes = colors.map(() => 1), upright = false) => {
  const unit = (upright ? W : H) / sizes.reduce((a, b) => a + b, 0);
  return colors.map((c, i) => {
    const at = sizes.slice(0, i).reduce((a, b) => a + b, 0) * unit, size = sizes[i] * unit;
    return upright ? rect(at, 0, size, H, c) : rect(0, at, W, size, c);
  }).join('');
};
const rows = (...colors) => flag(bands(colors));
const columns = (...colors) => flag(bands(colors, undefined, true));
const nordic = (ground, cross, inner) => flag(rect(0, 0, W, H, ground) + rect(9, 0, 6, H, cross) + rect(0, 9, W, 6, cross) + (inner ? rect(10.5, 0, 3, H, inner) + rect(0, 10.5, W, 3, inner) : ''));
const star = (x, y, r, color) => {
  const points = Array.from({ length: 10 }, (_, i) => {
    const a = Math.PI * (i / 5 - 0.5), d = i % 2 ? r * 0.4 : r;
    return `${(X + x + d * Math.cos(a)).toFixed(1)} ${(Y + y + d * Math.sin(a)).toFixed(1)}`;
  });
  return `<path d="M${points.join(' L')} Z" fill="${color}"/>`;
};
const disc = (x, y, r, color) => `<circle cx="${X + x}" cy="${Y + y}" r="${r}" fill="${color}"/>`;
const wedge = (width, color) => `<path d="M${X} ${Y} L${X + width} ${Y + H / 2} L${X} ${Y + H} Z" fill="${color}"/>`;
/* Both diagonals as closed shapes, so that they end exactly at the edge of the flag. */
const saltire = (color, width) => {
  const length = Math.hypot(W, H), dx = +(width / 2 * length / H).toFixed(2), dy = +(width / 2 * length / W).toFixed(2);
  const [l, t, r, b] = [X, Y, X + W, Y + H];
  return `<path d="M${l} ${t} H${l + dx} L${r} ${b - dy} V${b} H${r - dx} L${l} ${t + dy} Z" fill="${color}"/><path d="M${r} ${t} H${r - dx} L${l} ${b - dy} V${b} H${l + dx} L${r} ${t + dy} Z" fill="${color}"/>`;
};

export default {
  'flag-at': rows('#ed2939', '#ffffff', '#ed2939'),
  'flag-de': rows('#1a1a1a', '#dd0000', '#ffce00'),
  'flag-ch': flag(rect(5, 0, 24, 24, '#da291c') + rect(14.5, 5, 5, 14, '#ffffff') + rect(10, 9.5, 14, 5, '#ffffff')),
  'flag-it': columns('#009246', '#ffffff', '#ce2b37'),
  'flag-fr': columns('#0055a4', '#ffffff', '#ef4135'),
  'flag-es': flag(bands(['#aa151b', '#f1bf00', '#aa151b'], [1, 2, 1]) + rect(7, 9, 5, 6.5, '#aa151b')),
  'flag-pt': flag(bands(['#046a38', '#da291c'], [2, 3], true) + disc(13.6, 12, 5, '#ffe900') + disc(13.6, 12, 2.6, '#ffffff')),
  'flag-nl': rows('#ae1c28', '#ffffff', '#21468b'),
  'flag-be': columns('#1a1a1a', '#fdda24', '#ef3340'),
  'flag-lu': rows('#ed2939', '#ffffff', '#00a1de'),
  'flag-ie': columns('#169b62', '#ffffff', '#ff883e'),
  'flag-gb': flag(rect(0, 0, W, H, '#012169') + saltire('#ffffff', 5) + saltire('#c8102e', 1.8)
    + rect(13, 0, 8, H, '#ffffff') + rect(0, 8, W, 8, '#ffffff') + rect(14.6, 0, 4.8, H, '#c8102e') + rect(0, 9.6, W, 4.8, '#c8102e')),
  'flag-sct': flag(rect(0, 0, W, H, '#005eb8') + saltire('#ffffff', 5)),
  'flag-dk': nordic('#c8102e', '#ffffff'),
  'flag-se': nordic('#006aa7', '#fecc02'),
  'flag-no': nordic('#ba0c2f', '#ffffff', '#00205b'),
  'flag-fi': nordic('#ffffff', '#002f6c'),
  'flag-is': nordic('#02529c', '#ffffff', '#dc1e35'),
  'flag-ee': rows('#0072ce', '#1a1a1a', '#ffffff'),
  'flag-lv': flag(bands(['#9e3039', '#ffffff', '#9e3039'], [2, 1, 2])),
  'flag-lt': rows('#fdb913', '#006a44', '#c1272d'),
  'flag-pl': rows('#ffffff', '#dc143c'),
  'flag-cz': flag(bands(['#ffffff', '#d7141a']) + wedge(16, '#11457e')),
  'flag-hu': rows('#ce2939', '#ffffff', '#477050'),
  'flag-ro': columns('#002b7f', '#fcd116', '#ce1126'),
  'flag-bg': rows('#ffffff', '#00966e', '#d62612'),
  'flag-gr': flag(bands(Array.from({ length: 9 }, (_, i) => (i % 2 ? '#ffffff' : '#0d5eaf'))) + rect(0, 0, 13.3, 13.3, '#0d5eaf') + rect(5.3, 0, 2.7, 13.3, '#ffffff') + rect(0, 5.3, 13.3, 2.7, '#ffffff')),
  'flag-hr': flag(bands(['#ff0000', '#ffffff', '#171796']) + rect(12, 5, 10, 13, '#ffffff')
    + [0, 1, 2, 3, 4].flatMap(r => [0, 1, 2, 3].filter(c => (r + c) % 2 === 0).map(c => rect(12 + c * 2.5, 5 + r * 2.6, 2.5, 2.6, '#ff0000'))).join('')),
  'flag-ua': rows('#0057b7', '#ffd700'),
  'flag-tr': flag(rect(0, 0, W, H, '#e30a17') + disc(12, 12, 6.2, '#ffffff') + disc(13.8, 12, 5, '#e30a17') + star(20.5, 12, 3.4, '#ffffff')),
  'flag-eu': flag(rect(0, 0, W, H, '#003399') + Array.from({ length: 12 }, (_, i) => star(17 + 8.4 * Math.cos(i * Math.PI / 6), 12 + 8.4 * Math.sin(i * Math.PI / 6), 1.8, '#ffcc00')).join('')),
  'flag-us': flag(bands(Array.from({ length: 13 }, (_, i) => (i % 2 ? '#ffffff' : '#b31942'))) + rect(0, 0, 15, 12.9, '#0a3161')
    + [2.5, 6.4, 10.3].flatMap(y => [2.6, 7.5, 12.4].map(x => star(x, y, 1.6, '#ffffff'))).join('')),
  'flag-ca': flag(bands(['#d80621', '#ffffff', '#d80621'], [1, 2, 1], true)
    + '<path d="M28 11 L30 14.5 L32 13.5 L31.5 18 L35 16.5 L34.3 18.8 L36 20 L31.5 23.5 L32 25 L28.5 24.5 V28 H27.5 V24.5 L24 25 L24.5 23.5 L20 20 L21.7 18.8 L21 16.5 L24.5 18 L24 13.5 L26 14.5 Z" fill="#d80621"/>'),
  'flag-br': flag(rect(0, 0, W, H, '#009739') + '<path d="M28 9.5 L42 19 L28 28.5 L14 19 Z" fill="#fedd00"/>' + disc(17, 12, 5, '#012169') + '<path d="M23.4 18 Q28 17 32.6 20.5" stroke="#ffffff" stroke-width="1.4"/>'),
  'flag-ar': flag(bands(['#74acdf', '#ffffff', '#74acdf']) + disc(17, 12, 3, '#f6b40e')),
  'flag-jp': flag(rect(0, 0, W, H, '#ffffff') + disc(17, 12, 7, '#bc002d')),
  'flag-cn': flag(rect(0, 0, W, H, '#ee1c25') + star(7, 7.5, 4.4, '#ffff00') + [[14, 3], [16.5, 6], [16.5, 10], [14, 13]].map(([x, y]) => star(x, y, 1.7, '#ffff00')).join('')),
  'flag-in': flag(bands(['#ff9933', '#ffffff', '#138808']) + '<circle cx="28" cy="19" r="3" stroke="#000080" stroke-width="1.2"/><path d="M28 16 V22 M25 19 H31" stroke="#000080" stroke-width=".8"/>'),
  'flag-th': flag(bands(['#a51931', '#f4f5f8', '#2d2a4a', '#f4f5f8', '#a51931'], [1, 1, 2, 1, 1])),
  'flag-jm': flag(rect(0, 0, W, H, '#1a1a1a') + '<path d="M11 7 H45 L28 19 Z M11 31 H45 L28 19 Z" fill="#009b3a"/>' + saltire('#fed100', 4.2)),
};
