---
task: "Coletar Métricas de Campanhas"
order: 2
input: |
  - ad_account_id: ID da conta autenticada
  - access_token: Token validado
  - date_range: {start: "YYYY-MM-DD", end: "YYYY-MM-DD"}
  - campaign_filter: "all_active" | "conversions_only" | lista de IDs
output: |
  - account_summary: métricas agregadas da conta no período
  - campaigns: lista de campanhas com métricas individuais
  - adsets: lista de ad sets com métricas individuais
---

# Coletar Métricas de Campanhas

Extrai métricas de performance da conta, campanhas e ad sets via Meta Ads Insights API.

## Process

1. **Coletar nível de conta**: `GET /act_{id}/insights` com fields completos e date_range. Extrair: spend, impressions, reach, frequency, cpm, cpc, ctr, clicks, unique_clicks, actions (filtrar purchase e initiate_checkout), action_values (purchase), website_purchase_roas.

2. **Coletar nível de campanha**: `GET /act_{id}/campaigns?fields=id,name,objective,status` + insights para cada campanha com mesmos campos. Aplicar filtro de status=ACTIVE ou por IDs específicos se configurado.

3. **Coletar nível de ad set**: Para cada campanha, `GET /{campaign_id}/adsets?fields=id,name,status,targeting` + insights com mesmos campos. Incluir frequency por ad set para detecção de fadiga de audiência.

4. **Calcular métricas derivadas** para cada nível:
   - IC Rate = initiate_checkouts / clicks × 100
   - Purchase Rate = purchases / initiate_checkouts × 100 (se IC > 0)
   - Cost per IC = spend / initiate_checkouts

5. **Documentar data_gaps**: campos que retornaram 0 ou null sem configuração de pixel (ex: nenhuma conversão configurada → registrar em data_gaps).

## Output Format

```yaml
account_summary:
  spend: 4200.00
  impressions: 182400
  reach: 95000
  frequency: 1.92
  cpm: 23.02
  ctr: 2.1
  cpc: 1.10
  clicks: 3822
  unique_clicks: 3650
  initiate_checkouts: 421
  purchases: 63
  purchase_value: 15960.00
  roas: 3.8
  ic_rate: 11.0
  purchase_rate: 14.96
  cost_per_ic: 9.98
  cost_per_purchase: 66.67

campaigns:
  - id: "120200000000001"
    name: "Conversão - Produto A - Topo"
    objective: "OUTCOME_SALES"
    status: "ACTIVE"
    metrics:
      spend: 1800.00
      impressions: 78000
      ctr: 2.3
      roas: 4.2
      purchases: 28
```

## Quality Criteria

- [ ] Dados coletados nos 3 níveis: conta, campanha, ad set
- [ ] IC Rate e Purchase Rate calculados e presentes
- [ ] Frequency incluída por ad set
- [ ] data_gaps documentado mesmo que vazio

## Veto Conditions

Reject and redo if ANY are true:
1. account_summary.spend = 0 sem explicação — verificar date_range e status das campanhas
2. Nenhuma campanha retornada — verificar filtros e status de conta
