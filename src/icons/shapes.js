/* Short forms for the drawings in cities*.js and holidays2.js. */
const cls = name => (name ? `class="${name}" ` : '');
export const fill = (d, color, move) => `<path ${cls(move)}d="${d}" fill="${color}"/>`;
export const line = (d, color, width = 3, move) => `<path ${cls(move)}d="${d}" stroke="${color}" stroke-width="${width}"/>`;
export const dot = (x, y, r, color, move) => `<circle ${cls(move)}cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
export const box = (x, y, w, h, color) => fill(`M${x} ${y} h${w} v${h} h${-w} Z`, color);
/* Openings with a round top, all the same size: x values, top, width, height */
export const arches = (xs, y, w, h, color) => fill(xs.map(x => `M${x} ${y + h} V${y + w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 V${y + h} Z`).join(' '), color);
export const water = (y = 42, color = '#42a5f5') => line(`M4 ${y} Q9 ${y - 4} 14 ${y} T24 ${y} T34 ${y} T44 ${y}`, color, 3.4, 'drift');
export const ground = (color = '#66bb6a') => line('M4 44.5 H44', color, 4);
export const move = (name, body) => `<g class="${name}">${body}</g>`;
