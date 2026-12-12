import { transform } from 'sucrase';

export type Lang = 'javascript' | 'typescript' | 'react';

/** Turns the playground code into plain CommonJS the sandbox iframe can run. */
export function compile(code: string, lang: Lang): string {
  const transforms: ('typescript' | 'jsx' | 'imports')[] = ['imports'];
  if (lang === 'typescript' || lang === 'react') transforms.unshift('typescript');
  if (lang === 'react') transforms.unshift('jsx');
  return transform(code, { transforms, production: true, filePath: lang === 'react' ? 'App.tsx' : 'main.ts' }).code;
}
