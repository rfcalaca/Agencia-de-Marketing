---
task: "Pontuar o Relatório"
order: 1
input: |
  - strategy_report: relatório completo da Estela Estratégia
  - quality_criteria: checklist de critérios do quality-criteria.md
output: |
  - dimension_scores: score 0–10 por dimensão
  - checklist_results: cada item do checklist com PASS/FAIL
  - failed_items: lista de itens falhados com evidência do texto
---

# Pontuar o Relatório

Aplica o checklist de quality-criteria.md item por item e calcula score por dimensão.

## Process

1. **Ler o relatório completo** do strategy-report.md e o checklist do quality-criteria.md.

2. **Avaliar cada item do checklist** individualmente:
   - ✅ PASS: critério claramente atendido — citar evidência do texto
   - ❌ FAIL: critério não atendido ou parcialmente atendido — descrever o gap

3. **Calcular score por dimensão** (porcentagem de itens PASS × 10):
   - Completude de Dados (X itens)
   - Qualidade da Análise (X itens)
   - Qualidade das Recomendações (X itens)
   - Análise de Criativos (X itens, se aplicável)
   - Formatação e Apresentação (X itens)

4. **Verificar consistência numérica interna**: selecionar 3–5 números citados no texto e confirmar que batem com a tabela de dados correspondente. Sinalizar discrepâncias como ❌ FAIL automático.

5. **Testar o Resumo Executivo** de forma independente: ler apenas os 3 bullets sem contexto do resto do relatório — eles fazem sentido sozinhos?

## Output Format

```markdown
## Scores por Dimensão

| Dimensão               | Itens | PASS | FAIL | Score |
|-----------------------|-------|------|------|-------|
| Completude de Dados   | 5     | 5    | 0    | 10/10 |
| Qualidade da Análise  | 6     | 5    | 1    | 8/10  |
| Recomendações         | 5     | 5    | 0    | 10/10 |
| Análise de Criativos  | 5     | 4    | 1    | 8/10  |
| Formatação            | 5     | 4    | 1    | 8/10  |

## Checklist Detalhado

### Completude de Dados
- ✅ Todas as métricas do funil presentes — CPM, CTR, CPC, IC Rate, Purchase Rate, ROAS na tabela principal
- ✅ Comparação presente — colunas "Período Ant." e "Benchmark" na tabela
...

### Análise de Criativos
- ❌ Criativos com < 7 dias não marcados como dados insuficientes — AD_005 aparece na tabela sem nota de insuficiência
```

## Quality Criteria

- [ ] Todos os itens do quality-criteria.md avaliados com PASS/FAIL
- [ ] Score calculado para cada dimensão
- [ ] Consistência numérica verificada (mínimo 3 números cruzados)
- [ ] Resumo executivo testado de forma independente

## Veto Conditions

Reject and redo if ANY are true:
1. Algum item do checklist não avaliado — todos são obrigatórios
2. Score calculado sem contar os itens PASS/FAIL individualmente
