from agent.agents import researcher, writer
from agent.tasks import create_research_task, create_writing_task


def test_researcher_agent_configured():
    assert researcher.role == "Research Analyst"
    assert researcher.allow_delegation is False


def test_writer_agent_configured():
    assert writer.role == "Technical Writer"
    assert writer.allow_delegation is False


def test_research_task_created():
    task = create_research_task("AI agents")
    assert "AI agents" in task.description
    assert task.agent == researcher


def test_writing_task_created():
    task = create_writing_task("AI agents")
    assert "AI agents" in task.description
    assert task.agent == writer
