import pytest
from agent.main import handler


@pytest.mark.asyncio
async def test_handler_processes_query():
    output = await handler({"query": "Hello, world"})

    assert "result" in output
    assert output["result"] == "Processed: Hello, world"


@pytest.mark.asyncio
async def test_handler_handles_empty_query():
    output = await handler({"query": ""})

    assert "result" in output
    assert output["result"] == "Processed: "
