import { build } from 'esbuild';
await build({
  entryPoints: ['sandbox/runtime-entry.js'],
  bundle: true,
  minify: true,
  format: 'iife',
  define: { 'process.env.NODE_ENV': '"production"' },
  outfile: 'public/sandbox/runtime.js',
});
console.log('sandbox runtime built');
