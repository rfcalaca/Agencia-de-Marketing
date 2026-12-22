#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="/Users/erick/Documents/Software/Agencia 100% AI/Agent_Agency"
ENV_FILE="$PROJECT_ROOT/.env.mcp.local"

if [ -f "$ENV_FILE" ]; then
  set -a
  # shellcheck disable=SC1090
  . "$ENV_FILE"
  set +a
fi

if [ -z "${GITHUB_PERSONAL_ACCESS_TOKEN:-}" ] && [ -n "${GITHUB_PAT:-}" ]; then
  export GITHUB_PERSONAL_ACCESS_TOKEN="$GITHUB_PAT"
fi

if [ -z "${GITHUB_PERSONAL_ACCESS_TOKEN:-}" ] && [ -n "${GH_TOKEN:-}" ]; then
  export GITHUB_PERSONAL_ACCESS_TOKEN="$GH_TOKEN"
fi

if [ -z "${GITHUB_PERSONAL_ACCESS_TOKEN:-}" ]; then
  echo "GITHUB_PERSONAL_ACCESS_TOKEN, GITHUB_PAT, or GH_TOKEN is required for the GitHub MCP server." >&2
  exit 1
fi

exec docker run -i --rm \
  -e GITHUB_PERSONAL_ACCESS_TOKEN \
  ghcr.io/github/github-mcp-server
