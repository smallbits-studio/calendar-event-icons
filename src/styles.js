/* Movements of the drawings. Every class gets the prefix "cei-" when a drawing is written out, so nothing else on the page is touched. */
export const PREFIX = 'cei-';

const MOVES = {
  flame: ['flick 1.1s ease-in-out infinite'], glow: ['flick 3s ease-in-out infinite'],
  tilt: ['tilt 3.4s ease-in-out infinite', '24px 24px'], wag: ['tilt 2.2s ease-in-out infinite', '24px 20px'],
  beat: ['beat 2s ease-in-out infinite', '24px 30px'], turn: ['turn 9s linear infinite', '24px 24px'],
  bounce: ['bounce 1.2s cubic-bezier(.4, 0, .6, 1) infinite'], wave: ['wave 2.4s ease-in-out infinite alternate'],
  drift: ['drift 2.8s ease-in-out infinite alternate'], nudge: ['nudge 2.6s ease-in-out infinite'], drop: ['drop 1.8s ease-in infinite'],
  lid: ['lid 4s ease-in-out infinite', '38px 14px'], write: ['write 2.4s ease-in-out infinite'], pulse: ['pulse 2.6s linear infinite'],
  dash: ['dash 2.4s linear infinite'], snip: ['snip 1.8s ease-in-out infinite', '24px 23px'],
};
/* Variants: same class name plus a second one. */
const VARIANTS = {
  'bounce.small': 'animation-name: hop', 'beat.soft': 'animation-name: soft', 'nudge.down': 'animation-name: down', 'lid.flat': 'animation-name: lift',
  'turn.low': 'transform-origin: 24px 28.5px', 'turn.high': 'transform-origin: 24px 22px', 'turn.hub': 'transform-origin: 24px 17px', 'turn.mid': 'transform-origin: 24px 26px', 'snip.b': 'animation-name: snipb',
};
const FRAMES = {
  flick: '50% { opacity: .55; }', lid: '0%, 60%, 100% { transform: rotate(0); } 75% { transform: rotate(18deg); }',
  lift: '0%, 60%, 100% { transform: translateY(0); } 78% { transform: translateY(-3px); }',
  pulse: 'from { stroke-dashoffset: 100; } 60%, to { stroke-dashoffset: 0; }', snip: '50% { transform: rotate(-9deg); }', snipb: '50% { transform: rotate(9deg); }',
  write: '50% { transform: translate(-5px, 1px); }', tilt: '0%, 100% { transform: rotate(-4deg); } 50% { transform: rotate(5deg); }',
  bounce: '0%, 100% { transform: translateY(5px); } 50% { transform: translateY(-9px); }', hop: '0%, 100% { transform: translateY(1px); } 50% { transform: translateY(-2px); }',
  wave: 'from { transform: translateX(-8px); } to { transform: translateX(8px); }', drift: 'from { transform: translateX(-1.5px); } to { transform: translateX(1.5px); }',
  nudge: '50% { transform: translate(1.5px, -1.5px); }', down: '50% { transform: translateY(3px); }', drop: 'from { opacity: 1; transform: translateY(-1px); } to { opacity: 0; transform: translateY(6px); }',
  dash: 'to { stroke-dashoffset: -13; }', turn: 'to { transform: rotate(360deg); }', beat: '50% { transform: scale(1.12); }', soft: '50% { transform: scale(1.04); }',
};

export const MOVE_NAMES = Object.keys(MOVES);
export const VARIANT_NAMES = Object.keys(VARIANTS).map(v => v.split('.')[1]);

const className = names => names.split('.').map(n => `.${PREFIX}${n}`).join('');
const named = css => css.replace(/animation-name: /, `animation-name: ${PREFIX}`);

export const CSS = [
  `.${PREFIX}flame { fill: #ffb300; } .${PREFIX}pulse { stroke-dasharray: 100; }`,
  ...Object.entries(MOVES).map(([name, [animation, origin]]) => `${className(name)} { animation: ${PREFIX}${animation};${origin ? ` transform-origin: ${origin};` : ''} }`),
  ...Object.entries(VARIANTS).map(([names, css]) => `${className(names)} { ${named(css)}; }`),
  ...Object.entries(FRAMES).map(([name, steps]) => `@keyframes ${PREFIX}${name} { ${steps} }`),
  `.${PREFIX}still * { animation: none !important; }`,
  `@media (prefers-reduced-motion: reduce) { .${PREFIX}icon * { animation: none !important; } }`,
].join('\n');
