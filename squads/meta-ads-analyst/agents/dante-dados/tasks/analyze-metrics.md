---
task: "Analisar Métricas do Funil"
order: 1
input: |
  - raw_data: output/raw-data.json com account_summary, campaigns, adsets
  - roas_target: meta de ROAS definida pelo usuário (campaign-config.md)
output: |
  - funnel_map: mapa visual do funil com taxas em cada etapa
  - metrics_table: tabela de métricas com comparação e classificação de saúde
  - rupture_point: onde o funil quebra (etapa com maior queda relativa)
  - campaign_table: tabela comparativa de campanhas
---

# Analisar Métricas do Funil

Transforma os dados brutos em análise estruturada do funil de conversão com classificação de saúde por métrica.

## Process

1. **Construir tabela de métricas principais** usando account_summary. Para cada métrica (CPM, CTR, CPC, IC Rate, Purchase Rate, ROAS), comparar contra:
   - Benchmark de mercado (research-brief.md)
   - Meta de ROAS do usuário (quando aplicável)
   Classificar: 🟢 Saudável / 🟡 Atenção / 🔴 Crítico / 🔍 Investigar.

2. **Mapear o funil** visualmente:
   ```
   Impressões: X → CTR: X% → CPC: RX → IC Rate: X% → Purchase Rate: X% → ROAS: Xx
   ```
   Calcular a queda relativa em cada etapa. Identificar a etapa com maior queda = ponto de ruptura.

3. **Analisar campanhas individualmente**: criar tabela com top 3 por ROAS e bottom 3, identificando padrões (ex: campanhas de topo vs. fundo de funil).

4. **Verificar Frequency** por ad set: sinalizar qualquer ad set com frequency > 3,5 como "possível fadiga — pode estar impactando CTR".

5. **Sinalizar anomalias**: qualquer métrica com variação > 25% vs período anterior (se dados disponíveis) sinalizar como 🚨 ANOMALIA.

## Output Format

```markdown
## Métricas Principais

| Métrica         | Valor  | Benchmark | Status | Observação           |
|----------------|--------|-----------|--------|---------------------|
| CPM (R$)       | 23,02  | R$ 18–28  | 🟢     |                     |
| CTR            | 2,1%   | 1,5–2,5%  | 🟢     |                     |
| CPC (R$)       | 1,10   | R$ 0,80–1,50 | 🟢  |                     |
| IC Rate        | 11,0%  | 10–20%    | 🟡     | Queda vs período ant.|
| Purchase Rate  | 15,0%  | 10–20%    | 🟢     |                     |
| ROAS           | 3,8x   | meta 3,0x | 🟢     |                     |

## Mapa do Funil

Impressões: 182.400
→ Cliques: 3.822 (CTR: 2,1%) 🟢
→ Initiate Checkout: 421 (IC Rate: 11,0%) 🟡 ← PONTO DE RUPTURA
→ Compras: 63 (Taxa IC→Compra: 15,0%) 🟢
→ ROAS: 3,8x 🟢
```

## Quality Criteria

- [ ] Todas as 6 métricas do funil presentes com benchmark e status
- [ ] Ponto de ruptura identificado e nomeado explicitamente
- [ ] Frequency verificada por ad set
- [ ] Anomalias > 25% sinalizadas com 🚨

## Veto Conditions

Reject and redo if ANY are true:
1. Ponto de ruptura não identificado — toda análise de funil deve apontar onde a performance quebra
2. Alguma métrica sem status (🟢🟡🔴🔍) — todas devem ser classificadas
