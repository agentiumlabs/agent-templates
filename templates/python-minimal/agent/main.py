from typing import Any


async def handler(input_data: dict[str, Any]) -> dict[str, Any]:
    """Process input and generate output."""
    query = input_data["query"]

    # Your agent logic here
    result = f"Processed: {query}"

    return {"result": result}
