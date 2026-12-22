---
execution: inline
agent: squads/meta-ads-analyst/agents/vera-veredito
inputFile: squads/meta-ads-analyst/output/strategy-report.md
outputFile: squads/meta-ads-analyst/output/review-verdict.md
---

# Step 07: Revisão e Veredito

## Context Loading

Load these files before executing:
- `squads/meta-ads-analyst/output/strategy-report.md` — relatório final produzido pela Estela Estratégia
- `squads/meta-ads-analyst/pipeline/data/quality-criteria.md` — checklist completo de critérios de qualidade

## Instructions

### Process

1. **Aplicar checklist item por item** do quality-criteria.md contra o strategy-report.md. Marcar cada item como ✅ PASS ou ❌ FAIL com evidência do texto.

2. **Calcular score por dimensão** (0–10):
   - Completude de Dados
   - Qualidade da Análise
   - Qualidade das Recomendações
   - Análise de Criativos
   - Formatação e Apresentação

3. **Verificar consistência numérica interna**: números citados no texto batem com os da tabela?

4. **Emitir veredito**: APROVADO (score ≥ 7 em todas as dimensões) ou REJEITAR.

5. **Se REJEITAR**: listar todos os critérios falhados com instrução específica de correção para a Estela Estratégia.

## Output Format

```markdown
# Veredito de Revisão

## Scores por Dimensão
| Dimensão               | Score |
|-----------------------|-------|
| Completude de Dados   | X/10  |
| Qualidade da Análise  | X/10  |
| Recomendações         | X/10  |
| Análise de Criativos  | X/10  |
| Formatação            | X/10  |
| **Score Geral**       | X/10  |

## Checklist Detalhado
[Item por item com ✅/❌]

## VEREDITO: [APROVADO / REJEITAR]

### Se REJEITAR — Correções Necessárias:
1. [Critério falhado] → [Instrução de correção específica]
...
```

## Quality Criteria

- [ ] Todos os itens do quality-criteria.md avaliados
- [ ] Score calculado para cada dimensão
- [ ] Veredito explícito em maiúsculas
- [ ] Em rejeição: lista completa de todos os critérios falhados com instruções
- [ ] Consistência numérica verificada

## On Reject

Se o veredito for REJEITAR: o pipeline retorna ao Step 06 (Estela Estratégia) com o feedback de correção.
