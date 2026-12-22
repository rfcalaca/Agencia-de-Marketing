---
task: "Verificar Outputs Pós-Geração"
order: 2
input: |
  - output_folder: squads/videos-animados-2/output/YYYY-MM-DD/
  - session_resume: pipeline/data/session-resume.md
  - prompts_file: pipeline/data/prompts.md
output: |
  - session_report: output/YYYY-MM-DD/session-report.md
  - final_verdict: APROVAR / REJEITAR lote final
---

# Verificar Outputs Pós-Geração

Verifica que todos os vídeos gerados foram salvos corretamente e produz o relatório final da sessão.

## Process

1. **Listar arquivos** em `squads/videos-animados-2/output/YYYY-MM-DD/` via Bash (`ls -lh`).

2. **Para cada arquivo .mp4**:
   - Verificar que existe em disco
   - Verificar tamanho > 1MB
   - Verificar nomenclatura `[keyword]-[NN].mp4`
   - Confirmar que corresponde a um prompt do lote

3. **Comparar com SESSION-RESUME.md**:
   - Itens marcados como ✅ Done devem ter arquivo correspondente
   - Itens com ❌ Failed devem estar documentados com motivo

4. **Verificar cobertura**:
   - Total de prompts no lote = N
   - Total de .mp4 válidos = M
   - Pendentes/falhos = N - M

5. **Gerar session-report.md**.

## Output Format

```markdown
# Session Report
## Squad: Vídeos Animados 2.0
## Data: YYYY-MM-DD
## Skill: {skill}
## Total planejado: N | Gerados: M | Falhos: F

| # | Arquivo                | Tamanho | Status    | Observação         |
|---|------------------------|---------|-----------|---------------------|
| 1 | keyword-01.mp4        | 42MB    | ✅ Ok     |                     |
| 2 | keyword-02.mp4        | 38MB    | ✅ Ok     |                     |
| 3 | —                     | —       | ❌ Falhou | Timeout 8min        |

## Próximos Passos
{lista de ações necessárias, se houver}

## Veredito Final: APROVADO / REJEITAR (N itens pendentes)
```

## Output Example

```markdown
# Session Report
## Squad: Vídeos Animados 2.0
## Data: 2026-04-23
## Skill: 01-cinematic
## Total planejado: 4 | Gerados: 3 | Falhos: 1

| # | Arquivo              | Tamanho | Status    | Observação             |
|---|----------------------|---------|-----------|------------------------|
| 1 | tokyo-night-01.mp4  | 42MB    | ✅ Ok     |                        |
| 2 | walking-alley-02.mp4| 38MB    | ✅ Ok     |                        |
| 3 | keyboard-macro-03.mp4| 45MB   | ✅ Ok     |                        |
| 4 | —                   | —       | ❌ Falhou | Timeout após 8min      |

## Próximos Passos
- Regenerar vídeo #4 (coffee-pour) na próxima sessão
- Leia SESSION-RESUME.md e continue de onde paramos

## Veredito Final: APROVADO COM PENDÊNCIA
3/4 vídeos gerados com sucesso. 1 item para regenerar.
```

## Quality Criteria

- [ ] Todos os arquivos .mp4 verificados em disco (não apenas no log)
- [ ] Tamanho verificado: > 1MB por arquivo
- [ ] Nomenclatura verificada: `[keyword]-[NN].mp4`
- [ ] Consistência com SESSION-RESUME validada
- [ ] session-report.md salvo em `output/YYYY-MM-DD/`
- [ ] Próximos passos indicados para itens com falha

## Veto Conditions

Marcar como REJEITAR se ANY for verdadeiro:
1. Arquivo marcado como Done no SESSION-RESUME não existe em disco
2. Arquivo existe mas tamanho < 1MB (download corrompido)
