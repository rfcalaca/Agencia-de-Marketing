---
execution: subagent
agent: squads/google-ads-manager/agents/bruno-bi
inputFile: squads/google-ads-manager/output/raw-data-2026-04-30.json
outputFile: squads/google-ads-manager/output/report-2026-04-30.md
model_tier: powerful
---

# Step 03: Analyze Performance & Build Report

## Context Loading

Load these files before executing:
- `squads/google-ads-manager/output/raw-data-YYYY-MM-DD.json` — dados brutos coletados pelo André Auditor
- `squads/google-ads-manager/pipeline/data/google-ads-benchmarks.md` — benchmarks 2026 por tipo de campanha
- `squads/google-ads-manager/pipeline/data/kpis-framework.md` — framework de análise e formato do relatório

## Instructions

### Process

1. Executar task `analyze-performance.md`: classificar cada campanha, identificar anomalias (> 25% variação = CRÍTICO) e oportunidades
2. Executar task `generate-insights.md`: sintetizar 4–6 insights com "Isso significa..." e 3–5 recomendações P1/P2/P3 com comandos prontos
3. Executar task `build-report.md`: compilar relatório Markdown completo E JSON para dashboard, salvar ambos

## Output Format

O relatório Markdown deve seguir exatamente esta estrutura:

```markdown
# Google Ads Report — [Contas] — [Data]

## Executive Summary
- **Gasto**: ...
- **Resultado**: ...
- **Ação urgente**: ...

## Status das Campanhas
| Status | Campanha | Conta | Gasto | Conv. | CPA | ROAS | CTR | vs Semana |
|...

## Insights
### 1. [Título]
[O que aconteceu]. **Isso significa:** [implicação]. **Sugere:** [ação].

## Recomendações Priorizadas
### P1 — [Ação]
- Ação: | Impacto: | Confiança: | Esforço: | Evidência: | Comando: `...`

## Keywords em Destaque
[Top performers + QS baixo + sugestões de negativas]

## Metodologia
[Período, contas, benchmarks, timestamp]
```

## Output Example

```markdown
# Google Ads Report — MultiChatApp, NovaSpark — 30/04/2026

## Executive Summary

- **Gasto**: R$ 1.247 de R$ 1.500 budget (83%) | +18% vs semana anterior
- **Resultado**: 34 conversões, ROAS 3.2x, CPA R$ 36,70 | Conversões -12% vs semana anterior
- **Ação urgente**: Pausar campanha "WhatsApp Pro" — CPA 3x acima do limite (R$ 71,88 vs R$ 25)

## Status das Campanhas

| Status | Campanha | Conta | Gasto | Conv. | CPA | ROAS | CTR | vs Semana |
|--------|----------|-------|-------|-------|-----|------|-----|-----------|
| 🔴 | WhatsApp Pro | MultiChatApp | R$ 287 | 4 | R$ 71,88 | 1.2x | 3.0% | CPA +311% |
| 🟢 | Prospecção B2B | MultiChatApp | R$ 540 | 22 | R$ 24,55 | 6.8x | 5.8% | ROAS +12% |
| 🟡 | Retenção Clientes | MultiChatApp | R$ 187 | 5 | R$ 37,40 | 3.1x | 1.9% | CTR -28% |
| 🟢 | Outbound SaaS | NovaSpark | R$ 233 | 3 | R$ 77,67 | 2.1x | 4.2% | Estável |

## Insights

### 1. Campanha WhatsApp Pro perdeu eficiência em 3x na última semana

CPA subiu de R$ 17,50 para R$ 71,88 (+311%) enquanto cliques permaneceram estáveis (380 vs 390). **Isso significa** que o volume de tráfego não caiu, mas a taxa de conversão despencou — indica problema na landing page ou mudança de intenção dos termos buscados. **Sugere:** pausar para auditoria de landing page e Search Terms Report. | Confiança: Alto

### 2. Oportunidade de escala em Prospecção B2B

ROAS de 6.8x com Impression Share de apenas 42% — a campanha está deixando 58% do potencial de alcance na mesa por limitação de orçamento. **Isso significa** que há mais demanda disponível do que o budget atual cobre, e cada R$ 1 adicional nessa campanha retorna R$ 6,80. **Sugere:** aumentar budget de R$ 90 para R$ 150/dia. | Confiança: Alto

[mais 2–4 insights...]

## Recomendações Priorizadas

### P1 — Pausar campanha WhatsApp Pro
- **Ação**: Pausar imediatamente para revisão
- **Impacto estimado**: R$ 287/semana de gasto ineficiente interrompido
- **Confiança**: Alto | **Esforço**: Baixo
- **Evidência**: CPA R$ 71,88 vs target R$ 25 — 3x acima do limite há 7 dias consecutivos
- **Comando**: `PAUSAR CAMPANHA "WhatsApp Pro" CONTA MultiChatApp`

### P1 — Aumentar budget de Prospecção B2B
- **Ação**: Aumentar orçamento diário de R$ 90 para R$ 150
- **Impacto estimado**: +~R$ 400/semana de receita adicional (base: ROAS 6.8x × R$ 60 adicional/dia)
- **Confiança**: Alto | **Esforço**: Baixo
- **Evidência**: ROAS 6.8x com IS 42% — escalável com margem
- **Comando**: `ORÇAMENTO 150 CAMPANHA "Prospecção B2B" CONTA MultiChatApp`

## Keywords em Destaque

### Top Performers
| Keyword | QS | Conv. | CPA | Match |
|---------|-----|-------|-----|-------|
| "software whatsapp empresas" [exact] | 7 | 2 | R$ 22,80 | EXACT |
| "crm para vendas" [exact] | 9 | 5 | R$ 18,40 | EXACT |

### Termos para Negativar (zero conversões + custo > R$ 10)
| Termo | Custo | Ação |
|-------|-------|------|
| "whatsapp gratis para empresas" | R$ 13,68 | `NEGATIVA "grátis" CAMPANHA "WhatsApp Pro" CONTA MultiChatApp` |

## Metodologia
- **Período atual**: 23/04/2026 a 30/04/2026 (7 dias)
- **Período comparativo**: 16/04/2026 a 22/04/2026 (7 dias)
- **Contas analisadas**: MultiChatApp, NovaSpark
- **Benchmarks**: Google Ads Industry Benchmarks 2026 (uproas.io, metricnexus.ai)
- **Extraído em**: 2026-04-30T14:05:00-03:00
```

## Veto Conditions

Reject and redo if ANY are true:
1. Executive Summary com mais ou menos de 3 bullets — deve ser exatamente 3
2. Alguma campanha ENABLED sem status_icon na tabela — classificação obrigatória

## Quality Criteria

- [ ] Executive Summary com exatamente 3 bullets
- [ ] Tabela de campanhas com status colorido (🟢🟡🔴⚫)
- [ ] 4–6 insights com "Isso significa..." presente em cada um
- [ ] 3–5 recomendações priorizadas (P1/P2/P3) com comandos prontos
- [ ] JSON report gerado em `output/report-YYYY-MM-DD.json`
- [ ] Seção Metodologia presente
