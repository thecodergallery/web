# CoderGallery MCP server

Lets AI editors (Cursor, Claude Code, Codex, VS Code, Lovable) search, explain and install the free
animated React components and page sections from [codergallery.com](https://codergallery.com).

Tools: `list_categories`, `search_components`, `get_component` (props, usage, install commands),
`get_component_code` (full source in any of 4 flavours) and `get_install_command`.

It reads the live catalog at `https://codergallery.com/r/catalog.json` (written by the site build),
so new components appear without a new release of this server.

## Run

- Remote (Streamable HTTP): `npm start`, endpoint `/mcp`, port from `PORT` (default 3000).
- Local (stdio): `node src/stdio.js`.
- `CODERGALLERY_URL` points it at another copy of the site (for testing).

Setup steps for each editor: https://codergallery.com/ai
