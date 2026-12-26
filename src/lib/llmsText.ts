// Plain-text versions of the site for AI tools: /llms.txt (index), /llms-full.txt (every component with
// props and usage) and a .md file next to each component, lesson and the MCP page. Built by scripts/prerender.mjs.
import { hasUiStyle, registry, installCommand, type RegistryItem } from '@/registry';
import { categoryPages, categoryPath, itemsIn, publishedCategoryPages, summaryOf } from '@/lib/categoryPages';
import { agentSetup, MCP_URL } from '@/lib/agentSetup';
import { aiFaq } from '@/lib/aiFaq';
import { courseIndex, lessonCount, loadCourse } from '@/lib/learn';
import { agency, app, company, companyFaq, companyProfiles, EMAIL, founder, founderFaq, founderProfiles, profiles, UPDATED, type Moment } from '@/lib/company';
import { SITE } from '@/lib/useSeo';

const cell = (s: string) => s.replace(/\|/g, '\\|').replace(/\s+/g, ' ');
const total = courseIndex.reduce((n, c) => n + lessonCount(c), 0);

const setup = `## Connect the MCP server

Server link (Streamable HTTP, no account or key): ${MCP_URL}

### Claude Code

\`\`\`sh
${agentSetup.claude.command}
\`\`\`

### Codex

\`\`\`sh
${agentSetup.codex.command}
\`\`\`

### Cursor (${agentSetup.cursor.file})

\`\`\`json
${agentSetup.cursor.config}
\`\`\`

### VS Code (.vscode/mcp.json)

\`\`\`json
${JSON.stringify({ servers: { codergallery: { type: 'http', url: MCP_URL } } }, null, 2)}
\`\`\`

### Lovable

Open Connectors, press Add custom, choose MCP server, paste the server link and pick No authentication.`;

const componentMd = (r: RegistryItem, level = '#') => `${level} ${r.name}

${r.tagline}

${summaryOf(r)}

- Page: ${SITE}/components/${r.slug}
- Category: ${r.category}

${level}# Install

\`\`\`sh
${installCommand(r.slug)}
${installCommand(r.slug, { lang: 'ts', styling: 'tw' })}
\`\`\`

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.${hasUiStyle(r, 'glass') && hasUiStyle(r, 'soft') ? ` For another UI style, put -glass or -soft right after the slug: ${r.slug}-soft-ts-tw.` : ''}

${level}# Usage

\`\`\`jsx
${r.usage(r.defaults, r.defaults)}
\`\`\`

${level}# Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
${r.props.map((p) => `| ${p.map((x) => cell(String(x))).join(' | ')} |`).join('\n')}
`;

const intro = `# CoderGallery

> CoderGallery (${SITE}) is a free, MIT-licensed library of ${registry.length} animated React components, page sections and website templates, with an MCP server for AI coding tools and ${total} free JavaScript, React and TypeScript lessons.

- Components have no dependencies besides React. Each comes in JavaScript and TypeScript, with plain CSS or Tailwind CSS.
- Install any component with the shadcn CLI: \`npx shadcn@latest add @codergallery/<slug>\`. Add -ts, -tw or -ts-tw after the slug for the other versions. CoderGallery is in the shadcn registry directory, so no setup is needed. Each item is also a file: ${SITE}/r/<slug>.json.
- Most components come in three UI styles: Mechanical (default), Glass and Soft. Add -glass or -soft right after the slug, before the version: @codergallery/<slug>-soft-ts-tw.
- AI editors can search and install components through the free MCP server at ${MCP_URL}.
- No account is needed for the components, the MCP server or the lessons.
`;

const facts = (items: [string, string][]) => items.map(([k, v]) => `- ${k}: ${v}`).join('\n');
const moments = (items: Moment[]) => items.map((m) => `- ${m.when}: ${m.what}${m.more ? ` (${m.more})` : ''}`).join('\n');
const answers = (items: [string, string][]) => items.map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n');
const links = (items: { name: string; url: string }[]) => items.map((p) => `- ${p.name}: ${p.url}`).join('\n');

export async function textFiles(): Promise<Record<string, string>> {
  const files: Record<string, string> = {};

  files['llms.txt'] = `${intro}
## Start here

- [Use with AI (MCP server)](${SITE}/ai.md): set up the MCP server in Claude Code, Cursor, Codex, VS Code or Lovable
- [Installation](${SITE}/components/installation): shadcn CLI, manual copy or AI editor
- [Theming](${SITE}/components/theming): shared --cg-* colour and font variables
- [Component catalog (JSON)](${SITE}/r/catalog.json): every component with props and usage
- [All components in one file](${SITE}/llms-full.txt): props and usage as Markdown

${publishedCategoryPages
  .map((p) => `## ${p.heading}\n\n${itemsIn(p.category).map((r) => `- [${r.name}](${SITE}/components/${r.slug}.md): ${r.tagline}`).join('\n')}`)
  .join('\n\n')}

## Free courses

${courseIndex.map((c) => `- [Learn ${c.title}](${SITE}/learn/${c.slug}): ${lessonCount(c)} lessons. ${c.description}`).join('\n')}
- [Playground](${SITE}/playground): run JavaScript, React and TypeScript in the browser

## About

- [About CoderGallery](${SITE}/about.md): who runs it, when it started and how it is licensed
- [Saifullah Khan, founder](${SITE}/founder.md): biography, work history and official profiles
- [Press kit](${SITE}/press): logo, founder photo and descriptions
- [Contact](${SITE}/contact): ${EMAIL}

## Optional

- [Blog](${SITE}/blog/): articles on React, Next.js, JavaScript and AI coding tools
- [Source code](https://github.com/thecodergallery/web): GitHub repository, MIT license
`;

  files['llms-full.txt'] = `${intro}
${setup}

${categoryPages.filter((p) => publishedCategoryPages.includes(p)).map((p) => `# ${p.heading}\n\n${p.intro}\n\n${SITE}${categoryPath(p.category)}\n\n${itemsIn(p.category).map((r) => componentMd(r, '##')).join('\n')}`).join('\n')}`;

  files['ai.md'] = `# CoderGallery MCP server

The CoderGallery MCP server is a free server that lets AI coding tools search ${registry.length} React components, sections and templates, read their props and install them into a project.

${setup}

## Questions

${aiFaq.map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n')}
`;

  files['founder.md'] = `# ${founder.name}, founder of CoderGallery

${founder.short}

Last updated ${UPDATED.text}. Page: ${SITE}/founder

${facts(founder.facts)}

## Story

${founder.story.join('\n\n')}

## Timeline

${moments(founder.timeline)}

## Official profiles

${links([...founderProfiles, profiles.x, agency, app])}

## Questions

${answers(founderFaq)}
`;

  files['about.md'] = `# About CoderGallery

${company.short}

Last updated ${UPDATED.text}. Page: ${SITE}/about

${facts(company.facts)}

## Story

${company.story.join('\n\n')}

## Timeline

${moments(company.timeline)}

## Official accounts

${links(companyProfiles)}

## Questions

${answers(companyFaq)}
`;

  for (const r of registry) files[`components/${r.slug}.md`] = componentMd(r);

  for (const c of courseIndex) {
    const course = await loadCourse(c.slug);
    for (const l of course?.modules.flatMap((m) => m.lessons) ?? [])
      files[`learn/${c.slug}/${l.slug}.md`] = `# ${l.title}\n\nA free ${c.title} lesson from CoderGallery: ${SITE}/learn/${c.slug}/${l.slug}\n\n${l.content}\n${l.code ? `\n## Example\n\n\`\`\`${c.lang}\n${l.code}\n\`\`\`\n` : ''}${l.output ? `\nOutput:\n\n\`\`\`\n${l.output}\n\`\`\`\n` : ''}`;
  }
  return files;
}
