# Research Brief — Google Ads Manager Squad

## Domínio 1: Google Ads API (Python)

### Fontes Consultadas
- Google Developers: google-ads/api/docs/client-libs/python
- GitHub: googleads/google-ads-python
- Medium: Google Ads API com Python (Rihab Rahali)
- digitalapplied.com: Google Ads API Automation Guide

### Frameworks e Metodologias Extraídas

**Autenticação (OAuth2)**
- Usa `google-ads.yaml` ou variáveis de ambiente com: developer_token, client_id, client_secret, refresh_token
- Refresh token gerado uma vez via InstalledAppFlow — persiste indefinidamente
- Múltiplas contas: um `GoogleAdsClient` por conta (via customer_id diferente)
- Não usa MCC — cada conta tem seu próprio login Google

**Leitura de Campanhas (GAQL — Google Ads Query Language)**
```
SELECT campaign.id, campaign.name, campaign.status, campaign_budget.amount_micros,
       metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions,
       metrics.ctr, metrics.average_cpc, metrics.cost_per_conversion,
       metrics.conversions_value, metrics.value_per_conversion
FROM campaign
WHERE segments.date DURING LAST_7_DAYS
ORDER BY metrics.cost_micros DESC
```

**Leitura de Keywords com Quality Score**
```
SELECT keyword_view.resource_name, ad_group_criterion.keyword.text,
       ad_group_criterion.keyword.match_type, ad_group_criterion.quality_info.quality_score,
       ad_group_criterion.status, metrics.impressions, metrics.clicks, metrics.cost_micros,
       metrics.conversions, metrics.ctr
FROM keyword_view
WHERE campaign.status = 'ENABLED'
  AND segments.date DURING LAST_7_DAYS
```

**Escrita — Alterar Status de Campanha**
```python
campaign_service = client.get_service("CampaignService")
campaign_operation = client.get_type("CampaignOperation")
campaign = campaign_operation.update
campaign.resource_name = f"customers/{customer_id}/campaigns/{campaign_id}"
campaign.status = client.enums.CampaignStatusEnum.PAUSED  # ou ENABLED
field_mask = protobuf_helpers.field_mask(None, campaign._pb)
campaign_operation.update_mask.CopyFrom(field_mask)
response = campaign_service.mutate_campaigns(customer_id=customer_id, operations=[campaign_operation])
```

**Escrita — Alterar Orçamento**
```python
budget_service = client.get_service("CampaignBudgetService")
budget_operation = client.get_type("CampaignBudgetOperation")
budget = budget_operation.update
budget.resource_name = f"customers/{customer_id}/campaignBudgets/{budget_id}"
budget.amount_micros = new_budget_brl * 1_000_000  # Converter de BRL para micros
```

**Escrita — Adicionar Keyword Negativa**
```python
campaign_criterion_service = client.get_service("CampaignCriterionService")
criterion_operation = client.get_type("CampaignCriterionOperation")
criterion = criterion_operation.create
criterion.campaign = f"customers/{customer_id}/campaigns/{campaign_id}"
criterion.negative = True
criterion.keyword.text = "termo negativo"
criterion.keyword.match_type = client.enums.KeywordMatchTypeEnum.BROAD
```

### Anti-Patterns da API
- Nunca usar IDs hardcoded — sempre resolver nome → ID via GAQL
- Valores monetários em micros (1 BRL = 1,000,000 micros) — converter sempre
- Tratar `RateExceededError` com backoff exponencial
- Não fazer mais de 1000 requisições/hora por conta

---

## Domínio 2: Gestão de Tráfego Pago — Benchmarks 2026

### Fontes Consultadas
- uproas.io, digitalapplied.com, metricnexus.ai, foundrycro.com
- improvado.io: Ultimate Guide to Google Ads Metrics

### Benchmarks Chave (ver google-ads-benchmarks.md para tabela completa)
- Search CTR médio: 3–6% é bom
- Taxa de Conversão Search: 4–6% é bom
- ROAS e-commerce: 300–600% é bom; > 600% é excelente
- CPA: deve ser 30–40% abaixo do LTV/lucro por venda
- Median CPA 2026: R$ ~120 (subiu 12% YoY)
- Smart Bidding supera manual em 20–35% para 30+ conversões/mês

### Princípios de Otimização
- Landing page + message match = maior alavanca de CVR (não só o anúncio)
- Quality Score afeta CPC em até 50% (QS 10 = metade do CPC)
- Broad Match: só depois de 30+ conversões/mês + Smart Bidding ativo
- Performance Max: complemento, não substituto

---

## Domínio 3: Reporting de Campanhas

### Fontes Consultadas
- improvado.io: Google Ads Dashboard Guide 2026
- dashthis.com: Perfect Google Ads Performance Report
- databloo.com: 5 Best Google Ads Report Examples 2026

### Estrutura de Relatório Recomendada
1. Executive Summary (3 bullets: spend, resultado, ação principal)
2. Tabela de campanhas (status colorido, KPIs side-by-side)
3. Análise por campanha crítica
4. Insights (4–6, sempre com implicação de negócio)
5. Sugestões priorizadas (3–5, com P1/P2/P3)
6. Comandos prontos para execução
7. Metodologia

### Dashboard JSON
Para integrar com a dashboard do Opensquad (localhost:3737), o relatório deve ter também uma versão JSON:
```json
{
  "squad": "google-ads-manager",
  "report_date": "2026-04-30",
  "period": "2026-04-23 to 2026-04-30",
  "accounts": [...],
  "summary": { "total_spend": 0, "total_conversions": 0, "roas": 0, "cpa": 0 },
  "campaigns": [...],
  "alerts": [...],
  "recommendations": [...]
}
```

---

## Domínio 4: Automação via Telegram

### Fontes Consultadas
- get-ryze.ai: OpenClaw Google Ads Skills
- n8n.io: Google Ads + Telegram integrations
- appypieautomate.ai: Google Ads Telegram Bot Integration

### Padrão de Comando via Telegram
- User envia comando em texto (ex: "PAUSAR CAMPANHA Black Friday")
- Agent interpreta, valida, executa via API, confirma via Telegram
- Para ações críticas (remoção), solicita confirmação antes de executar
- Skill `telegram-notify` disponível e instalada no projeto (chat_id: 684679090)

### Boas Práticas
- Toda ação executada deve ter confirmação em tempo real via Telegram
- Mensagens de erro devem incluir sintaxe correta para o usuário corrigir
- Ações irreversíveis exigem confirmação explícita ("CONFIRMAR")
- Logging de todas as ações com timestamp para auditoria
