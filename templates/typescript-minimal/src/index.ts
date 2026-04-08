import type { AgentInput, AgentOutput } from "@agentium/sdk";

export async function handler(input: AgentInput): Promise<AgentOutput> {
  const { query } = input;

  // Your agent logic here
  const result = `Processed: ${query}`;

  return { result };
}
