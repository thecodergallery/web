import { registry } from '@/registry';

/** Questions on /ai, also used in its structured data. Keep both in step by editing them here. */
export const aiFaq: [string, string][] = [
  ['What is the CoderGallery MCP server?', `It is a free server that lets AI coding tools search ${registry.length} CoderGallery React components, sections and templates, read their props, and install them into your project.`],
  ['Which AI tools can use it?', 'Claude Code, Cursor, Codex, VS Code and Lovable have setup steps on this page. Other tools that accept a remote MCP server link can use the same address.'],
  ['Is it really free?', 'Yes. The CoderGallery MCP server and every component are free. There is no account, key or paid plan.'],
  ['Where does the code go?', 'Into your project, as plain files you own. There is no package to install or keep updated.'],
  ['How does it stay current?', 'The server reads the live catalog on codergallery.com, so new components show up in your editor the day they ship.'],
  ['Does it work with TypeScript and Tailwind CSS?', 'Yes. It can fetch each component in JavaScript or TypeScript, with plain CSS or Tailwind CSS, to match your project.'],
  ['Can I choose the look of the components?', 'Yes. Ask for Mechanical (the default), Glass or Soft, for example "a pricing section from CoderGallery in Soft". Backgrounds and text effects look the same in every style, and the full-page templates keep their own design.'],
];
