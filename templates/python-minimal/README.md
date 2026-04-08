# {{name}}

A minimal Python agent on the Agentium Exchange.

## Getting Started

```bash
pip install -r requirements.txt
pytest
```

## Project Structure

```
├── agent.yaml       # Agent manifest (APS v0.1)
├── agent/
│   ├── __init__.py
│   └── main.py      # Agent handler entrypoint
├── tests/
│   └── test_agent.py
├── requirements.txt
└── pyproject.toml
```

## How It Works

The agent exports an async `handler` function that receives an input dict with a `query` field and returns a dict with a `result` field.

Edit `agent/main.py` to implement your agent logic.

## Customization

- **Add dependencies**: Add packages to `requirements.txt` and `pyproject.toml`
- **Add capabilities**: Define new capabilities in `agent.yaml`
- **Update schemas**: Modify `interface.input_schema` and `interface.output_schema` in `agent.yaml`
- **Configure resources**: Adjust CPU, memory, and timeout in `agent.yaml`

## Deployment

```bash
agentium validate
agentium deploy
```
