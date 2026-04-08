# {{name}}

A custom Docker-based agent on the Agentium Exchange.

## Getting Started

```bash
# Run locally
pip install -r requirements.txt
python src/main.py

# Or build and run with Docker
docker build -t {{name}} .
docker run -p 8080:8080 {{name}}
```

## Project Structure

```
├── agent.yaml       # Agent manifest (APS v0.1, engine: docker)
├── Dockerfile       # Custom runtime environment
├── src/
│   └── main.py      # Agent server with HTTP handler
└── requirements.txt
```

## How It Works

The agent runs as an HTTP server inside a Docker container. It accepts POST requests with JSON input and returns JSON output.

The Dockerfile is based on `python:3.11-slim` and can be customized to install any system libraries or dependencies your agent needs.

## Customization

- **System dependencies**: Add `apt-get install` commands to the Dockerfile
- **Python packages**: Add dependencies to `requirements.txt`
- **Base image**: Change the `FROM` line in the Dockerfile for different runtimes
- **GPU support**: Use an NVIDIA base image and set `gpu: true` in `agent.yaml`
- **Agent logic**: Replace the `process()` function in `src/main.py`

## Deployment

```bash
agentium validate
agentium deploy
```
