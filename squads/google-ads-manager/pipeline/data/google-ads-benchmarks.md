# Google Ads Benchmarks 2026

## Métricas de Referência por Tipo de Campanha

### Search Ads
| Métrica | Fraco | Médio | Bom | Excelente |
|--------|-------|-------|-----|-----------|
| CTR | < 1.5% | 1.5–3% | 3–6% | > 6% |
| Taxa de Conversão | < 2% | 2–4% | 4–6% | > 6% |
| CPA | > 150% do LTV | 60–80% do LTV | 30–50% do LTV | < 30% do LTV |
| Quality Score | 1–4 | 5–6 | 7–8 | 9–10 |
| ROAS (e-commerce) | < 200% | 200–300% | 300–600% | > 600% |

### Display Ads
| Métrica | Fraco | Médio | Bom | Excelente |
|--------|-------|-------|-----|-----------|
| CTR | < 0.2% | 0.2–0.5% | 0.5–1% | > 1% |
| Taxa de Conversão | < 0.5% | 0.5–1% | 1–1.5% | > 1.5% |

### Shopping Ads
| Métrica | Fraco | Médio | Bom | Excelente |
|--------|-------|-------|-----|-----------|
| CTR | < 0.5% | 0.5–0.85% | 0.85–1.2% | > 1.2% |
| Taxa de Conversão | < 1% | 1–1.8% | 1.8–2.5% | > 2.5% |

## Thresholds de Anomalia (Alertas Automáticos)

- **Crítico**: qualquer métrica cai > 25% vs período anterior
- **Alerta**: qualquer métrica cai 10–25% vs período anterior
- **Investigar**: qualquer métrica sobe > 50% vs período anterior (pode ser erro ou evento viral)

## Indicadores de Eficiência

### Quality Score — Impacto no CPC
- QS 10: CPC reduzido em 50% vs baseline
- QS 7–9: CPC reduzido em 16–28%
- QS 5–6: CPC no baseline
- QS 1–4: CPC aumentado em 25–400%

### Impression Share
- IS < 40%: budget ou lances muito baixos — oportunidade perdida
- IS 40–70%: competitivo, monitorar
- IS > 70%: saudável — otimizar qualidade em vez de aumentar orçamento

## Smart Bidding — Recomendações 2026

- Target CPA e Target ROAS superam manual bidding em 20–35% para contas com 30+ conversões/mês
- 78% dos gastos em Google Ads usa Smart Bidding ou Performance Max em 2026
- Usar Maximize Conversions primeiro (fase de aprendizado), migrar para Target CPA/ROAS após 30+ conversões

## Estrutura de Campanha Recomendada 2026

- Começar com Exact/Phrase Match
- Adicionar Broad Match apenas quando: 30+ conversões/mês + Target CPA/ROAS ativo
- Performance Max: complementar (não substituir) campanhas Search tradicionais de alto volume
- Negative keywords: revisar Search Terms Report semanalmente, adicionar negativas mensalmente

## KPIs Primários vs Secundários

### Primários (base de decisão)
1. ROAS / CPA (resultado final do negócio)
2. Taxa de Conversão (qualidade do tráfego + landing page)
3. CTR (relevância do anúncio)
4. Quality Score (eficiência dos lances)

### Secundários (diagnóstico)
1. Impression Share (presença no leilão)
2. Search Lost IS (Budget) — perdas por orçamento
3. Search Lost IS (Rank) — perdas por qualidade/lance
4. Absolute Top IS — posição no leilão

## Classificação de Status de Campanha para Relatório

| Status | Critério |
|--------|----------|
| 🟢 Saudável | ROAS acima do target, CPA abaixo do limite, CTR acima do benchmark |
| 🟡 Atenção | 1–2 métricas abaixo do benchmark ou queda de 10–25% |
| 🔴 Crítico | ROAS abaixo do mínimo, CPA acima do LTV, queda > 25% em qualquer KPI primário |
| ⚫ Pausada | Status: PAUSED na API |
| 🔵 Novo | < 30 dias, em fase de aprendizado |
