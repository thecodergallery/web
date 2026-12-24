# CoderGallery MCP server

The CoderGallery MCP server is a free server that lets AI coding tools search 142 React components, sections and templates, read their props and install them into a project.

## Connect the MCP server

Server link (Streamable HTTP, no account or key): https://mcp.codergallery.com/mcp

### Claude Code

```sh
claude mcp add --transport http codergallery https://mcp.codergallery.com/mcp
```

### Codex

```sh
codex mcp add codergallery --url https://mcp.codergallery.com/mcp
```

### Cursor (.cursor/mcp.json)

```json
{
  "mcpServers": {
    "codergallery": {
      "url": "https://mcp.codergallery.com/mcp"
    }
  }
}
```

### VS Code (.vscode/mcp.json)

```json
{
  "servers": {
    "codergallery": {
      "type": "http",
      "url": "https://mcp.codergallery.com/mcp"
    }
  }
}
```

### Lovable

Open Connectors, press Add custom, choose MCP server, paste the server link and pick No authentication.

## Questions

### What is the CoderGallery MCP server?

It is a free server that lets AI coding tools search 142 CoderGallery React components, sections and templates, read their props, and install them into your project.

### Which AI tools can use it?

Claude Code, Cursor, Codex, VS Code and Lovable have setup steps on this page. Other tools that accept a remote MCP server link can use the same address.

### Is it really free?

Yes. The CoderGallery MCP server and every component are free. There is no account, key or paid plan.

### Where does the code go?

Into your project, as plain files you own. There is no package to install or keep updated.

### How does it stay current?

The server reads the live catalog on codergallery.com, so new components show up in your editor the day they ship.

### Does it work with TypeScript and Tailwind CSS?

Yes. It can fetch each component in JavaScript or TypeScript, with plain CSS or Tailwind CSS, to match your project.

### Can I choose the look of the components?

Yes. Ask for Mechanical (the default), Glass or Soft, for example "a pricing section from CoderGallery in Soft". Backgrounds and text effects look the same in every style, and the full-page templates keep their own design.
