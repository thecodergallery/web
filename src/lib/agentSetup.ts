export const MCP_URL = 'https://mcp.codergallery.com/mcp';

export const agentSetup = {
  claude: {
    id: 'claude',
    name: 'Claude Code',
    command: `claude mcp add --transport http codergallery ${MCP_URL}`,
  },
  cursor: {
    id: 'cursor',
    name: 'Cursor',
    file: '.cursor/mcp.json',
    config: JSON.stringify({ mcpServers: { codergallery: { url: MCP_URL } } }, null, 2),
  },
  codex: {
    id: 'codex',
    name: 'Codex',
    command: `codex mcp add codergallery --url ${MCP_URL}`,
  },
} as const;
