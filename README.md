# calendar-event-icons

More than 500 animated SVG icons for calendar events. The library picks the fitting one from the title of the event, in German and English: "Dentist" gives a tooth, "Restmüll" the grey bin, "Trip to Rome" the Italian flag.

No dependencies, no network access, works in the browser and in Node 18 or newer.

![Some of the icons](docs/preview.png)

*Deutsche Kurzfassung [weiter unten](#deutsch).*

## Install

The library is not on npm yet. Install it from GitHub:

```sh
npm install github:smallbits-studio/calendar-event-icons
```

Or download `dist/calendar-event-icons.js`, one plain script without a build step.

## Use

```js
import { eventIcon, matchIcon, iconSvg } from 'calendar-event-icons';

matchIcon('Dentist');          // 'tooth'
eventIcon('Dentist');          // '<svg …>…</svg>'
iconSvg('cake', { animated: false });
```

As an element in a page:

```html
<script type="module">import 'calendar-event-icons/element';</script>

<event-icon event="Piano lesson"></event-icon>
<event-icon name="cake" still label="Birthday" style="width: 96px; height: 96px"></event-icon>
```

Attributes: `event` (title), `name` (a certain icon, wins over `event`), `color`, `label`, `still` (no movement), `languages` (such as `en`). Own words go into the property `rules`.

Without modules: `dist/calendar-event-icons.js` is one plain script. It sets `window.calendarEventIcons` and sends the event `calendar-event-icons` on `window` when it is ready.

The folder `svg/` holds every icon as a single file.

## Options

`matchIcon(title, options)`

| Option | Default | Meaning |
|---|---|---|
| `languages` | `['de', 'en']` | word lists to use |
| `rules` | none | own words, checked first |
| `fallback` | `'calendar'` | icon when nothing fits, `null` for none |

`iconSvg(name, options)`

| Option | Default | Meaning |
|---|---|---|
| `animated` | `true` | `false` gives a still picture |
| `label` | none | text for screen readers; without it the icon is hidden from them |
| `color` | none | colour of the calendar, used by a few drawings |
| `css` | `true` | `false` leaves the style element out |

`eventIcon(title, options)` takes both sets of options.

If a page shows many icons, add the exported `CSS` to the page once and pass `css: false`.

Movements stop by themselves when the system is set to reduced motion.

## Own words

```js
matchIcon('Walk with Rex', { rules: { dog: ['rex', 'walk with*'], cake: /\bturns \d+/i } });   // 'dog'
```

`word` is a whole word, `word*` the beginning, `*word` the end, `*word*` matches anywhere. Case, accents and hyphens do not matter. Regular expressions work too and see the original title.

## How an icon is chosen

1. your own `rules`
2. an emoji in the title, including national flags
3. the word lists, in three levels: occasions such as birthdays and funerals, then ordinary words, then vague ones such as "holiday" or "grandma"

Inside a level the longest matching word wins, so "Hautarzt" beats "Arzt".

## Development

```sh
npm test         # tests
npm run build    # writes svg/, dist/ and demo/index.html
```

`demo/index.html` opens with a double click and shows all icons with a field to try out titles. The words are in `src/words/`, the drawings (48 × 48) in `src/icons/`. Every icon needs words in both languages; the tests check that.

## Deutsch

Über 500 bewegte SVG-Symbole für Kalendertermine. Die Bibliothek sucht das passende anhand des Titels aus, auf Deutsch und Englisch:

```js
import { eventIcon } from 'calendar-event-icons';

element.innerHTML = eventIcon('Geburtstag Anna');
```

Eigene Wörter, zum Beispiel den Namen des Hundes, gibt man mit `rules` an: `{ rules: { dog: 'rex' } }`. Nur deutsche Wörter: `{ languages: ['de'] }`. Zum Ausprobieren `demo/index.html` öffnen (entsteht mit `npm run build`).

## License

MIT
