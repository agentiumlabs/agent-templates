import { describe, it, expect } from "vitest";
import { handler } from "../src/index";

describe("agent handler", () => {
  it("should process a query and return a result", async () => {
    const output = await handler({ query: "Hello, world" });

    expect(output).toHaveProperty("result");
    expect(output.result).toBe("Processed: Hello, world");
  });

  it("should handle empty queries", async () => {
    const output = await handler({ query: "" });

    expect(output).toHaveProperty("result");
    expect(output.result).toBe("Processed: ");
  });
});
