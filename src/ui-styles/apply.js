// Turns a component's Mechanical source into another UI style. The markup, the props and the behaviour stay the same:
// only the part rules (data-m) are swapped. Used by scripts/build-registry.mjs (install files), by filesFor (the code
// on the site) and for the live preview, so all three always match.

/** Splits a stylesheet into its top-level pieces: comments, at-rules and rules. */
function pieces(css) {
  const out = [];
  let start = 0;
  let depth = 0;
  for (let i = 0; i < css.length; i++) {
    if (css.startsWith('/*', i)) {
      const end = css.indexOf('*/', i) + 2;
      if (depth === 0 && !css.slice(start, i).trim()) {
        out.push(css.slice(start, end));
        start = end;
      }
      i = end - 1;
    } else if (css[i] === '{') depth++;
    else if (css[i] === '}' && --depth === 0) {
      out.push(css.slice(start, i + 1));
      start = i + 1;
    }
  }
  if (css.slice(start).trim()) out.push(css.slice(start));
  return out;
}

const PART = /\[data-mech[^\]]*\]\s*\[data-m~=/;
/** The parts a rule is about. */
const partsOf = (rule) => [...rule.slice(0, rule.indexOf('{')).matchAll(/data-m~=['"]([\w-]+)/g)].map((m) => m[1]);
/** The parts a style redraws, read from its `@part` lines. */
const partsIn = (skin) => new Set([...skin.matchAll(/\/\* @part ([^*]+) \*\//g)].flatMap((m) => m[1].trim().split(' ')));

/** Removes the Mechanical rules of the parts that the style redraws, with the comments and keyframes only they need.
    A part the style says nothing about keeps its Mechanical shape, in the style's colours. */
function withoutParts(css, redrawn) {
  let list = pieces(css);
  list = list.filter((p) => {
    const rule = p.trim();
    if (rule.startsWith('/*') || rule.startsWith('@keyframes') || !PART.test(rule)) return true;
    if (!rule.startsWith('@')) return !partsOf(rule).every((p) => redrawn.has(p));
    // A media query is only dropped when nothing else is in it.
    return /prefers-reduced-motion/.test(rule) || pieces(rule.slice(rule.indexOf('{') + 1, -1)).some((r) => !r.trim().startsWith('/*') && (!PART.test(r) || !partsOf(r).every((p) => redrawn.has(p))));
  });
  const rest = list.filter((p) => !p.trim().startsWith('@keyframes')).join('');
  list = list.filter((p) => {
    const name = /^@keyframes (m-[\w-]+)/.exec(p.trim())?.[1];
    return !name || rest.includes(name);
  });
  // A comment that described a removed rule now sits in front of another comment, or at the end.
  return list.filter((p, i) => !/^\/\* (Key|Slab|Well|Lever|Hatch|Flap|Seam|Drop|Gauge|Fader|Socket|Cap|Wheel|Rail|Lamp|Grip)\b/.test(p.trim()) || (list[i + 1] && !list[i + 1].trim().startsWith('/*') && PART.test(list[i + 1]))).join('');
}

/** The style's rules for one component: the base, the parts it uses, then its own rules. */
export function styleCss(code, slug, skin, own = '') {
  const used = new Set([...code.matchAll(/data-m=(?:"([^"]*)"|\{([^}]*)\})/g)].flatMap((m) => (m[1] ?? m[2]).match(/[\w-]+/g) ?? []));
  if (/data-main/.test(code)) used.add('main');
  if (/data-drum-col/.test(code)) used.add('drum');
  const [, ...blocks] = skin.split(/\/\* @part ([^*]+) \*\/\n/);
  let css = '';
  for (let i = 0; i < blocks.length; i += 2) {
    const names = blocks[i].trim().split(' ');
    if (names[0] === 'base' || names.some((n) => used.has(n))) css += blocks[i + 1].trim() + '\n';
  }
  // The slug, twice: the rules reach only this component, and win over the plain part rules of others on the page.
  return (css + own.trim() + '\n').replaceAll('[data-mech]', `[data-mech='${slug}'][data-mech='${slug}']`);
}

/** One file of the component in the given style. `code` is the component file, which says which parts are used. */
export function applyStyle(content, code, slug, skin, own) {
  const redrawn = partsIn(skin);
  const added = styleCss(code, slug, skin, own);
  const isCss = !/^(import|const|export|\/\*\*)/m.test(content);
  if (isCss) return `${withoutParts(content, redrawn).trimEnd()}\n\n${added}`;
  // Tailwind versions carry the part rules in a template string. A component that draws its own parts keeps all its styles
  // in one such string: the style's rules go to the end of it.
  const mark = content.indexOf('/* Mechanical parts');
  const from = mark < 0 ? /^const (?:styles|STYLES|KEYFRAMES)\b[^`]*`/m.exec(content) : null;
  if (mark < 0 && !from) return content;
  const open = from ? from.index + from[0].length : content.lastIndexOf('`', mark) + 1;
  const close = content.indexOf('`', from ? open : mark);
  return content.slice(0, open) + withoutParts(content.slice(open, close), redrawn).trimEnd() + '\n\n' + added + content.slice(close);
}
