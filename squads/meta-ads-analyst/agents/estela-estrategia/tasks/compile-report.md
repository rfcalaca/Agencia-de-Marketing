---
task: "Compilar Relatório Final"
order: 2
input: |
  - recommendations: recomendações priorizadas da tarefa anterior
  - metrics_analysis: análise completa do Dante Dados
  - creative_analysis: análise completa do Carlos Criativo
output: |
  - strategy_report: relatório completo pronto para revisão da Vera
---

# Compilar Relatório Final

Monta o relatório executivo completo integrando análise de métricas, criativos e recomendações em um documento coeso.

## Process

1. **Escrever o Resumo Executivo** com exatamente 3 bullets. Regra de ouro:
   - Bullet 1: resultado principal com número e comparação (ROAS, compras, investimento)
   - Bullet 2: principal problema ou oportunidade identificada (com dado específico)
   - Bullet 3: recomendação mais urgente (ação + impacto esperado)
   Testar se os 3 bullets fazem sentido sem ler o resto do relatório.

2. **Montar seção de Métricas** copiando a tabela do metrics-analysis.md. Garantir que todas as colunas estão alinhadas e o Status (🟢🟡🔴🔍) está visível.

3. **Montar seção de Análise de Funil** com o mapa visual do funil e o ponto de ruptura destacado.

4. **Montar seção de Criativos** com a tabela de scoring e Top 3 / Bottom 3.

5. **Montar seção de Insights** com os 4–6 insights do Dante Dados, mantendo o "Isso significa que..." em cada um.

6. **Inserir Recomendações Priorizadas** com todos os 5 campos por recomendação.

7. **Inserir Próximos Passos** (top 3 ações da semana).

8. **Escrever Metodologia**: período, fonte de dados (Meta Ads API), janela de atribuição, exclusões, benchmarks utilizados.

9. **Revisar o documento completo**: verificar que não há qualificadores vagos, que todos os números no texto batem com as tabelas, e que o relatório segue os output-examples.md em profundidade e qualidade.

## Output Format

```markdown
# Relatório Meta Ads — [Período]
**Conta:** [Nome] | **Período:** [X dias] | **Janela de atribuição:** [spec]

---

## Resumo Executivo
- [Bullet 1]
- [Bullet 2]
- [Bullet 3]

---

## Métricas Principais
[Tabela completa]

## Análise de Funil
[Mapa visual + ponto de ruptura]

## Análise de Criativos
[Tabela de scoring + top/bottom]

## Variações Sugeridas
[Tabela de variações]

## Insights
[4–6 insights com confiança]

## Recomendações Priorizadas
[5 recomendações com todos os campos]

## Próximos Passos (esta semana)
1.
2.
3.

## Metodologia
- Período: [...]
- Fonte: Meta Ads API — nível de anúncio
- Janela de atribuição: [...]
- Benchmarks: [fontes]
- Exclusões: [...]
```

## Quality Criteria

- [ ] Resumo executivo com exatamente 3 bullets independentes
- [ ] Todas as seções do template presentes e preenchidas
- [ ] Nenhum número no texto diverge da tabela de dados
- [ ] Metodologia completa com período, fonte, janela e exclusões
- [ ] Qualidade visual equivalente ao output-examples.md

## Veto Conditions

Reject and redo if ANY are true:
1. Resumo executivo com mais ou menos de 3 bullets
2. Número no texto não bate com a tabela correspondente
