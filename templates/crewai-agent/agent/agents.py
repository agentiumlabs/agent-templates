from crewai import Agent

researcher = Agent(
    role="Research Analyst",
    goal="Find comprehensive and accurate information about the given topic",
    backstory=(
        "You are an experienced research analyst skilled at finding, "
        "synthesizing, and evaluating information from multiple sources. "
        "You produce thorough, well-organized research briefs."
    ),
    verbose=False,
    allow_delegation=False,
)

writer = Agent(
    role="Technical Writer",
    goal="Transform research findings into a clear, well-structured report",
    backstory=(
        "You are a skilled technical writer who excels at turning complex "
        "research into readable, well-organized reports. You focus on "
        "clarity, accuracy, and logical flow."
    ),
    verbose=False,
    allow_delegation=False,
)
