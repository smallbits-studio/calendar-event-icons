/* <event-icon event="Dentist"></event-icon>  or  <event-icon name="cake" color="#ec407a" still></event-icon> */
import { ICON_NAMES, iconSvg } from './svg.js';
import { matchIcon } from './match.js';

export class EventIcon extends HTMLElement {
  static observedAttributes = ['event', 'name', 'color', 'label', 'still', 'languages'];
  #rules;

  /** Own words, see matchIcon */
  set rules(value) { this.#rules = value; this.#draw(); }
  get rules() { return this.#rules; }

  connectedCallback() { this.#draw(); }
  attributeChangedCallback() { this.#draw(); }

  #draw() {
    if (!this.isConnected) return;
    const root = this.shadowRoot ?? this.attachShadow({ mode: 'open' });
    const languages = this.getAttribute('languages')?.split(/[\s,]+/).filter(Boolean);
    const wanted = this.getAttribute('name');
    const name = ICON_NAMES.includes(wanted) ? wanted : matchIcon(this.getAttribute('event'), { rules: this.#rules, ...(languages?.length && { languages }) });
    root.innerHTML = '<style>:host { display: inline-block; width: 48px; height: 48px; } svg { display: block; width: 100%; height: 100%; }</style>'
      + iconSvg(name, { color: this.getAttribute('color'), label: this.getAttribute('label'), animated: !this.hasAttribute('still') });
  }
}
if (!customElements.get('event-icon')) customElements.define('event-icon', EventIcon);
