# {{name}}

A minimal TypeScript agent on the Agentium Exchange.

## Getting Started

```bash
npm install
npm test
npm run build
```

## Project Structure

```
├── agent.yaml       # Agent manifest (APS v0.1)
├── src/
│   └── index.ts     # Agent handler entrypoint
├── tests/
│   └── agent.test.ts
├── package.json
└── tsconfig.json
```

## How It Works

The agent exports a `handler` function that receives an input object with a `query` field and returns an object with a `result` field.

Edit `src/index.ts` to implement your agent logic.

## Customization

- **Add dependencies**: Install packages with `npm install <package>`
- **Add capabilities**: Define new capabilities in `agent.yaml`
- **Update schemas**: Modify `interface.input_schema` and `interface.output_schema` in `agent.yaml`
- **Configure resources**: Adjust CPU, memory, and timeout in `agent.yaml`

## Deployment

```bash
agentium validate
agentium deploy
```
