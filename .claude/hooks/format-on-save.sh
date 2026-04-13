#!/bin/bash
# format-on-save.sh
# Auto-formats TypeScript files after Claude edits them.
# Hook config in settings.json triggers this after Write/Edit.

FILE="$1"

if [[ "$FILE" == *.ts || "$FILE" == *.tsx ]]; then
  npx prettier --write "$FILE" --silent 2>/dev/null || true
fi
