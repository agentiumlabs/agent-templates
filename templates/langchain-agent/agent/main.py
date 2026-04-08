from typing import Any

from langchain.agents import AgentExecutor, create_tool_calling_agent
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI

from .tools import calculator, web_search
from .prompts import SYSTEM_PROMPT


async def handler(input_data: dict[str, Any]) -> dict[str, Any]:
    """Run the LangChain agent with tool calling."""
    query = input_data["query"]

    llm = ChatOpenAI(model="gpt-4o-mini", temperature=0)

    tools = [web_search, calculator]

    prompt = ChatPromptTemplate.from_messages([
        ("system", SYSTEM_PROMPT),
        ("human", "{input}"),
        ("placeholder", "{agent_scratchpad}"),
    ])

    agent = create_tool_calling_agent(llm, tools, prompt)
    executor = AgentExecutor(agent=agent, tools=tools, verbose=False)

    result = await executor.ainvoke({"input": query})

    return {
        "result": result["output"],
        "tool_calls": [
            step[0].tool for step in result.get("intermediate_steps", [])
        ],
    }
