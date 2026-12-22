---
task: "Build Report"
order: 3
input: |
  - performance_analysis: saída de analyze-performance.md
  - insights_recommendations: saída de generate-insights.md
  - raw_data: squads/google-ads-manager/output/raw-data-YYYY-MM-DD.json
output: |
  - report_md: relatório Markdown completo para dashboard
  - report_json: JSON estruturado para integração dashboard Opensquad
---

# Build Report

Compila toda a análise em dois artefatos finais: relatório Markdown completo e JSON para a dashboard.

## Process

1. Montar Executive Summary com exatamente 3 bullets: spend total vs budget, resultado principal (ROAS/conversões vs semana anterior), ação mais urgente
2. Construir tabela de campanhas com colunas: Status | Campanha | Conta | Gasto | Conv. | CPA | ROAS | CTR | vs Anterior
3. Expandir detalhes para cada campanha CRÍTICA ou ATENÇÃO (análise por campanha)
4. Incluir seção de Keywords em Destaque: top 3 por conversão + top 3 com QS baixo + sugestões de negativas
5. Copiar insights (4–6) e recomendações priorizadas (3–5) com comandos prontos
6. Adicionar seção de Metodologia
7. Gerar versão JSON paralela com a mesma estrutura para a dashboard Opensquad

## Output Format — Markdown

```markdown
# Google Ads Report — [CONTAS] — [DATA]

## Executive Summary

- **Gasto**: R$ X.XXX de R$ X.XXX budget (X%) | X% vs semana anterior
- **Resultado**: XX conversões, ROAS X.Xx, CPA R$ XX,XX | X% vs semana anterior
- **Ação urgente**: [ação P1 mais crítica]

## Status das Campanhas

| Status | Campanha | Conta | Gasto | Conv. | CPA | ROAS | CTR | vs Semana |
|--------|----------|-------|-------|-------|-----|------|-----|-----------|
| 🔴 | WhatsApp Pro | MultiChatApp | R$ 287 | 4 | R$ 71,88 | 1.2x | 3.0% | CPA +311% |
| 🟢 | Prospecção B2B | MultiChatApp | R$ 540 | 22 | R$ 24,55 | 6.8x | 5.8% | ROAS +12% |
| 🟡 | Retenção Clientes | MultiChatApp | R$ 187 | 5 | R$ 37,40 | 3.1x | 1.9% | CTR -28% |

## Insights

### 1. [Título do insight]
[O que aconteceu]

**Isso significa:** [implicação de negócio]

**Sugere:** [direção de ação] | Confiança: Alto | Dados: X semanas

[...mais 3–5 insights...]

## Recomendações Priorizadas

### P1 — [Ação urgente]
- **Ação**: [descrição]
- **Impacto estimado**: [impacto]
- **Confiança**: Alto | **Esforço**: Baixo
- **Evidência**: [métrica que justifica]
- **Comando**: `PAUSAR CAMPANHA "X" CONTA Y`

[...P2, P3...]

## Keywords em Destaque

### Top Performers
| Keyword | QS | Conv. | CPA | Match |
|---------|-----|-------|-----|-------|

### Baixo Quality Score (ação necessária)
| Keyword | QS | Gasto | Recomendação |
|---------|-----|-------|--------------|

### Termos para Negativar
| Termo | Custo | Conv. | Ação |
|-------|-------|-------|------|

## Metodologia
- **Período**: [start] a [end] (comparado com [prev_start] a [prev_end])
- **Contas analisadas**: [lista]
- **Benchmarks**: Google Ads Industry Benchmarks 2026
- **Extraído em**: [timestamp]
```

## Output Format — JSON (Dashboard)

```json
{
  "squad": "google-ads-manager",
  "report_date": "2026-04-30",
  "period": { "start": "2026-04-23", "end": "2026-04-30" },
  "summary": {
    "total_spend_brl": 1247.50,
    "total_budget_brl": 1500.00,
    "budget_pct": 0.832,
    "total_conversions": 34,
    "overall_roas": 3.2,
    "overall_cpa_brl": 36.69,
    "vs_previous": { "conversions_change_pct": -0.12, "roas_change_pct": -0.08 }
  },
  "alerts": [
    { "level": "CRITICAL", "campaign": "WhatsApp Pro", "account": "MultiChatApp", "message": "CPA +311% vs semana anterior" }
  ],
  "campaigns": [...],
  "recommendations": [...],
  "ready_commands": [...]
}
```

## Quality Criteria

- [ ] Executive Summary tem exatamente 3 bullets
- [ ] Tabela de campanhas com todas as colunas e status colorido
- [ ] 4–6 insights com "Isso significa..." presente
- [ ] 3–5 recomendações priorizadas com comandos prontos
- [ ] Seção Keywords em Destaque com top performers + QS baixo + negativas
- [ ] Seção Metodologia presente
- [ ] JSON gerado com mesma estrutura do Markdown
- [ ] Arquivos salvos com data no nome: `report-YYYY-MM-DD.md` e `report-YYYY-MM-DD.json`

## Veto Conditions

Rejeitar e refazer se ANY for verdadeiro:
1. Executive Summary com mais ou menos de 3 bullets — deve ser exatamente 3
2. JSON não gerado em paralelo ao Markdown — ambos são obrigatórios
