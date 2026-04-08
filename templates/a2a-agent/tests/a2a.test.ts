import { describe, it, expect } from "vitest";
import { getAgentCard } from "../src/agent-card";
import { handleTask } from "../src/task-handler";

describe("Agent Card", () => {
  it("should return a valid agent card", () => {
    const card = getAgentCard();

    expect(card.name).toBe("{{name}}");
    expect(card.version).toBe("1.0.0");
    expect(card.capabilities.streaming).toBe(true);
    expect(card.skills).toHaveLength(1);
    expect(card.skills[0].id).toBe("process_task");
  });
});

describe("Task Handler", () => {
  it("should process a task through pending → running → completed", async () => {
    const events: Array<{ event: string; data: unknown }> = [];

    const task = {
      id: "test-task-1",
      message: {
        role: "user",
        parts: [{ type: "text", text: "Hello, agent" }],
      },
    };

    await handleTask(task, (event, data) => {
      events.push({ event, data });
    });

    expect(events).toHaveLength(2);
    expect(events[0]).toEqual({
      event: "task-status",
      data: { id: "test-task-1", status: "running" },
    });
    expect(events[1].event).toBe("task-status");

    const completion = events[1].data as { id: string; status: string; message: { parts: Array<{ text: string }> } };
    expect(completion.status).toBe("completed");
    expect(completion.message.parts[0].text).toBe("Processed: Hello, agent");
  });
});
