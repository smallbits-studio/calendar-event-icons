export interface MatchOptions {
  /** Word lists to use, default both: ['de', 'en'] */
  languages?: readonly ('de' | 'en')[];
  /** Own words, checked first: { dog: 'rex', cake: ['bday', /\bturns \d+/i] } */
  rules?: Readonly<Record<string, string | RegExp | readonly (string | RegExp)[]>>;
  /** Icon when nothing fits, default 'calendar'; null for none */
  fallback?: string | null;
}
export interface SvgOptions {
  /** Colour of the calendar, used by a few drawings */
  color?: string;
  /** false = still picture */
  animated?: boolean;
  /** Text for screen readers */
  label?: string;
  /** false = leave the style element out and add CSS to the page once */
  css?: boolean;
}
export const ICON_NAMES: readonly string[];
export const GROUPS: Readonly<Record<string, Readonly<Record<string, string>>>>;
export const CSS: string;
export function iconSvg(name: string, options?: SvgOptions): string;
export function matchIcon(title: string, options?: MatchOptions): string | null;
export function eventIcon(title: string, options?: MatchOptions & SvgOptions): string;
