import { transform } from 'sucrase';

export type Lang = 'javascript' | 'typescript' | 'react';

/** Turns the playground code into plain CommonJS the sandbox iframe can run. */
export function compile(code: string, lang: Lang): string {
  // Plain scripts run as-is (sloppy mode, like the browser console), so lessons about `this` behave as taught.
  if (lang === 'javascript' && !/^\s*(import|export)\s/m.test(code)) {
    new Function(code); // throws a SyntaxError here instead of inside the sandbox
    return code;
  }
  const transforms: ('typescript' | 'jsx' | 'imports')[] = ['imports'];
  if (lang === 'typescript' || lang === 'react') transforms.unshift('typescript');
  if (lang === 'react') transforms.unshift('jsx');
  return transform(code, { transforms, production: true, filePath: lang === 'react' ? 'App.tsx' : 'main.ts' }).code;
}
