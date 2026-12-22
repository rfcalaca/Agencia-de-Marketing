---
task: "Coletar Métricas de Criativos (Nível de Anúncio)"
order: 3
input: |
  - ad_account_id: ID da conta
  - access_token: Token validado
  - date_range: período de análise
  - adset_ids: lista de ad set IDs coletados na tarefa anterior
output: |
  - ads: lista de anúncios com métricas de performance e vídeo
  - video_ads_count: número de anúncios de vídeo encontrados
  - static_ads_count: número de anúncios estáticos encontrados
---

# Coletar Métricas de Criativos

Extrai métricas no nível de anúncio individual, incluindo métricas de vídeo para análise de hook e retenção.

## Process

1. **Listar anúncios**: Para cada ad set, `GET /{adset_id}/ads?fields=id,name,status,creative{id,title,body,video_id}` — coletar todos os ads com status ACTIVE e dados do criativo.

2. **Coletar insights por anúncio**: `GET /{ad_id}/insights` com fields: impressions, clicks, unique_clicks, ctr, cpc, spend, actions, action_values, website_purchase_roas, outbound_clicks. Aplicar date_range.

3. **Para ads com video_id (formato vídeo)**: adicionar campos extras: `video_p25_watched_actions, video_p50_watched_actions, video_p75_watched_actions, video_p100_watched_actions, video_avg_time_watched_actions`. Calcular:
   - Hook Rate = video_p25_watched / impressions × 100
   - Hold Rate = video_p50_watched / impressions × 100
   - ThruPlay Rate = video_p100_watched / impressions × 100

4. **Classificar formato** de cada anúncio: "video" (tem video_id) ou "static" (imagem/carrossel). Contar totais por formato.

5. **Filtrar anúncios com dados suficientes**: marcar ads com < 1.000 impressões OU < 7 dias rodando como `data_quality: "insufficient"` — serão excluídos da análise de criativos.

## Output Format

```yaml
ads:
  - id: "120200000001001"
    name: "AD_001 - Hook Problema - V1"
    format: "video"
    data_quality: "sufficient"
    impressions: 28000
    clicks: 784
    ctr: 2.8
    cpc: 0.89
    spend: 697.76
    purchases: 18
    purchase_value: 3240.00
    roas: 4.5
    outbound_clicks: 680
    hook_rate: 38.0
    hold_rate: 19.0
    thruplay_rate: 6.2
    avg_watch_time_seconds: 14.3

  - id: "120200000001002"
    name: "AD_002 - Hook Estatística"
    format: "video"
    data_quality: "sufficient"
    impressions: 31000
    clicks: 589
    ctr: 1.9
    cpc: 1.21
    spend: 712.69
    purchases: 14
    purchase_value: 2520.00
    roas: 3.1
    hook_rate: 44.0
    hold_rate: 22.0
    thruplay_rate: 4.8

video_ads_count: 3
static_ads_count: 1
insufficient_data_ads: 2
```

## Quality Criteria

- [ ] Métricas de vídeo presentes para todos os ads com video_id
- [ ] Hook Rate, Hold Rate e ThruPlay calculados para vídeos
- [ ] data_quality marcado para todos os ads
- [ ] Formato classificado (video/static) para todos os ads

## Veto Conditions

Reject and redo if ANY are true:
1. Ads de vídeo sem campos video_p25/p50/p100 — rerequesitar com breakdown correto
2. Hook Rate calculado como 0 para todos os vídeos (possível erro de coleta de video_p25)
