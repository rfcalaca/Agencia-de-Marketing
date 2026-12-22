#!/bin/bash

# Agent Agency — Install Script
# Installs the /agency skill globally so it appears in Claude Code autocomplete

SKILL_SRC="$(cd "$(dirname "$0")" && pwd)/.claude/skills/agency"
SKILL_DST="$HOME/.claude/skills/agency"

echo "Installing /agency skill..."

if [ ! -d "$SKILL_SRC" ]; then
  echo "Error: skill not found at $SKILL_SRC"
  exit 1
fi

mkdir -p "$HOME/.claude/skills"
cp -r "$SKILL_SRC" "$SKILL_DST"

echo "Done! The /agency command is now available in Claude Code."
echo "Restart Claude Code if it is already open."
