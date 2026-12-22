---
execution: subagent
agent: squads/meta-ads-analyst/agents/dante-dados
inputFile: squads/meta-ads-analyst/output/raw-data.json
outputFile: squads/meta-ads-analyst/output/metrics-analysis.md
model_tier: powerful
---

# Step 03: Análise de Performance de Campanhas

## Context Loading

Load these files before executing:
- `squads/meta-ads-analyst/output/raw-data.json` — dados brutos coletados pelo Marco Metrics
- `squads/meta-ads-analyst/pipeline/data/research-brief.md` — benchmarks de mercado 2026 para comparação
- `squads/meta-ads-analyst/pipeline/data/domain-framework.md` — framework CAIR e critérios de classificação de saúde
- `squads/meta-ads-analyst/pipeline/data/anti-patterns.md` — erros a evitar na análise
- `squads/meta-ads-analyst/pipeline/data/campaign-config.md` — meta de ROAS definida pelo usuário

## Instructions

### Process

1. **Construir tabela de métricas principais** com comparação período a período (se dados anteriores disponíveis) e benchmark de mercado para cada métrica. Aplicar classificação de saúde: 🟢🟡🔴🔍.

2. **Mapear o funil de conversão completo**:
   ```
   Impressões → CTR → CPC → Initiate Checkout Rate → Purchase Rate → ROAS
   ```
   Identificar o ponto de ruptura: onde a taxa cai mais do que o esperado pelo benchmark.

3. **Analisar cada campanha individualmente** com as seguintes métricas obrigatórias, usando o nome completo da campanha exatamente como retornado pelo raw-data.json — nunca abreviar ou renomear:
   - Spend, % do budget total, Impressões, Cliques
   - **IC** (Initiate Checkouts — número absoluto)
   - **CPA** (Custo por Compra = Spend ÷ Compras; exibir como R$ X,XX ou "—" se sem compras)
   - **Valor de Conversão** (purchase_value da campanha em R$)
   - **ROAS** (website_purchase_roas; "—" se sem compras)
   - Ação recomendada (Pausar / Monitorar / Aumentar Budget)

4. **Verificar Frequency** — sinalizar ad sets com frequency > 3,5 para audiência fria como possível causa de queda de CTR.

5. **Sintetizar 4–6 insights** seguindo a estrutura: O que aconteceu → Por que importa → "Isso significa que..." + Confiança (Alta/Média/Baixa).

6. **Sinalizar anomalias** > 25% de variação vs período anterior como críticas.

## Output Format

```markdown
# Análise de Performance — [Período]

## Métricas Principais

| Métrica | Valor Atual | Período Ant. | Variação | Benchmark | Status |
|---------|------------|-------------|---------|-----------|--------|
...

## Análise de Funil

[Mapa do funil com taxas de conversão em cada etapa]
[Identificação do ponto de ruptura]

## Análise por Campanha

[Tabela comparativa de campanhas com métricas principais]

## Insights

1. **[Título do insight]**
   [Dados] → [Implicação de negócio — "Isso significa que..."]
   Confiança: [Alta/Média/Baixa] — [justificativa]

[Máximo 6 insights]

## Anomalias Detectadas

[Lista de métricas com variação > 25%, sinalizadas como críticas]
```

## Quality Criteria

- [ ] Todas as métricas do funil presentes com comparação
- [ ] Ponto de ruptura do funil identificado
- [ ] Classificação 🟢🟡🔴🔍 aplicada
- [ ] 4–6 insights com "Isso significa que..." e nível de confiança
- [ ] Anomalias > 25% sinalizadas
