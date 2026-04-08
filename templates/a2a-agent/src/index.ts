import http from "node:http";
import { getAgentCard } from "./agent-card.js";
import { handleTask } from "./task-handler.js";

const PORT = parseInt(process.env.PORT || "3000", 10);

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://localhost:${PORT}`);

  // Agent Card discovery endpoint
  if (url.pathname === "/.well-known/agent.json" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(getAgentCard()));
    return;
  }

  // Task execution endpoint with SSE streaming
  if (url.pathname === "/tasks/send" && req.method === "POST") {
    const body = await readBody(req);
    const task = JSON.parse(body);

    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    });

    await handleTask(task, (event: string, data: unknown) => {
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    });

    res.end();
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
});

function readBody(req: http.IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks).toString()));
    req.on("error", reject);
  });
}

server.listen(PORT, () => {
  console.log(`A2A agent listening on port ${PORT}`);
});
