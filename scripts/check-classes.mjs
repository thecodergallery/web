// node scripts/check-classes.mjs
// A space inside an arbitrary Tailwind class ("[background:rgb(0, 0, 0)]") splits it in two, and Tailwind then
// silently makes no rule for it. This finds such classes in the Tailwind flavours.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const balanced = (t) => {
  let square = 0;
  let round = 0;
  for (const c of t) {
    if (c === '[') square++;
    else if (c === ']') square--;
    else if (c === '(') round++;
    else if (c === ')') round--;
    if (square < 0 || round < 0) return false;
  }
  return square === 0 && round === 0;
};
let bad = 0;
for (const dir of ['flavors/ts-tw', 'flavors/js-tw']) {
  for (const file of fs.readdirSync(path.join(ROOT, dir))) {
    if (!/\.(tsx|jsx)$/.test(file)) continue;
    const text = fs.readFileSync(path.join(ROOT, dir, file), 'utf8');
    text.split('\n').forEach((line, i) => {
      // Quoted strings that look like class lists: they hold at least one arbitrary value.
      for (const m of line.matchAll(/(["'])((?:(?!\1).)*-?\[(?:(?!\1).)*)\1/g)) {
        const value = m[2];
        if (!/(^|\s)[a-z@\[][\w:&>*.@/-]*\[[^\]\s]|^\[/.test(value) || /[{};]|=>/.test(value)) continue;
        // Selectors, regular expressions and code are not class lists.
        if (/="|\\s|code\[|\(lines/.test(value)) continue;
        const wrong = value.split(/\s+/).filter((t) => /[[\]()]/.test(t) && !balanced(t));
        if (wrong.length && /className|:\s*["'`]|^\s*["'`]|\?|\+/.test(line)) {
          bad++;
          console.log(`${dir}/${file}:${i + 1}  ${wrong.slice(0, 3).join('  ')}`);
        }
      }
    });
  }
}
if (bad) {
  console.log(`\n${bad} class lists with a broken arbitrary value.`);
  process.exit(1);
}
console.log('classes: no broken arbitrary values');
