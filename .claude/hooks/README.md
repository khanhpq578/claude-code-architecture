# Hooks

Shell scripts that run automatically before/after Claude Code actions.

Hooks are configured in `.claude/settings.json`.

## Current Hooks

### PostToolUse — Auto Lint
Runs `npm run lint` after every file edit.

### PreToolUse — Test Before Commit
Runs `npm run test` before every `git commit`.

## Adding a Hook

1. Create your script here: `.claude/hooks/my-hook.sh`
2. Reference it in `settings.json`:

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "bash .claude/hooks/my-hook.sh"
          }
        ]
      }
    ]
  }
}
```

## Hook Types
- `PreToolUse` — runs before an action (can block it)
- `PostToolUse` — runs after an action
- `Notification` — triggered on Claude notifications
