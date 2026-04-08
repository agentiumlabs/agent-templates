# Contributing to Agentium Agent Templates

Thanks for your interest in contributing to the Agentium agent templates.

## Adding a New Template

1. Create a directory under `templates/` with a descriptive name
2. Include the following files at minimum:
   - `agent.yaml` — valid APS v0.1 manifest
   - Source code with a working entrypoint
   - At least one test
   - `README.md` explaining the template
3. Use `{{name}}` and `{{creator}}` as template variables where appropriate
4. Ensure your template passes validation:
   ```bash
   agentium validate
   agentium test
   ```
5. Add your template to the root README.md table
6. Submit a pull request

## Guidelines

- Keep templates minimal and well-documented
- Do not include real API keys, URLs, or credentials
- All code must have at least one passing test
- Follow the existing code style of similar templates
- Templates should work out of the box after variable substitution

## Reporting Issues

Open an issue describing the problem, which template is affected, and steps to reproduce.

## Code of Conduct

Be respectful, constructive, and inclusive.
