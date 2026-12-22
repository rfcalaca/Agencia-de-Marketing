---
task: "Fetch Campaigns"
order: 2
input: |
  - accounts_status: saída da task fetch-accounts.md (contas acessíveis)
  - period: padrão LAST_7_DAYS + LAST_14_DAYS (para comparativo)
output: |
  - campaigns_data: métricas completas de todas as campanhas de todas as contas acessíveis
  - period_current: dados do período atual (últimos 7 dias)
  - period_previous: dados do período anterior (7 dias anteriores aos últimos 7)
---

# Fetch Campaigns

Extrai métricas completas de todas as campanhas de todas as contas acessíveis, incluindo período atual e anterior para comparativos.

## Process

1. Para cada conta com `status: ok` da task anterior, executar query GAQL de campanhas para período atual (LAST_7_DAYS)
2. Executar query GAQL idêntica para período anterior (LAST_14_DAYS com segmentação para isolar os 7 dias anteriores)
3. Para cada campanha, extrair: id, name, status, type, budget_micros, impressions, clicks, cost_micros, conversions, ctr, average_cpc, cost_per_conversion, conversions_value, impression_share, search_lost_is_budget, search_lost_is_rank
4. Converter valores em micros para BRL: `valor_brl = micros / 1_000_000`
5. Calcular variação período atual vs anterior para cada métrica principal

## GAQL Query (Período Atual)
```
SELECT
  campaign.id,
  campaign.name,
  campaign.status,
  campaign.advertising_channel_type,
  campaign_budget.amount_micros,
  metrics.impressions,
  metrics.clicks,
  metrics.cost_micros,
  metrics.conversions,
  metrics.ctr,
  metrics.average_cpc,
  metrics.cost_per_conversion,
  metrics.conversions_value,
  metrics.search_impression_share,
  metrics.search_budget_lost_impression_share,
  metrics.search_rank_lost_impression_share
FROM campaign
WHERE segments.date DURING LAST_7_DAYS
ORDER BY metrics.cost_micros DESC
```

## Output Format

```yaml
accounts:
  - name: "MultiChatApp"
    customer_id: "1234567890"
    period_current:
      start: "2026-04-23"
      end: "2026-04-30"
      campaigns:
        - id: "9876543210"
          name: "WhatsApp Pro"
          status: "ENABLED"
          type: "SEARCH"
          budget_brl: 200.00
          impressions: 12500
          clicks: 380
          cost_brl: 287.50
          conversions: 4
          ctr: 0.0304
          cpc_brl: 0.76
          cpa_brl: 71.88
          roas: 1.2
          impression_share: 0.42
    period_previous:
      start: "2026-04-16"
      end: "2026-04-22"
      campaigns:
        - id: "9876543210"
          name: "WhatsApp Pro"
          cost_brl: 210.00
          conversions: 12
          cpa_brl: 17.50
          roas: 4.8
    variations:
      - campaign_id: "9876543210"
        conversions_change_pct: -0.667
        cpa_change_pct: 3.107
        cost_change_pct: 0.369
        alert_level: "CRITICAL"

errors: []
extracted_at: "2026-04-30T14:05:00-03:00"
```

## Output Example

```yaml
accounts:
  - name: "MultiChatApp"
    customer_id: "1234567890"
    period_current:
      start: "2026-04-23"
      end: "2026-04-30"
      campaigns:
        - id: "9876543210"
          name: "WhatsApp Pro"
          status: "ENABLED"
          type: "SEARCH"
          budget_brl: 200.00
          impressions: 12500
          clicks: 380
          cost_brl: 287.50
          conversions: 4
          ctr: 0.0304
          cpa_brl: 71.88
          roas: 1.2
    period_previous:
      start: "2026-04-16"
      end: "2026-04-22"
      campaigns:
        - id: "9876543210"
          name: "WhatsApp Pro"
          cost_brl: 210.00
          conversions: 12
          cpa_brl: 17.50
          roas: 4.8
    variations:
      - campaign_id: "9876543210"
        conversions_change_pct: -0.667
        cpa_change_pct: 3.107
        alert_level: "CRITICAL"
errors: []
extracted_at: "2026-04-30T14:05:00-03:00"
```

## Quality Criteria

- [ ] Todos os campos GAQL extraídos (nenhum campo obrigatório ausente)
- [ ] Valores em micros convertidos para BRL com 2 casas decimais
- [ ] Período atual E anterior extraídos
- [ ] Variações calculadas para: conversions, cost, cpa, ctr
- [ ] `alert_level` calculado: CRITICAL se variação > 25%, WARNING se 10–25%
- [ ] `extracted_at` timestamp presente

## Veto Conditions

Rejeitar e refazer se ANY for verdadeiro:
1. Alguma conta acessível retornou zero campanhas sem erro documentado — suspeito de query incorreta
2. Campos `cost_micros` ou `conversions` ausentes em campanha ativa (ENABLED) — dado incompleto
