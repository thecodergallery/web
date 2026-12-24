# CoderGallery MCP server

Lets AI editors (Cursor, Claude Code, Codex, VS Code, Lovable) search, explain and install the free
animated React components and page sections from [codergallery.com](https://codergallery.com).

Tools: `list_categories`, `search_components` (a whole-page request returns a section-by-section plan;
templates only when asked for), `get_component` (props, usage, theming block, install commands),
`get_component_code` (full source in any of 4 flavours), `get_install_command` and `get_theming`
(the shared `--cg-*` colour and font variables with a copy-paste `:root` block).

Every tool except `list_categories` takes a `style`: `mechanical` (default), `glass` or `soft`. A search also understands it
in plain words ("pricing in soft", "glassmorphism navbar"). When a whole page is wanted and nobody named
a style, the plan starts by telling the AI to ask the user which one they want. The catalog says per component which styles exist; effects that
look the same everywhere and templates get their normal version with a line that says why.

It reads the live catalog at `https://codergallery.com/r/catalog.json` (written by the site build),
so new components appear without a new release of this server.

## Run

- Remote (Streamable HTTP): `npm start`, endpoint `/mcp`, port from `PORT` (default 3000).
- Local (stdio): `node src/stdio.js`.
- `CODERGALLERY_URL` points it at another copy of the site (for testing).

Setup steps for each editor: https://codergallery.com/ai
