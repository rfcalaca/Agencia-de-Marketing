# Opensquad — Dashboard Run Queue

Esta pasta armazena o estado das execuções de squads disparadas pela dashboard.

## `active-runs.json`

Formato:

```json
{
  "runs": [
    {
      "runId": "run-1712790000000",
      "squad": "meta-ads-analyst",
      "pid": 12345,
      "startedAt": "2026-04-10T23:00:00.000Z",
      "logFile": "_opensquad/queue/logs/run-1712790000000.log",
      "status": "running"
    }
  ]
}
```

## Campos

- `runId`: `run-<epoch ms>` — identificador único.
- `squad`: código do squad.
- `pid`: PID do processo `claude -p` spawnado.
- `startedAt`: timestamp ISO.
- `logFile`: caminho relativo do arquivo de log.
- `status`: `running` | `completed` | `failed` | `stopped`.

## `logs/`

Um arquivo `.log` por runId. Stdout + stderr. Truncados para as últimas ~500 linhas.

## `pending-questions/<runId>.json`

Perguntas de checkpoint aguardando resposta do usuário via dashboard.

## `answers/<runId>.json`

Resposta do usuário para a pergunta pendente. O runner faz polling neste arquivo.

Os arquivos `active-runs.json`, `logs/*.log`, `pending-questions/*.json` e `answers/*.json` são gitignored.
