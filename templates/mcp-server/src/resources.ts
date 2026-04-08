import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

export function registerResources(server: McpServer): void {
  server.resource(
    "agent-info",
    "info://agent",
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify({
            name: "{{name}}",
            version: "1.0.0",
            tools: ["search", "get_data", "process"],
          }),
        },
      ],
    })
  );
}
