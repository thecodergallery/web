#!/usr/bin/env node
// Remote CoderGallery MCP server (Streamable HTTP, stateless), for hosted use at https://mcp.codergallery.com/mcp.
// Every request gets a fresh server and transport, so there is no session state to lose on restarts.
import http from 'node:http';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { createServer, VERSION } from './tools.js';

const PORT = Number(process.env.PORT) || 3000;
const MAX_BODY = 1024 * 1024;

const cors = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, POST, DELETE, OPTIONS',
  'access-control-allow-headers': 'content-type, accept, mcp-session-id, mcp-protocol-version, authorization',
  'access-control-expose-headers': 'mcp-session-id',
};

function send(res, status, body, type = 'application/json') {
  res.writeHead(status, { 'content-type': type, ...cors });
  res.end(typeof body === 'string' ? body : JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) {
        reject(new Error('too large'));
        req.destroy();
      } else chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

const INFO = `CoderGallery MCP server ${VERSION}

Free animated React components and page sections for your AI editor.
Endpoint: https://mcp.codergallery.com/mcp (Streamable HTTP, no key needed)
Setup for Cursor, Claude Code, Codex, VS Code and Lovable: https://codergallery.com/ai
`;

http
  .createServer(async (req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    if (req.method === 'OPTIONS') return send(res, 204, '');
    if (url.pathname === '/' || url.pathname === '/health') {
      return url.pathname === '/health' ? send(res, 200, { ok: true, version: VERSION }) : send(res, 200, INFO, 'text/plain; charset=utf-8');
    }
    if (url.pathname !== '/mcp') return send(res, 404, { error: 'Not found. The MCP endpoint is /mcp.' });

    // Stateless server: no SSE stream to resume and no session to delete.
    if (req.method !== 'POST') {
      return send(res, 405, { jsonrpc: '2.0', error: { code: -32000, message: 'Method not allowed. Send MCP requests with POST.' }, id: null });
    }
    let body;
    try {
      body = JSON.parse(await readBody(req));
    } catch {
      return send(res, 400, { jsonrpc: '2.0', error: { code: -32700, message: 'Parse error' }, id: null });
    }
    const server = createServer();
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
    res.on('close', () => {
      transport.close();
      server.close();
    });
    for (const [k, v] of Object.entries(cors)) res.setHeader(k, v);
    try {
      await server.connect(transport);
      await transport.handleRequest(req, res, body);
    } catch (e) {
      console.error(e);
      if (!res.headersSent) send(res, 500, { jsonrpc: '2.0', error: { code: -32603, message: 'Internal server error' }, id: null });
    }
  })
  .listen(PORT, () => console.log(`CoderGallery MCP server ${VERSION} on port ${PORT}`));
