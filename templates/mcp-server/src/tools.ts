import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export function registerTools(server: McpServer): void {
  server.tool(
    "search",
    "Search for items by query",
    { query: z.string().describe("Search query string") },
    async ({ query }) => {
      // Replace with real search logic
      const results = [
        { id: "1", title: `Result for: ${query}`, score: 0.95 },
        { id: "2", title: `Another result for: ${query}`, score: 0.87 },
      ];

      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify(results, null, 2),
          },
        ],
      };
    }
  );

  server.tool(
    "get_data",
    "Retrieve data by identifier",
    { id: z.string().describe("Unique identifier for the data item") },
    async ({ id }) => {
      // Replace with real data retrieval
      const data = {
        id,
        name: `Item ${id}`,
        status: "active",
        updated_at: new Date().toISOString(),
      };

      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify(data, null, 2),
          },
        ],
      };
    }
  );

  server.tool(
    "process",
    "Process and transform input data",
    {
      data: z.string().describe("Input data to process"),
      format: z.enum(["json", "csv", "text"]).describe("Output format").default("json"),
    },
    async ({ data, format }) => {
      // Replace with real processing logic
      let output: string;

      switch (format) {
        case "csv":
          output = `data,processed\n"${data}",true`;
          break;
        case "text":
          output = `Processed: ${data}`;
          break;
        default:
          output = JSON.stringify({ input: data, processed: true });
      }

      return {
        content: [
          {
            type: "text" as const,
            text: output,
          },
        ],
      };
    }
  );
}
