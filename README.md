# Project Name

> Short description of your project.

## Quick Start

```bash
git clone <repo-url>
cd claude_code_project
npm install
cp .env.example .env
npm run dev
```

## Documentation

- [Architecture](docs/architecture.md)
- [API Contracts](docs/api.md)
- [Ecosystem / Data Schema](docs/ECOSYSTEM.md)
- [Architecture Decisions](docs/decisions/)
- [Runbooks](docs/runbooks/)
- [Changelog](CHANGELOG.md)

## Project Structure

```
claude_code_project/
├── CLAUDE.md              # AI context & instructions
├── README.md
├── CHANGELOG.md
├── .env.example
├── .mcp.json              # MCP server config
├── docs/
│   ├── architecture.md
│   ├── api.md
│   ├── ECOSYSTEM.md
│   ├── decisions/         # Architecture Decision Records
│   └── runbooks/
├── .claude/
│   ├── settings.json
│   ├── settings.local.json (gitignored)
│   ├── commands/          # Slash commands
│   ├── agents/            # Subagents
│   ├── hooks/             # Automation
│   └── skills/            # Reusable AI workflows
├── tools/
│   ├── scripts/
│   └── prompts/
└── src/
    ├── api/
    ├── persistence/
    ├── services/
    └── shared/
```

## Contributing

1. Create a feature branch
2. Follow coding conventions in `CLAUDE.md`
3. Run `npm run lint && npm run test`
4. Open a PR and run `/review-pr`
