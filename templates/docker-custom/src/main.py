"""Custom Docker-based agent with HTTP server."""

import json
from http.server import HTTPServer, BaseHTTPRequestHandler
from typing import Any


def process(input_data: dict[str, Any]) -> dict[str, Any]:
    """Process input and generate output.

    Replace this with your custom agent logic.
    This runs inside a Docker container with full control over dependencies.
    """
    query = input_data["query"]
    result = f"Processed: {query}"
    return {"result": result}


class AgentHandler(BaseHTTPRequestHandler):
    def do_POST(self):
        content_length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(content_length)
        input_data = json.loads(body)

        output = process(input_data)

        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(output).encode())

    def log_message(self, format, *args):
        pass  # Suppress default logging


def main():
    port = 8080
    server = HTTPServer(("0.0.0.0", port), AgentHandler)
    print(f"Agent server listening on port {port}")
    server.serve_forever()


if __name__ == "__main__":
    main()
