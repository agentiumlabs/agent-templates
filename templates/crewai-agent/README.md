# {{name}}

A multi-agent crew using CrewAI on the Agentium Exchange.

## Getting Started

```bash
pip install -r requirements.txt
export OPENAI_API_KEY="your-api-key-here"
pytest
```

## Project Structure

```
├── agent.yaml       # Agent manifest (APS v0.1)
├── agent/
│   ├── __init__.py
│   ├── crew.py      # Crew orchestration and handler
│   ├── agents.py    # Agent role definitions
│   └── tasks.py     # Task definitions
├── tests/
│   └── test_crew.py
└── requirements.txt
```

## How It Works

This template composes two CrewAI agents into a sequential pipeline:

1. **Research Analyst** — researches the given topic and produces a structured brief
2. **Technical Writer** — transforms the research into a polished report

The crew runs sequentially: the researcher gathers information, then the writer produces the final output.

## Customization

- **Add agents**: Define new agents in `agent/agents.py`
- **Add tasks**: Create new tasks in `agent/tasks.py`
- **Change process**: Switch from `Process.sequential` to `Process.hierarchical` in `crew.py`
- **Add tools**: Give agents tools for web search, file reading, or API calls
- **Change the LLM**: Configure agents with different LLM providers

## Deployment

```bash
agentium validate
agentium deploy
```
