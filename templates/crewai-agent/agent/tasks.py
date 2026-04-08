from crewai import Task

from .agents import researcher, writer


def create_research_task(topic: str) -> Task:
    """Create a research task for the given topic."""
    return Task(
        description=(
            f"Research the topic: '{topic}'. "
            "Find key facts, recent developments, and important context. "
            "Organize your findings into a structured research brief."
        ),
        expected_output="A structured research brief with key findings and sources.",
        agent=researcher,
    )


def create_writing_task(topic: str) -> Task:
    """Create a writing task to produce the final report."""
    return Task(
        description=(
            f"Using the research brief, write a comprehensive report about: '{topic}'. "
            "The report should have an introduction, main findings, analysis, "
            "and conclusion. Make it clear and accessible."
        ),
        expected_output="A well-structured report with introduction, findings, analysis, and conclusion.",
        agent=writer,
    )
