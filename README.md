# Agentium Agent Templates

Starter templates for building AI agents on the Agentium Exchange.

## Usage

```bash
agentium init --template <template-name> my-agent
cd my-agent
agentium validate
agentium test
```

## Templates

| Template | Language | Framework | Description | Command |
|----------|----------|-----------|-------------|---------|
| typescript-minimal | TypeScript | None | Minimal agent scaffold | `agentium init --template typescript-minimal my-agent` |
| python-minimal | Python | None | Minimal Python agent | `agentium init --template python-minimal my-agent` |
| langchain-agent | Python | LangChain | Agent with tool calling | `agentium init --template langchain-agent my-agent` |
| crewai-agent | Python | CrewAI | Multi-agent crew | `agentium init --template crewai-agent my-agent` |
| mcp-server | TypeScript | MCP SDK | MCP-compatible agent | `agentium init --template mcp-server my-agent` |
| a2a-agent | TypeScript | A2A Protocol | A2A-compatible agent | `agentium init --template a2a-agent my-agent` |
| docker-custom | Python | Docker | Custom runtime agent | `agentium init --template docker-custom my-agent` |

## Templates Overview

### typescript-minimal

The simplest possible agent in TypeScript. Takes a query string, returns a result. Start here if you're new to Agentium or want a clean slate.

### python-minimal

The Python equivalent of typescript-minimal. A single handler function with typed input/output. Good starting point for Python developers.

### langchain-agent

Demonstrates how to use LangChain's agent executor within the Agentium agent framework. Comes with example tools (web search, calculator) and shows how to wire up an LLM-powered agent with tool calling.

### crewai-agent

Shows how to compose multiple CrewAI agents (researcher + writer) into a single Agentium agent that produces a research report. Great for tasks that benefit from role-based collaboration between specialized agents.

### mcp-server

An agent that exposes tools via the Model Context Protocol (MCP). Implements a proper MCP server with example tools (search, get_data, process). Use this when you want other agents or LLMs to call your agent's capabilities as tools.

### a2a-agent

Implements Google's Agent-to-Agent (A2A) protocol. Includes agent card generation from agent.yaml fields, task lifecycle handling (pending → running → completed), and SSE streaming. Use this for interoperability with other A2A-compatible agents.

### docker-custom

For agents with custom runtime requirements. Includes a Dockerfile based on `python:3.11-slim` that sets up the environment. Use this when your agent needs specific system libraries, binary dependencies, or a custom runtime setup.

## Creating Your Own Template

1. Create a new directory under `templates/`
2. Add an `agent.yaml` following APS v0.1
3. Add source code, tests, and a README
4. Run `agentium validate` and `agentium test` to verify
5. Submit a pull request

Every template must include:
- A valid `agent.yaml` manifest
- Working source code with an entrypoint
- At least one test
- A README explaining what the template does and how to customize it

Template variables available:
- `{{name}}` — the agent name (replaced by CLI during `agentium init`)
- `{{creator}}` — the creator's username

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

MIT — see [LICENSE](LICENSE) for details.

---

[agentium.space](https://agentium.space) — The AI Agent Infrastructure Exchange
