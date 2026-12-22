# Research Brief — Meta Ads Analysis Squad
## Domínio: Gestão de Tráfego Pago (Meta Ads)
Gerado em: 2026-04-06

---

## 1. Benchmarks de Performance Meta Ads 2026

### Métricas Globais (médias de mercado)
| Métrica | Global | Brasil (Tier 2-3) | EUA (Tier 1) |
|---------|--------|-------------------|--------------|
| CPM     | $6,59  | ~$2,50–$5,00      | $23,00       |
| CPC     | $1,00  | ~$0,30–$0,80      | $2,69        |
| CTR     | 1,5%–2,59% | 1,2%–2,0%  | 1,8%–2,8%   |
| CVR     | 1,6%   | 1,2%–2,0%         | 1,5%–2,5%   |
| ROAS    | 1,86   | variável          | 3,0–5,0 (saudável) |

### ROAS por Objetivo de Campanha
- **Campanha de teste**: alvo 1,5x–2x break-even ROAS
- **Campanha de escala**: alvo 2x–3x break-even ROAS
- **ROAS saudável geral**: 3x–5x
- **Fórmula break-even**: 1 ÷ Margem de Lucro

### Benchmarks por Objetivo (EUA como referência)
| Objetivo         | CPM médio   |
|-----------------|-------------|
| Alcance          | $10–$15     |
| Geração de Leads | $25–$40     |
| Vendas           | $20–$30     |

---

## 2. Framework de Análise de Campanhas

### Hierarquia de Métricas (maior para menor peso)
1. **ROAS** — retorno final sobre investimento (mais importante)
2. **Compras (Purchase)** — conversões finais
3. **Initiate Checkout** — intenção de compra (sinal de funil)
4. **CPC** — eficiência do clique
5. **CTR** — eficiência do criativo/audiência
6. **CPM** — custo de visibilidade

### Funil de Conversão Meta Ads E-commerce
```
Impressões → Cliques (CTR) → Initiate Checkout → Compra (CVR)
```
- **CTR abaixo de 1%**: problema de criativo ou audiência
- **Alto CTR + baixo Initiate Checkout**: problema de landing page
- **Alto Initiate Checkout + baixas Compras**: problema de checkout/preço/frete

### Sinais de Alerta (flags críticos)
- Qualquer métrica com variação > 25% período a período → análise imediata
- ROAS abaixo de 1x → pausa imediata da campanha
- CPM subindo > 30% sem aumento proporcional de conversões → fadiga de audiência
- CTR < 0,5% → criativo ineficaz, substituir

---

## 3. Análise de Criativos Publicitários

### Hierarquia de Testes de Criativos (2026)
Em 2026, 70–80% da performance de Meta Ads vem da qualidade do criativo (AppsFlyer, 2025).

**Ordem de teste (nunca testar variáveis simultâneas):**
1. **Conceito** (narrativa, problema/solução)
2. **Formato** (vídeo, carrossel, estático — 4:5 vídeo performa melhor)
3. **Hook** (primeiros 3 segundos do vídeo / primeira linha do texto)
4. **Body copy** (após validar hook)

### Tipos de Hook que Performam em 2026
- **Pattern interruption**: quebra visual ou sonora inesperada
- **Problem agitation**: dor específica do público ("Você ainda paga X por Y?")
- **Identity callout**: chamada direta ao ICP ("Se você vende online e...")
- **Contrarian POV**: desafia crença comum ("O CTR alto pode estar te prejudicando")
- **Statistic hook**: dado surpreendente ("87% dos anunciantes erram nesse ponto")

### Métricas de Avaliação de Hook (vídeo)
- **Hook Rate** = % que assistem além de 3 segundos (meta: > 30%)
- **Hold Rate** = % que assistem além de 15 segundos (meta: > 15%)
- **ThruPlay Rate** = % que assistem até o final (meta: > 5%)

### Métricas de Avaliação de Body Copy (texto)
- **CTR**: taxa de clique no link (meta: > 1,5%)
- **Outbound CTR**: cliques que saem do Meta (sinal de intenção real)
- **Quality Ranking**: classificação do Meta (Above Average / Average / Below Average)

### Scoring de Criativos — Critérios
| Critério        | Peso | Como Medir                          |
|----------------|------|--------------------------------------|
| Hook Strength  | 30%  | Hook Rate > 30% = forte              |
| Retention      | 20%  | Hold Rate > 15% = boa retenção       |
| Click Intent   | 25%  | CTR > 1,5% = forte intenção          |
| Conversion     | 25%  | CPC baixo + CVR alta = conversão boa |

---

## 4. Otimização e Escalonamento

### Estratégia 2-Campanha (separação de teste e escala)
- **Campanha A (Teste)**: orçamento fixo, múltiplos criativos novos, CBO ou manual
- **Campanha B (Escala)**: apenas criativos vencedores (ROAS ≥ meta), budget aumentado 20–30% a cada 3-4 dias

### Sinais para Escalar um Criativo
- ROAS ≥ 2x break-even por 7+ dias consecutivos
- Volume de compras ≥ 10/semana por ad set
- CTR estável (não declinando > 15% semana a semana)

### Sinais de Fadiga de Criativo
- CTR caindo > 20% sem mudança de audiência
- CPM subindo > 30% em 2 semanas
- Frequency > 3,5 para audiência fria

### Estratégia de Variações de Criativo
A melhor variação = Melhor Hook + Melhor Body, testados separadamente:
1. Identificar hook com maior Hook Rate
2. Identificar body com maior CTR
3. Criar variação combinando os dois
4. Testar 3–5 variações simultâneas

---

## 5. Meta Ads API — Campos Relevantes

### Endpoint Principal
`GET /act_{ad_account_id}/insights`

### Campos Essenciais para o Squad
```
impressions, reach, frequency,
spend, cpm, cpc, ctr,
clicks, unique_clicks, outbound_clicks,
actions (purchase, initiate_checkout, add_to_cart, view_content),
action_values (purchase, initiate_checkout),
roas (website_purchase_roas),
cost_per_action_type,
video_p25_watched_actions, video_p50_watched_actions,
video_p75_watched_actions, video_p100_watched_actions,
video_avg_time_watched_actions
```

### Breakdowns Úteis
- `breakdown: age, gender` — performance por demográfico
- `breakdown: publisher_platform` — Facebook vs. Instagram
- `breakdown: impression_device` — mobile vs. desktop
- `level: ad` — análise por anúncio/criativo individual

### Autenticação
- Token de acesso: User Access Token ou System User Token (preferível para produção)
- Permissões necessárias: `ads_read`, `read_insights`
- SDK oficial: `facebook-python-business-sdk` (PyPI)

---

## Fontes
- AdAmigo.ai Meta Ads Benchmarks 2026
- AppsFlyer Creative Performance Report 2025
- Meta for Developers — Insights API
- Billo.app Meta Ads Best Practices 2025
- Creative AdBundance Meta Ads 2026 Playbook
