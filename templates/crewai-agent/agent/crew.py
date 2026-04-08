from typing import Any

from crewai import Crew, Process

from .agents import researcher, writer
from .tasks import create_research_task, create_writing_task


async def handler(input_data: dict[str, Any]) -> dict[str, Any]:
    """Run the CrewAI crew to research a topic and produce a report."""
    topic = input_data["topic"]

    research_task = create_research_task(topic)
    writing_task = create_writing_task(topic)

    crew = Crew(
        agents=[researcher, writer],
        tasks=[research_task, writing_task],
        process=Process.sequential,
        verbose=False,
    )

    result = crew.kickoff()

    return {"report": str(result)}
