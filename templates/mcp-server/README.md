# {{name}}

An MCP-compatible agent exposing tools on the Agentium Exchange.

## Getting Started

```bash
npm install
npm test
npm run build
```

## Project Structure

```
├── agent.yaml       # Agent manifest (APS v0.1, protocol: mcp)
├── src/
│   ├── index.ts     # MCP server entrypoint
│   ├── tools.ts     # Tool definitions (search, get_data, process)
│   └── resources.ts # MCP resource definitions
├── tests/
│   └── server.test.ts
├── package.json
└── tsconfig.json
```

## How It Works

This agent implements a Model Context Protocol (MCP) server that exposes tools other agents and LLMs can call:

- **search** — Search for items by query string
- **get_data** — Retrieve data by identifier
- **process** — Process and transform input data into different formats

The server uses stdio transport for communication.

## Customization

- **Add tools**: Register new tools in `src/tools.ts` using `server.tool()`
- **Add resources**: Register new resources in `src/resources.ts` using `server.resource()`
- **Change transport**: Switch from stdio to SSE or HTTP for different deployment scenarios
- **Add prompts**: Use `server.prompt()` to expose reusable prompt templates

## Deployment

```bash
agentium validate
agentium deploy
```
