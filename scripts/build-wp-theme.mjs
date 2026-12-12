// Builds the WordPress blog theme into dist-theme/codergallery (+ codergallery.zip):
// the PHP templates from wordpress/theme, the site footer rendered from React, and a
// Tailwind build of the site's design system limited to the classes the theme uses.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC = path.join(ROOT, 'wordpress/theme');
const OUT = path.join(ROOT, 'dist-theme/codergallery');
const SSR = path.join(ROOT, 'dist-ssr-theme');
const bin = (n) => path.join(ROOT, 'node_modules/.bin', n);
const version = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version;
const rev = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: ROOT }).toString().trim();

fs.rmSync(path.join(ROOT, 'dist-theme'), { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'parts'), { recursive: true });

// 1. Footer HTML from the React component
execFileSync(bin('vite'), ['build', '--ssr', 'src/entry-server.tsx', '--outDir', SSR, '--logLevel', 'error'], { cwd: ROOT, stdio: 'inherit' });
const { renderFooter } = await import(pathToFileURL(path.join(SSR, 'entry-server.js')).href);
fs.writeFileSync(path.join(OUT, 'parts/footer.html'), renderFooter());
fs.rmSync(SSR, { recursive: true, force: true });

// 2. Templates and script
for (const f of fs.readdirSync(SRC, { recursive: true })) {
  const from = path.join(SRC, f);
  if (fs.statSync(from).isDirectory() || /\.css$/.test(f)) continue;
  fs.mkdirSync(path.dirname(path.join(OUT, f)), { recursive: true });
  fs.copyFileSync(from, path.join(OUT, f));
}

// 3. CSS: same tokens and components as the site, purged against the theme files
const cfg = path.join(ROOT, 'dist-theme/tailwind.theme.config.js');
fs.writeFileSync(
  cfg,
  `import base from ${JSON.stringify(path.join(ROOT, 'tailwind.config.js'))};\nexport default { ...base, content: [${JSON.stringify(OUT + '/**/*.{php,html,js}')}] };\n`,
);
const css = path.join(ROOT, 'dist-theme/style.raw.css');
execFileSync(bin('tailwindcss'), ['-c', cfg, '-i', path.join(SRC, 'theme.css'), '-o', css, '--minify'], { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'] });
const header = `/*
Theme Name: CoderGallery
Theme URI: https://codergallery.com/blog/
Author: CoderGallery
Description: Lightweight blog theme matching codergallery.com. Generated from github.com/thecodergallery/web (wordpress/theme), build ${rev}. Do not edit on the server.
Version: ${version}-${rev}
Requires at least: 6.4
Requires PHP: 7.4
Text Domain: codergallery
*/
`;
fs.writeFileSync(path.join(OUT, 'style.css'), header + fs.readFileSync(css, 'utf8'));
fs.rmSync(css);
fs.rmSync(cfg);

// 4. Zip (for upload through WordPress or Hostinger)
// fixed timestamps so an unchanged theme gives a byte-identical zip
for (const f of fs.readdirSync(OUT, { recursive: true })) fs.utimesSync(path.join(OUT, f), 315532800, 315532800);
execFileSync('zip', ['-qrX', '../codergallery.zip', '.'], { cwd: OUT });
const size = (f) => (fs.statSync(f).size / 1024).toFixed(1) + ' KB';
console.log(`theme: dist-theme/codergallery (style.css ${size(path.join(OUT, 'style.css'))}), dist-theme/codergallery.zip ${size(path.join(ROOT, 'dist-theme/codergallery.zip'))}`);
