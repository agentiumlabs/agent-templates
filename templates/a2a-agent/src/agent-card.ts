export interface AgentCard {
  name: string;
  description: string;
  url: string;
  version: string;
  capabilities: {
    streaming: boolean;
    pushNotifications: boolean;
  };
  skills: Array<{
    id: string;
    name: string;
    description: string;
  }>;
}

export function getAgentCard(): AgentCard {
  const baseUrl = process.env.AGENT_URL || "http://localhost:3000";

  return {
    name: "{{name}}",
    description: "An A2A-compatible agent on the Agentium Exchange",
    url: baseUrl,
    version: "1.0.0",
    capabilities: {
      streaming: true,
      pushNotifications: false,
    },
    skills: [
      {
        id: "process_task",
        name: "Process Task",
        description: "Process a task and return results",
      },
    ],
  };
}
