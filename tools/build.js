/* npm run build: writes svg/<name>.svg, dist/calendar-event-icons.js (one plain script, sets window.calendarEventIcons) and the preview page demo/index.html */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { ICON_NAMES, iconSvg } from '../src/index.js';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');

rmSync(fileURLToPath(new URL('svg/', root)), { recursive: true, force: true });
for (const folder of ['svg/', 'demo/', 'dist/']) mkdirSync(new URL(folder, root), { recursive: true });
for (const name of ICON_NAMES) writeFileSync(new URL(`svg/${name}.svg`, root), `${iconSvg(name)}\n`);

/* The modules are put into the page one after the other, each in its own function, so that it opens by double click. */
const done = new Map();
const add = path => {
  if (done.has(path)) return;
  done.set(path, '');
  const names = [];
  const resolve = from => new URL(from, new URL(path, root)).href.slice(root.href.length);
  const body = read(path)
    .replace(/^import (?:(\w+)|\{([^}]+)\}) from '([^']+)';$/gm, (_, one, many, from) => {
      add(resolve(from));
      return `const ${one ? `{ default: ${one} }` : `{${many}}`} = modules['${resolve(from)}'];`;
    })
    .replace(/^export \{([^}]+)\} from '([^']+)';$/gm, (_, many, from) => {
      add(resolve(from));
      names.push(...many.split(',').map(n => `${n.trim()}: modules['${resolve(from)}'].${n.trim()}`));
      return '';
    })
    .replace(/^export default /m, () => { names.push('default: main'); return 'const main = '; })
    .replace(/^export (const|function|class) (\w+)/gm, (_, kind, name) => { names.push(name); return `${kind} ${name}`; });
  if (/^(import|export) /m.test(body)) throw new Error(`Not understood in ${path}: ${/^(import|export) .*/m.exec(body)[0]}`);
  done.delete(path);
  done.set(path, `modules['${path}'] = (() => {\n${body}\nreturn { ${names.join(', ')} };\n})();`);
};
add('src/index.js');
const code = `const modules = {};\n${[...done.values()].join('\n')}\nconst lib = modules['src/index.js'];`.replaceAll('</script', '<\\/script');
writeFileSync(new URL('dist/calendar-event-icons.js', root), `/* calendar-event-icons ${JSON.parse(read('package.json')).version}, MIT license */\n(() => {\n${code}\nglobalThis.calendarEventIcons = lib;\nglobalThis.dispatchEvent?.(new Event('calendar-event-icons'));\n})();\n`);
writeFileSync(new URL('demo/index.html', root), read('tools/demo.html').replace('/*LIBRARY*/', () => code));
process.stdout.write(`${ICON_NAMES.length} icons\n`);
