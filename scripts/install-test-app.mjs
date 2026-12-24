// Writes an App that uses the installed components.
import fs from 'node:fs';
const args = process.argv.slice(2);
const ts = fs.existsSync('tsconfig.json');
const all = args[0] === '--all';
const names = all ? fs.readdirSync('src/components').filter((n) => /^[A-Z0-9]/.test(n)) : args;
fs.writeFileSync(`src/App.${ts ? 'tsx' : 'jsx'}`, all
  ? names.map((n, i) => `import * as C${i} from '@/components/${n}/${n}';`).join('\n') + `\nexport default function App() { return <pre>{JSON.stringify([${names.map((_, i) => `Object.keys(C${i})`)}])}</pre>; }\n`
  : names.map((n) => `import ${n} from '@/components/${n}/${n}';`).join('\n') + `\nexport default function App() { return <main>${names.map((n) => `<${n} theme="light" />`).join('')}</main>; }\n`);
