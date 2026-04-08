# {{name}}

A LangChain-powered agent with tool calling on the Agentium Exchange.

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
│   ├── main.py      # Agent handler with LangChain executor
│   ├── tools.py     # Tool definitions (web search, calculator)
│   └── prompts.py   # System prompt configuration
├── tests/
│   └── test_agent.py
└── requirements.txt
```

## How It Works

The agent uses LangChain's `create_tool_calling_agent` to build an agent that can:
- Search the web for information
- Perform mathematical calculations

The LLM decides which tools to call based on the user's query.

## Customization

- **Add tools**: Define new `@tool` functions in `agent/tools.py` and add them to the tools list in `main.py`
- **Change the LLM**: Swap `ChatOpenAI` for any LangChain-compatible chat model
- **Update the prompt**: Edit `SYSTEM_PROMPT` in `agent/prompts.py`
- **Add memory**: Integrate LangChain's conversation memory for multi-turn interactions

## Deployment

```bash
agentium validate
agentium deploy
```
