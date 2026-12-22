---
execution: inline
agent: sara-session
inputFile: squads/videos-animados-2/pipeline/data/prompts.md
outputFile: squads/videos-animados-2/pipeline/data/session-resume.md
---

# Step 07: Inicialização de Sessão

## Context Loading

- `squads/videos-animados-2/pipeline/data/prompts.md` — lista de prompts aprovados
- `squads/videos-animados-2/pipeline/data/batch-config.md` — configuração do lote
- `squads/videos-animados-2/pipeline/data/skill-selected.md` — Skill usada
- `squads/videos-animados-2/pipeline/data/image-mode.md` — modo de imagem
- `squads/videos-animados-2/pipeline/data/session-resume.md` — se existir, retomar de onde parou

## Instructions

### Process

1. Verificar se SESSION-RESUME existe com itens Done. Se sim: retomar de onde parou.
2. Se não existe: criar do zero com todos os prompts como `⏳ Pending`.
3. Preencher header completo: data, model, skill, settings.
4. Montar tabela com todos os prompts (descrição resumida de 5 palavras).
5. Definir `Next: #1` (ou próximo pendente se retomando).
6. Incluir comando de recuperação ao final.
7. Salvar em `pipeline/data/session-resume.md`.

## Output Format

```markdown
# Session Resume — Video
## Squad: Vídeos Animados 2.0 | Data: YYYY-MM-DD
## Model: Seedance 2.0 Fast | Skill: {id}
## Settings: 9:16 | {duração de batch-config.md: 8s ou 15s} | 720p | Ref: OFF/ON

## Progress
| # | Descrição (5 palavras)    | Ref Image | Status      |
|---|---------------------------|-----------|-------------|
| 1 | {5 primeiras palavras}    | none/{path}| ⏳ Pending |

## Next: #1
## Last known state: Session initialized. Browser not yet opened.

## Recuperação
Leia o SESSION-RESUME.md e continue de onde paramos.
```

## Output Example

```markdown
# Session Resume — Video
## Squad: Vídeos Animados 2.0 | Data: 2026-04-23
## Model: Seedance 2.0 Fast | Skill: 01-cinematic
## Settings: 9:16 | 8s | 720p | Ref: OFF

## Progress
| # | Descrição                  | Ref Image | Status     |
|---|----------------------------|-----------|------------|
| 1 | Extreme close-up man Tokyo | none      | ⏳ Pending |
| 2 | Macro coffee pour overhead | none      | ⏳ Pending |
| 3 | Woman walking sunlit alley | none      | ⏳ Pending |

## Next: #1
## Last known state: Session initialized. Browser not yet opened.

## Recuperação
Leia o SESSION-RESUME.md e continue de onde paramos.
```

## Veto Conditions

Rejeitar se ANY for verdadeiro:
1. Número de itens diferente do número de prompts em prompts.md
2. Itens Done sendo sobrescritos em retomada de sessão

## Quality Criteria

- [ ] Todos os prompts listados na tabela
- [ ] Header completo (data, model, skill, settings)
- [ ] Next apontando para primeiro item pendente
- [ ] Comando de recuperação presente
