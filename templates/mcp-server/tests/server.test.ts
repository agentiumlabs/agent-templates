import { describe, it, expect } from "vitest";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerTools } from "../src/tools";
import { registerResources } from "../src/resources";

describe("MCP server", () => {
  it("should create a server and register tools without errors", () => {
    const server = new McpServer({
      name: "test-server",
      version: "1.0.0",
    });

    expect(() => registerTools(server)).not.toThrow();
  });

  it("should register resources without errors", () => {
    const server = new McpServer({
      name: "test-server",
      version: "1.0.0",
    });

    expect(() => registerResources(server)).not.toThrow();
  });
});
