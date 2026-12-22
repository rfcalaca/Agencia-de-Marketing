---
task: "Inicializar SESSION-RESUME"
order: 1
input: |
  - prompts_file: pipeline/data/prompts.md
  - batch_config: pipeline/data/batch-config.md
  - existing_resume: pipeline/data/session-resume.md (se existir)
output: |
  - session_resume: pipeline/data/session-resume.md inicializado
---

# Inicializar SESSION-RESUME

Cria ou retoma o SESSION-RESUME.md antes de qualquer geração do lote.

## Process

1. **Verificar se SESSION-RESUME existe**: Ler `pipeline/data/session-resume.md`.
   - Se existir e tiver itens Done: **retomar de onde parou** — não sobrescrever.
   - Se não existir ou estiver vazio: **criar do zero**.

2. **Ler prompts.md**: Extrair lista de prompts com descrição resumida (primeiras 5 palavras).

3. **Ler image-mode.md**: Identificar se usa imagem de referência e qual path.

4. **Montar tabela de progresso**: Um item por prompt, todos com status `⏳ Pending` (a menos que esteja retomando sessão).

5. **Salvar em `pipeline/data/session-resume.md`**.

## Output Format

```markdown
# Session Resume — Video
## Squad: Vídeos Animados 2.0
## Data: YYYY-MM-DD
## Model: Seedance 2.0 Fast
## URL: higgsfield.ai/create/video/
## Skill: {skill-id}

## Settings
- Aspect ratio: 9:16
- Duration: 8s
- Resolution: 720p
- Reference image: OFF | ON ({path})

## Progress
| # | Descrição               | Ref Image     | Status      |
|---|-------------------------|---------------|-------------|
| 1 | {primeiras 5 palavras}  | none / {path} | ⏳ Pending  |
| 2 | {primeiras 5 palavras}  | none          | ⏳ Pending  |

## Next: #1
## Last known state: Session initialized. Browser not yet opened.

## Recuperação
Leia o SESSION-RESUME.md e continue de onde paramos.
```

## Output Example

```markdown
# Session Resume — Video
## Squad: Vídeos Animados 2.0
## Data: 2026-04-23
## Model: Seedance 2.0 Fast
## URL: higgsfield.ai/create/video/
## Skill: 01-cinematic

## Settings
- Aspect ratio: 9:16
- Duration: 8s
- Resolution: 720p
- Reference image: OFF

## Progress
| # | Descrição                    | Ref Image | Status     |
|---|------------------------------|-----------|------------|
| 1 | Extreme close-up man Tokyo   | none      | ⏳ Pending |
| 2 | Woman walking sunlit alley   | none      | ⏳ Pending |
| 3 | Hands typing keyboard macro  | none      | ⏳ Pending |
| 4 | Coffee pour slow motion      | none      | ⏳ Pending |

## Next: #1
## Last known state: Session initialized. Browser not yet opened.

## Recuperação
Leia o SESSION-RESUME.md e continue de onde paramos.
```

## Quality Criteria

- [ ] Todos os prompts do lote listados na tabela
- [ ] Status inicial `⏳ Pending` para novos itens
- [ ] "Next: #N" apontando para o primeiro item pendente
- [ ] Comando de recuperação presente ao final
- [ ] Se retomando: itens Done preservados corretamente

## Veto Conditions

Rejeitar se ANY for verdadeiro:
1. Número de itens na tabela diferente do número de prompts em prompts.md
2. Itens Done sendo sobrescritos como Pending em uma retomada de sessão
