/* Contact sheets for checking the drawings: node tools/sheet.js <folder> [group ...] */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { GROUPS } from '../src/icons/index.js';
import { iconSvg } from '../src/svg.js';
import { CSS } from '../src/styles.js';

const [folder, ...wanted] = process.argv.slice(2);
for (const group of wanted.length ? wanted : Object.keys(GROUPS)) {
  const cells = Object.keys(GROUPS[group]).map(n => `<div>${iconSvg(n, { animated: false, css: false })}<b>${n}</b></div>`).join('');
  writeFileSync(join(folder, `${group}.html`), `<!doctype html><meta charset="utf-8"><style>${CSS}
    body { margin: 0; background: #1c2530; color: #cfd8dc; font: 13px sans-serif; display: grid; grid-template-columns: repeat(9, 132px); gap: 10px; padding: 10px; width: 1270px; }
    div { text-align: center; } svg { width: 112px; height: 112px; display: block; margin: auto; } b { font-weight: 400; }</style>${cells}`);
}
