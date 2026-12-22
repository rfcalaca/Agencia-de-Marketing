---
task: "Atualizar Progresso da Sessão"
order: 2
input: |
  - prompt_index: Número do prompt que foi processado
  - result: Done | Failed | Skipped
  - failure_reason: Motivo (se Failed)
  - file_saved: Path do arquivo salvo (se Done)
  - next_index: Próximo prompt a ser executado
output: |
  - session_resume: pipeline/data/session-resume.md atualizado
---

# Atualizar Progresso da Sessão

Atualiza o SESSION-RESUME.md imediatamente após cada vídeo, refletindo o estado real da sessão.

## Process

1. **Ler o SESSION-RESUME.md atual**.

2. **Localizar a linha do prompt processado** na tabela de progresso.

3. **Atualizar o status**:
   - Sucesso: `✅ Done`
   - Falha: `❌ Failed: {motivo resumido}`
   - Pulado: `⏭ Skipped: {motivo}`

4. **Atualizar "Next: #N"** para o próximo item pendente.

5. **Atualizar "Last known state"** com descrição precisa do estado atual do browser:
   - `Browser open, on video page, settings confirmed, ready for prompt #N`
   - `Browser open, video #N generating, approx 50% complete`
   - `Browser open, download completed for #N, ready for #N+1`

6. **Salvar o arquivo atualizado**.

## Output Format

Atualização da linha na tabela:
```
| N | {descrição} | {ref} | ✅ Done     |
| N | {descrição} | {ref} | ❌ Failed: timeout 8min |
```

Atualização do footer:
```
## Next: #N+1
## Last known state: Browser open, video page, settings confirmed, ready for #N+1.

## Recuperação
Leia o SESSION-RESUME.md e continue de onde paramos.
```

## Output Example

```markdown
## Progress
| # | Descrição                    | Ref Image | Status                        |
|---|------------------------------|-----------|-------------------------------|
| 1 | Extreme close-up man Tokyo   | none      | ✅ Done (tokyo-night-01.mp4)  |
| 2 | Woman walking sunlit alley   | none      | ✅ Done (walking-alley-02.mp4)|
| 3 | Hands typing keyboard macro  | none      | ❌ Failed: timeout 8min       |
| 4 | Coffee pour slow motion      | none      | ⏳ Pending                    |

## Next: #4
## Last known state: Browser open, on video page, settings confirmed.
Vídeo #3 falhou por timeout. Pular para #4 ou regenerar #3 primeiro.

## Recuperação
Leia o SESSION-RESUME.md e continue de onde paramos.
```

## Quality Criteria

- [ ] Atualização feita imediatamente após cada vídeo (não ao final do lote)
- [ ] Status correto: Done / Failed com motivo / Skipped
- [ ] "Next" apontando para o próximo item pendente correto
- [ ] "Last known state" preciso e atual
- [ ] Arquivo sem inconsistências entre status e arquivos reais

## Veto Conditions

Rejeitar se ANY for verdadeiro:
1. Status atualizado para Done sem arquivo .mp4 correspondente em output/YYYY-MM-DD/
2. "Next" apontando para item já marcado como Done
