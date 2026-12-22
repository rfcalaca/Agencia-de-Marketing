---
execution: subagent
agent: squads/google-ads-manager/agents/andre-auditor
inputFile: squads/google-ads-manager/pipeline/data/accounts-config.md
outputFile: squads/google-ads-manager/output/raw-data-2026-04-30.json
model_tier: powerful
---

# Step 01: Fetch Google Ads Data

## Context Loading

Load these files before executing:
- `squads/google-ads-manager/pipeline/data/accounts-config.md` — lista de contas com customer_id e credenciais OAuth
- `squads/google-ads-manager/pipeline/data/research-brief.md` — queries GAQL e padrões de API

## Instructions

### Process

1. Executar task `fetch-accounts.md`: autenticar em todas as contas configuradas e validar acesso
2. Executar task `fetch-campaigns.md`: extrair métricas de campanhas do período atual (LAST_7_DAYS) e anterior para comparativo
3. Executar task `fetch-keywords.md`: extrair Quality Score e Search Terms Report para campanhas ENABLED
4. Consolidar todos os dados em JSON final com timestamp
5. Salvar em `squads/google-ads-manager/output/raw-data-YYYY-MM-DD.json` (substituir YYYY-MM-DD pela data atual)

## Output Format

```json
{
  "extracted_at": "2026-04-30T14:00:00-03:00",
  "period_current": { "start": "2026-04-23", "end": "2026-04-30" },
  "period_previous": { "start": "2026-04-16", "end": "2026-04-22" },
  "accounts": [
    {
      "name": "string",
      "customer_id": "string",
      "status": "ok | error",
      "campaigns": [
        {
          "id": "string",
          "name": "string",
          "status": "ENABLED | PAUSED | REMOVED",
          "type": "SEARCH | DISPLAY | SHOPPING | PERFORMANCE_MAX",
          "budget_brl": 0.0,
          "impressions": 0,
          "clicks": 0,
          "cost_brl": 0.0,
          "conversions": 0.0,
          "ctr": 0.0,
          "cpa_brl": 0.0,
          "roas": 0.0
        }
      ],
      "keywords": [],
      "search_terms": []
    }
  ],
  "errors": []
}
```

## Output Example

```json
{
  "extracted_at": "2026-04-30T14:05:00-03:00",
  "period_current": { "start": "2026-04-23", "end": "2026-04-30" },
  "period_previous": { "start": "2026-04-16", "end": "2026-04-22" },
  "accounts": [
    {
      "name": "MultiChatApp",
      "customer_id": "1234567890",
      "status": "ok",
      "campaigns": [
        {
          "id": "9876543210",
          "name": "WhatsApp Pro",
          "status": "ENABLED",
          "type": "SEARCH",
          "budget_brl": 200.0,
          "impressions": 12500,
          "clicks": 380,
          "cost_brl": 287.50,
          "conversions": 4,
          "ctr": 0.0304,
          "cpa_brl": 71.88,
          "roas": 1.2,
          "prev_cost_brl": 210.0,
          "prev_conversions": 12,
          "prev_cpa_brl": 17.50,
          "prev_roas": 4.8
        }
      ],
      "keywords": [
        {
          "campaign_name": "WhatsApp Pro",
          "ad_group_name": "Principal",
          "text": "software whatsapp empresas",
          "match_type": "EXACT",
          "quality_score": 7,
          "impressions": 800,
          "clicks": 60,
          "cost_brl": 45.60,
          "conversions": 2
        }
      ],
      "search_terms": [
        {
          "campaign_name": "WhatsApp Pro",
          "term": "whatsapp gratis para empresas",
          "impressions": 280,
          "clicks": 18,
          "cost_brl": 13.68,
          "conversions": 0,
          "recommendation": "ADICIONAR COMO NEGATIVA"
        }
      ]
    }
  ],
  "errors": []
}
```

## Veto Conditions

Reject and redo if ANY are true:
1. JSON salvo com campos obrigatórios ausentes (`cost_brl`, `conversions` em campanha ENABLED) — dados incompletos
2. Nenhuma conta retornou `status: ok` — pipeline não pode continuar sem dados

## Quality Criteria

- [ ] Todas as contas de accounts-config.md testadas
- [ ] Período atual e anterior extraídos para todas as campanhas
- [ ] Keywords com Quality Score para campanhas ENABLED
- [ ] Search Terms Report incluído
- [ ] `extracted_at` timestamp presente
- [ ] `errors[]` presente (mesmo que vazio)
