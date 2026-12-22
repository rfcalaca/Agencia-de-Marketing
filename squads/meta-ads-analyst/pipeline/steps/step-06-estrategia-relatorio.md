---
execution: inline
agent: squads/meta-ads-analyst/agents/estela-estrategia
inputFile: squads/meta-ads-analyst/output/metrics-analysis.md
outputFile: squads/meta-ads-analyst/output/strategy-report.md
---

# Step 06: Estratégia e Relatório Final

## Context Loading

Load these files before executing:
- `squads/meta-ads-analyst/output/metrics-analysis.md` — análise de funil e insights do Dante Dados
- `squads/meta-ads-analyst/output/creative-analysis.md` — scoring de criativos e variações do Carlos Criativo
- `squads/meta-ads-analyst/pipeline/data/domain-framework.md` — estrutura do relatório final
- `squads/meta-ads-analyst/pipeline/data/output-examples.md` — exemplos de relatório de alta qualidade
- `squads/meta-ads-analyst/pipeline/data/anti-patterns.md` — erros a evitar nas recomendações
- `squads/meta-ads-analyst/pipeline/data/quality-criteria.md` — critérios que a Vera vai usar para revisar

## Instructions

### Process

1. **Sintetizar insights de métricas e criativos** em uma narrativa coesa. Identificar o tema central da análise (ex: "problema de landing page", "fadiga de criativos", "campanha de escala pronta").

2. **Gerar máximo 5 recomendações** priorizadas por Impacto × Confiança. Cada uma com: ação específica, impacto esperado, confiança, esforço e prioridade.

3. **Incorporar sugestões de criativos** do Carlos Criativo nas recomendações — sempre incluir pelo menos 1 recomendação de variação de criativo.

4. **Escrever Resumo Executivo** com exatamente 3 bullets que possam ser lidos de forma independente.

   **Regra de nomes de campanha:** Sempre usar o nome completo da campanha exatamente como consta no raw-data.json. Nunca abreviar, renomear ou criar apelidos para campanhas.

5. **Compilar relatório completo** seguindo a estrutura do domain-framework.md, usando os output-examples.md como referência de qualidade e profundidade.

6. **Incluir seção "Próximos Passos"** com as top 3 ações que devem ser executadas esta semana.

## Output Format

```markdown
# Relatório Meta Ads — [Período]
**Conta:** [Nome] | **Período:** [X dias] | **Janela:** [atribuição]

---

## Resumo Executivo
- [Bullet 1 — principal resultado com número e comparação]
- [Bullet 2 — principal problema ou oportunidade]
- [Bullet 3 — recomendação imediata mais importante]

---

## Métricas Principais
[Tabela completa com comparação e benchmark]

## Análise de Funil
[Funil visual com taxas + ponto de ruptura]

## Análise por Campanha
[Tabela obrigatória com as seguintes colunas para cada campanha, usando nome completo:]

| Campanha | Spend | % Budget | Impressões | Cliques | IC | CPA | Valor de Conversão | ROAS | Ação |
|---|---|---|---|---|---|---|---|---|---|

Onde:
- **IC** = número de Initiate Checkouts
- **CPA** = Custo por Compra (Spend ÷ Compras) — exibir como R$ X,XX
- **Valor de Conversão** = receita total gerada pela campanha (purchase_value)
- **ROAS** = website_purchase_roas da campanha
- Se a campanha não tiver compras, exibir CPA e ROAS como "—"

Após a tabela, incluir decisão detalhada por campanha (Pausar / Monitorar / Aumentar Budget) com justificativa.

## Análise de Criativos
[Tabela de scoring + top/bottom criativos]

## Variações de Criativos Sugeridas
[Tabela com variações + hipóteses]

## Insights
[4–6 insights com nível de confiança]

## Recomendações Priorizadas
[5 recomendações ordenadas por prioridade]

## Próximos Passos (esta semana)
1. [Ação 1 — prioridade alta]
2. [Ação 2]
3. [Ação 3]

## Metodologia
[Período, fonte, janela de atribuição, exclusões]
```

## Quality Criteria

- [ ] Resumo executivo com exatamente 3 bullets legíveis de forma independente
- [ ] Tabela de Análise por Campanha com colunas: Campanha, Spend, % Budget, Impressões, Cliques, IC, CPA, Valor de Conversão, ROAS, Ação
- [ ] Nomes completos das campanhas (sem abreviações) na tabela e nas decisões
- [ ] Máximo 5 recomendações com todos os 5 campos (ação, impacto, confiança, esforço, prioridade)
- [ ] Recomendações ordenadas por prioridade (Alta primeiro)
- [ ] Pelo menos 1 recomendação de variação de criativo
- [ ] Seção "Próximos Passos" presente
- [ ] Nenhum qualificador vago no texto
