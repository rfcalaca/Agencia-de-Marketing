---
task: "Execute Action"
order: 2
input: |
  - parsed_command: saída da task parse-command.md (action, account, campaign, params)
  - accounts_config: pipeline/data/accounts-config.md (credenciais)
output: |
  - execution_result: resultado da API (sucesso com resource_name ou erro com código)
  - impact_estimate: estimativa do impacto da ação executada
---

# Execute Action

Resolve IDs via GAQL e executa a ação na Google Ads API.

## Process

1. Carregar credenciais da conta especificada em `accounts-config.md`
2. Resolver `campaign_name` para `resource_name` via GAQL: `SELECT campaign.id, campaign.name, campaign_budget.id FROM campaign WHERE campaign.name = '{name}' AND campaign.status != 'REMOVED'`
3. Se múltiplas campanhas com mesmo nome: listar e retornar erro "ambíguo — especifique a conta"
4. Se ação é REMOVER: verificar flag `confirmed` — se não confirmado, interromper e retornar pedido de confirmação
5. Se orçamento novo é > 50% diferente do atual: calcular variação e incluir `impact_warning` na resposta antes de executar
6. Executar a ação via API Google Ads (mutate da service correta)
7. Verificar resposta da API: sucesso = `resource_name` retornado; erro = capturar código e mensagem

## Mapeamento Ação → Service Google Ads API

| Action | Service | Campo |
|--------|---------|-------|
| PAUSE_CAMPAIGN | CampaignService | campaign.status = PAUSED |
| ENABLE_CAMPAIGN | CampaignService | campaign.status = ENABLED |
| UPDATE_BUDGET | CampaignBudgetService | campaign_budget.amount_micros |
| ADD_KEYWORD | AdGroupCriterionService | create keyword criterion |
| PAUSE_KEYWORD | AdGroupCriterionService | criterion.status = PAUSED |
| REMOVE_KEYWORD | AdGroupCriterionService | criterion.status = REMOVED |
| ADD_NEGATIVE (campaign) | CampaignCriterionService | negative=true keyword |
| ADD_NEGATIVE (account) | CustomerNegativeCriterionService | negative keyword |
| UPDATE_CPC | AdGroupCriterionService | criterion.cpc_bid_micros |
| UPDATE_TARGET_CPA | CampaignService | target_cpa.target_cpa_micros |
| UPDATE_TARGET_ROAS | CampaignService | target_roas.target_roas |

## Output Format

```yaml
execution:
  status: ok | error | pending_confirmation | ambiguous
  action: "PAUSE_CAMPAIGN"
  account_name: "MultiChatApp"
  customer_id: "1234567890"
  resource_name: "customers/1234567890/campaigns/9876543210"
  campaign_name: "WhatsApp Pro"
  executed_at: "2026-04-30T14:32:15-03:00"
  api_response:
    resource_name: "customers/1234567890/campaigns/9876543210"
  impact_estimate: "~R$ 287/semana de gasto interrompido (média dos últimos 7 dias)"

error:
  code: null
  message: null
  suggestion: null
```

## Output Example

```yaml
execution:
  status: ok
  action: "PAUSE_CAMPAIGN"
  account_name: "MultiChatApp"
  customer_id: "1234567890"
  resource_name: "customers/1234567890/campaigns/9876543210"
  campaign_name: "WhatsApp Pro"
  executed_at: "2026-04-30T14:32:15-03:00"
  api_response:
    resource_name: "customers/1234567890/campaigns/9876543210"
  impact_estimate: "~R$ 287/semana de gasto interrompido (média últimos 7 dias)"
error:
  code: null
  message: null
  suggestion: null
```

Exemplo de erro (campanha não encontrada):
```yaml
execution:
  status: error
  action: "PAUSE_CAMPAIGN"
  account_name: "NovaSpark"
  campaign_name: "Black Friday"
  executed_at: "2026-04-30T14:32:15-03:00"
  api_response: null
error:
  code: "NOT_FOUND"
  message: "Campanha 'Black Friday' não encontrada em NovaSpark"
  suggestion: "Campanhas disponíveis: 'Outbound SaaS', 'Retargeting'. Verifique o nome e tente novamente."
```

## Quality Criteria

- [ ] resource_name resolvido via GAQL antes de qualquer mutate
- [ ] Valor monetário convertido para micros: `budget_micros = budget_brl * 1_000_000`
- [ ] `executed_at` timestamp presente
- [ ] `impact_estimate` calculado com dados do período anterior
- [ ] Erros da API com código + mensagem + sugestão de correção

## Veto Conditions

Rejeitar e refazer se ANY for verdadeiro:
1. Ação REMOVER executada sem flag `confirmed=true` — deve bloquear e pedir confirmação
2. Valor monetário enviado em BRL em vez de micros para a API — causa orçamento errado por fator de 1 milhão
