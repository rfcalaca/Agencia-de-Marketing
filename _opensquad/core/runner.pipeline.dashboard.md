# Opensquad Pipeline Runner — Dashboard Mode

> This file is loaded when env var `OPENSQUAD_RUN_ID` is set (dashboard-spawned runs).
> It overrides ONLY the checkpoint behavior. All other rules come from `runner.pipeline.md`.

## Detection

At pipeline start, run via Bash:

```bash
echo $OPENSQUAD_RUN_ID
```

If output is non-empty (e.g. `run-1712790000000`), store as `$DASHBOARD_RUN_ID`. You are in dashboard mode.

## Dashboard Checkpoint Protocol

When a step has `type: checkpoint` and you are in dashboard mode, **NEVER use AskUserQuestion**.

### Step A — Write the pending question file

Use the Write tool to create `_opensquad/queue/pending-questions/$DASHBOARD_RUN_ID.json`:

```json
{
  "runId": "$DASHBOARD_RUN_ID",
  "question": "<checkpoint question text>",
  "header": "<step name or header>",
  "options": [
    { "label": "<option label>", "description": "<option description>" }
  ],
  "allowFreeText": true,
  "askedAt": "<ISO timestamp now>"
}
```

### Step B — Poll for the answer

Loop: run Bash `sleep 3`, then Read `_opensquad/queue/answers/$DASHBOARD_RUN_ID.json`. Repeat until the file exists.

When the file exists:
1. Read the `answer` field
2. Delete the file: `rm "_opensquad/queue/answers/$DASHBOARD_RUN_ID.json"`
3. Use the answer as the user's response
4. Continue pipeline execution normally

### Step C — Log output

Print to log:
```
⏳ [DASHBOARD] Aguardando resposta do usuário pela dashboard...
   Pergunta: <question text>
```

Also append to `state.json` `log` array (following Activity Log rules in `runner.pipeline.md`):
```json
{ "ts": "<ISO now>", "agent": "system", "msg": "⏸ Aguardando resposta: <question text truncated to 60 chars>" }
```
