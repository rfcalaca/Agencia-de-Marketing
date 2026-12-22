---
task: "Fetch Keywords"
order: 3
input: |
  - campaigns_data: saída da task fetch-campaigns.md
  - filter: apenas campanhas ENABLED do tipo SEARCH
output: |
  - keywords_data: quality score, métricas e Search Terms por campanha
  - search_terms_report: top 20 termos por custo por campanha
---

# Fetch Keywords

Extrai Quality Score, métricas de performance e Search Terms Report para todas as keywords de campanhas Search ativas.

## Process

1. Filtrar da task anterior apenas campanhas com `status: ENABLED` e `type: SEARCH`
2. Para cada conta e campanha filtrada, executar query GAQL de keywords com Quality Score
3. Executar query de Search Terms (top 20 por custo por campanha) para identificar termos indesejados
4. Calcular estatísticas agregadas por campanha: QS médio, % keywords com QS < 5, % keywords sem impressões
5. Consolidar tudo em JSON estruturado e salvar output final

## GAQL Query — Keywords
```
SELECT
  ad_group_criterion.keyword.text,
  ad_group_criterion.keyword.match_type,
  ad_group_criterion.status,
  ad_group_criterion.quality_info.quality_score,
  ad_group_criterion.quality_info.creative_quality_score,
  ad_group_criterion.quality_info.post_click_quality_score,
  ad_group_criterion.quality_info.search_predicted_ctr,
  ad_group.name,
  campaign.name,
  metrics.impressions,
  metrics.clicks,
  metrics.cost_micros,
  metrics.conversions,
  metrics.ctr
FROM keyword_view
WHERE campaign.status = 'ENABLED'
  AND ad_group.status = 'ENABLED'
  AND ad_group_criterion.status = 'ENABLED'
  AND segments.date DURING LAST_7_DAYS
ORDER BY metrics.cost_micros DESC
LIMIT 200
```

## GAQL Query — Search Terms
```
SELECT
  search_term_view.search_term,
  search_term_view.status,
  campaign.name,
  ad_group.name,
  metrics.impressions,
  metrics.clicks,
  metrics.cost_micros,
  metrics.conversions,
  metrics.ctr
FROM search_term_view
WHERE campaign.status = 'ENABLED'
  AND segments.date DURING LAST_7_DAYS
ORDER BY metrics.cost_micros DESC
LIMIT 20
```

## Output Format

```yaml
keywords:
  accounts:
    - name: "MultiChatApp"
      customer_id: "1234567890"
      campaigns:
        - campaign_name: "WhatsApp Pro"
          avg_quality_score: 5.2
          pct_qs_below_5: 0.35
          keywords:
            - text: "software whatsapp"
              match_type: "EXACT"
              quality_score: 8
              impressions: 1200
              clicks: 90
              cost_brl: 68.40
              conversions: 2
              ctr: 0.075
          search_terms_top20:
            - term: "whatsapp para empresas"
              impressions: 450
              clicks: 34
              cost_brl: 25.84
              conversions: 1
              status: "ADDED"
            - term: "whatsapp gratuito"
              impressions: 280
              clicks: 18
              cost_brl: 13.68
              conversions: 0
              status: "NONE"
              recommendation: "ADICIONAR COMO NEGATIVA"

extracted_at: "2026-04-30T14:10:00-03:00"
```

## Output Example

```yaml
keywords:
  accounts:
    - name: "MultiChatApp"
      customer_id: "1234567890"
      campaigns:
        - campaign_name: "WhatsApp Pro"
          avg_quality_score: 6.4
          pct_qs_below_5: 0.22
          keywords:
            - text: "software whatsapp empresas"
              match_type: "EXACT"
              quality_score: 8
              impressions: 800
              clicks: 60
              cost_brl: 45.60
              conversions: 2
              ctr: 0.075
            - text: "aplicativo whatsapp"
              match_type: "PHRASE"
              quality_score: 4
              impressions: 1200
              clicks: 28
              cost_brl: 21.28
              conversions: 0
              ctr: 0.023
          search_terms_top20:
            - term: "whatsapp gratis para empresas"
              impressions: 280
              clicks: 18
              cost_brl: 13.68
              conversions: 0
              status: "NONE"
              recommendation: "ADICIONAR COMO NEGATIVA"
extracted_at: "2026-04-30T14:10:00-03:00"
```

## Quality Criteria

- [ ] Quality Score extraído para todas as keywords de campanhas ENABLED
- [ ] Search Terms Report (top 20 por custo) gerado por campanha
- [ ] `avg_quality_score` e `pct_qs_below_5` calculados por campanha
- [ ] Termos com zero conversões e custo > R$ 10 marcados com `recommendation: "ADICIONAR COMO NEGATIVA"`
- [ ] JSON final consolidado salvo em `squads/google-ads-manager/output/raw-data-YYYY-MM-DD.json`

## Veto Conditions

Rejeitar e refazer se ANY for verdadeiro:
1. JSON final não inclui dados de pelo menos uma campanha ENABLED — coleta incompleta
2. Search Terms Report ausente para campanhas com gasto > R$ 50 no período — dado crítico para análise
