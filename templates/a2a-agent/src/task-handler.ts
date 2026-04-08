type TaskStatus = "pending" | "running" | "completed" | "failed";

interface Task {
  id: string;
  message: {
    role: string;
    parts: Array<{ type: string; text: string }>;
  };
}

interface TaskUpdate {
  id: string;
  status: TaskStatus;
  message?: {
    role: string;
    parts: Array<{ type: string; text: string }>;
  };
}

type SendEvent = (event: string, data: unknown) => void;

export async function handleTask(task: Task, send: SendEvent): Promise<void> {
  const { id } = task;

  // Transition: pending → running
  send("task-status", { id, status: "running" } satisfies TaskUpdate);

  try {
    // Extract input text from the task message
    const inputText = task.message.parts
      .filter((p) => p.type === "text")
      .map((p) => p.text)
      .join("\n");

    // Your agent logic here
    const result = `Processed: ${inputText}`;

    // Transition: running → completed
    const completion: TaskUpdate = {
      id,
      status: "completed",
      message: {
        role: "agent",
        parts: [{ type: "text", text: result }],
      },
    };

    send("task-status", completion);
  } catch (error) {
    // Transition: running → failed
    const failure: TaskUpdate = {
      id,
      status: "failed",
      message: {
        role: "agent",
        parts: [
          {
            type: "text",
            text: `Error: ${error instanceof Error ? error.message : "Unknown error"}`,
          },
        ],
      },
    };

    send("task-status", failure);
  }
}
