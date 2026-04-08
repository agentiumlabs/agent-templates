# {{name}}

An A2A-compatible agent on the Agentium Exchange.

## Getting Started

```bash
npm install
npm test
npm start
```

## Project Structure

```
├── agent.yaml         # Agent manifest (APS v0.1, protocol: a2a)
├── src/
│   ├── index.ts       # HTTP server entrypoint
│   ├── agent-card.ts  # A2A Agent Card generation
│   └── task-handler.ts # Task lifecycle handling
├── tests/
│   └── a2a.test.ts
├── package.json
└── tsconfig.json
```

## How It Works

This agent implements the [Agent-to-Agent (A2A) protocol](https://google.github.io/A2A/):

- **Agent Card** — served at `/.well-known/agent.json` for discovery
- **Task Handling** — accepts tasks at `/tasks/send` with SSE streaming
- **Lifecycle** — tasks transition through `pending → running → completed`

The agent card is automatically generated from `agent.yaml` fields.

## Customization

- **Add skills**: Define new skills in the agent card and handle them in `task-handler.ts`
- **Add push notifications**: Enable `pushNotifications` in the agent card capabilities
- **Custom processing**: Replace the placeholder logic in `handleTask` with your agent's core functionality
- **Authentication**: Add auth middleware to the HTTP server for secured endpoints

## Deployment

```bash
agentium validate
agentium deploy
```
