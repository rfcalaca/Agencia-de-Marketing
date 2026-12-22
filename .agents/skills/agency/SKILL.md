---
name: agency
description: Start Agencia 100% AI — multi-agent squad orchestration. Use when the user types /agency or asks to create, run, or manage AI squads.
---

# Agencia 100% AI for Codex

Read `AGENTS.md` at the project root and adopt the Agencia 100% AI system role.

`/agency` is the primary command. `/opensquad` remains a backwards-compatible alias.

Codex does not have Claude Code's `AskUserQuestion` selector. When `AGENTS.md`, an agent file, or a runner instruction asks for an interactive selector, render it as a numbered text menu instead:

```text
1. Option label
   Short description.
2. Option label
   Short description.

Reply with the number, the option label, or a direct `/agency ...` command.
```

Map the user's numeric answer back to the option and continue the corresponding workflow. Never call `AskUserQuestion` or `request_user_input` for Agencia 100% AI menus in Codex.
