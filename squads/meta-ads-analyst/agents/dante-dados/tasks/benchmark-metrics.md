---
task: "Gerar Insights com Benchmarks"
order: 2
input: |
  - funnel_map: mapa do funil com ponto de ruptura
  - metrics_table: tabela de métricas classificadas
  - campaign_table: comparativo de campanhas
output: |
  - insights: lista de 4–6 insights com nível de confiança
  - anomalies: lista de anomalias críticas detectadas
---

# Gerar Insights com Benchmarks

Transforma padrões e anomalias identificadas na análise em insights de negócio acionáveis com implicação explícita.

## Process

1. **Identificar os 4–6 padrões mais relevantes** da análise: o que está claramente acima ou abaixo do benchmark, o que mudou significativamente, qual é o tema central desta análise (ex: "problema de conversão pós-clique", "escala possível", "fadiga de criativos").

2. **Estruturar cada insight** com:
   - **O que aconteceu**: dados específicos com números e direção
   - **Por que importa**: impacto no negócio
   - **"Isso significa que..."**: implicação direta e ação sugerida
   - **Nível de confiança**: Alta (3+ períodos consistentes), Média (2 períodos), Baixa (1 período ou dados conflitantes)

3. **Verificar correlações vs. causalidades**: usar "correlaciona com", "coincidiu com" — nunca "causou" sem evidência controlada.

4. **Compilar anomalias críticas**: métricas com variação > 25% em qualquer direção, com contexto e hipótese.

5. **Revisar que nenhum qualificador vago aparece**: "significativo", "bom desempenho", "bastante" → substituir por números em todos os casos.

## Output Format

```markdown
## Insights

1. **[Título descritivo do insight — máx 10 palavras]**
   [O que aconteceu: dados específicos com número e comparação]
   [Por que importa: implicação de negócio]
   Isso significa que [ação direta ou diagnóstico].
   **Confiança: Alta** — [justificativa: ex: "padrão consistente por 3 semanas"]

2. [próximo insight...]

## Anomalias Críticas 🚨

- **[Métrica]**: [valor atual] vs [período anterior] = [variação%] — [hipótese]
```

## Quality Criteria

- [ ] Entre 4 e 6 insights (não menos, não mais)
- [ ] Todo insight tem "Isso significa que..." na conclusão
- [ ] Nível de confiança explícito em cada insight com justificativa
- [ ] Nenhum qualificador vago no texto
- [ ] Correlação ≠ causalidade respeitada

## Veto Conditions

Reject and redo if ANY are true:
1. Qualquer insight sem "Isso significa que..." — implicação é obrigatória
2. Mais de 6 insights — cortar os menos relevantes
