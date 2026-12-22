---
execution: subagent
agent: squads/meta-ads-analyst/agents/marco-metrics
inputFile: squads/meta-ads-analyst/pipeline/data/campaign-config.md
outputFile: squads/meta-ads-analyst/output/raw-data.json
model_tier: fast
---

# Step 02: Coleta de Dados via Meta Ads API

## Context Loading

Load these files before executing:
- `squads/meta-ads-analyst/pipeline/data/campaign-config.md` — configuração com ad account ID, access token, período e escopo definidos no checkpoint
- `squads/meta-ads-analyst/pipeline/data/research-brief.md` — lista de campos obrigatórios a coletar (seção "Meta Ads API — Campos Relevantes")

## Instructions

### Process

1. **Autenticar na Meta Ads API** usando o access token do campaign-config.md. Verificar validade do token com uma chamada de teste antes de iniciar a coleta completa. Se inválido, reportar erro e interromper.

2. **Coletar métricas no nível de CONTA** para o período especificado:
   - Campos: spend, impressions, reach, frequency, cpm, cpc, ctr, clicks, unique_clicks
   - Adicionar: actions (purchase, initiate_checkout), action_values (purchase), website_purchase_roas

3. **Coletar métricas no nível de CAMPANHA** (todas as campanhas ou as especificadas):
   - Mesmos campos do nível de conta + campaign_name, campaign_id, objective, status

4. **Coletar métricas no nível de AD SET** (todos dentro das campanhas selecionadas):
   - Mesmos campos + adset_name, adset_id, targeting summary

5. **Coletar métricas no nível de ANÚNCIO** (granularidade máxima):
   - Mesmos campos + ad_name, ad_id, creative_id
   - Para anúncios de vídeo: adicionar video_p25_watched_actions, video_p50_watched_actions, video_p75_watched_actions, video_p100_watched_actions, video_avg_time_watched_actions
   - Calcular Hook Rate = video_p25_watched / impressions × 100
   - Calcular Hold Rate = video_p50_watched / impressions × 100

6. **Estruturar output** em formato JSON com seções separadas: account_summary, campaigns[], adsets[], ads[]. Incluir metadata: ad_account_id, date_range, attribution_window, collected_at (timestamp).

7. **Documentar lacunas**: Se algum campo não retornou dados (ex: sem conversões configuradas), registrar na seção `data_gaps` do JSON.

## Output Format

```json
{
  "metadata": {
    "ad_account_id": "act_XXXXXXXXXX",
    "date_range": {"start": "YYYY-MM-DD", "end": "YYYY-MM-DD"},
    "attribution_window": "7d_click,1d_view",
    "collected_at": "2026-04-06T12:00:00Z"
  },
  "account_summary": {
    "spend": 0,
    "impressions": 0,
    "cpm": 0,
    "ctr": 0,
    "cpc": 0,
    "purchases": 0,
    "purchase_value": 0,
    "roas": 0,
    "initiate_checkouts": 0
  },
  "campaigns": [],
  "adsets": [],
  "ads": [],
  "data_gaps": []
}
```

## Quality Criteria

- [ ] Dados coletados em todos os 4 níveis: account, campaign, adset, ad
- [ ] Janela de atribuição documentada no metadata
- [ ] Métricas de vídeo incluídas para ads de formato vídeo
- [ ] Timestamp de coleta presente
- [ ] data_gaps documentado (mesmo que vazio)
- [ ] JSON válido e sem campos nulos não documentados
