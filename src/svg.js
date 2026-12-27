import { ICONS } from './icons/index.js';
import { CSS, PREFIX } from './styles.js';

const escape = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const prefixed = body => body.replace(/class="([^"]+)"/g, (_, names) => `class="${names.split(' ').map(n => PREFIX + n).join(' ')}"`);

export const ICON_NAMES = Object.freeze(Object.keys(ICONS));

/**
 * One drawing as SVG text.
 * color: calendar colour, only used by a few drawings; animated: false = still picture; label: text for screen readers;
 * css: false = without the style element (then add CSS once to the page yourself).
 */
export function iconSvg(name, { color, animated = true, label, css = true } = {}) {
  if (!Object.hasOwn(ICONS, name)) throw new RangeError(`Unknown icon "${name}"`);
  const a11y = label ? `role="img" aria-label="${escape(label)}"` : 'aria-hidden="true"';
  const style = color ? ` style="--event-color: ${escape(String(color).replace(/[;{}]/g, ''))}"` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" class="${PREFIX}icon${animated ? '' : ` ${PREFIX}still`}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${a11y}${style}>`
    + `${css ? `<style>${CSS}</style>` : ''}${prefixed(ICONS[name])}</svg>`;
}
