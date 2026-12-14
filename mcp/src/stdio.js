#!/usr/bin/env node
// Local CoderGallery MCP server over stdio: `npx codergallery-mcp` (once published) or `node mcp/src/stdio.js`.
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { createServer } from './tools.js';

await createServer().connect(new StdioServerTransport());
