import { iconSvg } from './svg.js';
import { matchIcon } from './match.js';

export { ICON_NAMES, iconSvg } from './svg.js';
export { CSS } from './styles.js';
export { GROUPS } from './icons/index.js';
export { matchIcon } from './match.js';

/** Title of an event -> SVG text. Takes the options of matchIcon and iconSvg together. */
export function eventIcon(title, options = {}) {
  const name = matchIcon(title, options);
  return name ? iconSvg(name, options) : '';
}
