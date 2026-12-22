---
task: "Analyze Performance"
order: 1
input: |
  - raw_data: squads/google-ads-manager/output/raw-data-YYYY-MM-DD.json (André Auditor)
  - benchmarks: pipeline/data/google-ads-benchmarks.md
  - kpis_framework: pipeline/data/kpis-framework.md
output: |
  - performance_analysis: classificação de cada campanha com status, variações e alertas
  - anomalies: lista de alertas CRÍTICO e ATENÇÃO
  - opportunities: campanhas com ROAS > 600% ou IS < 30% (oportunidade de escalar)
---

# Analyze Performance

Aplica o framework de análise de campanhas aos dados brutos extraídos pelo André Auditor, classifica cada campanha, identifica anomalias e oportunidades.

## Process

1. Ler `raw-data-YYYY-MM-DD.json` e carregar todas as campanhas de todas as contas
2. Para cada campanha, comparar métricas com benchmarks 2026 (da `google-ads-benchmarks.md`):
   - CTR vs benchmark por tipo de campanha (Search: 3–6%, Display: 0.5–1%, Shopping: 0.85–1.2%)
   - CPA vs baseline do usuário (se configurado) ou benchmark de mercado
   - ROAS vs mínimo viável e benchmark de mercado
   - QS médio vs threshold (< 5 = problema, > 7 = bom)
3. Calcular variações do período atual vs anterior e classificar:
   - > 25% queda = CRÍTICO | 10–25% queda = ATENÇÃO | > 50% subida = INVESTIGAR
4. Atribuir status a cada campanha: 🟢 Saudável | 🟡 Atenção | 🔴 Crítico | ⚫ Pausada | 🔵 Novo (< 30 dias)
5. Compilar lista de anomalias (CRÍTICO primeiro, depois ATENÇÃO) e oportunidades

## Output Format

```yaml
analysis:
  period: "2026-04-23 to 2026-04-30"
  accounts:
    - name: "MultiChatApp"
      total_spend_brl: 1247.50
      total_conversions: 34
      overall_roas: 3.2
      overall_cpa_brl: 36.69
      campaigns:
        - id: "9876543210"
          name: "WhatsApp Pro"
          status_icon: "🔴"
          alert_level: "CRITICAL"
          alert_reason: "CPA R$ 71,88 vs anterior R$ 17,50 (+311%)"
          ctr_vs_benchmark: "below"
          ctr_actual: 0.0304
          ctr_benchmark_min: 0.03
          roas_actual: 1.2
          roas_minimum: 2.0
          qs_average: 5.2
          qs_alert: false

anomalies:
  critical:
    - campaign: "WhatsApp Pro"
      account: "MultiChatApp"
      metric: "CPA"
      change_pct: 3.107
      value_current: 71.88
      value_previous: 17.50
      implication: "Campanha consumindo budget sem retorno. Ação imediata necessária."
  warning:
    - campaign: "Retenção Clientes"
      account: "MultiChatApp"
      metric: "CTR"
      change_pct: -0.28
      value_current: 0.019
      value_previous: 0.026

opportunities:
  - campaign: "Prospecção B2B"
    account: "MultiChatApp"
    type: "scale_budget"
    roas: 6.8
    current_budget_brl: 90.0
    recommendation: "ROAS 6.8x — pode escalar budget"
```

## Output Example

```yaml
analysis:
  period: "2026-04-23 to 2026-04-30"
  accounts:
    - name: "MultiChatApp"
      total_spend_brl: 1247.50
      total_conversions: 34
      overall_roas: 3.2
      overall_cpa_brl: 36.69
      campaigns:
        - id: "9876543210"
          name: "WhatsApp Pro"
          status_icon: "🔴"
          alert_level: "CRITICAL"
          alert_reason: "CPA R$ 71,88 vs anterior R$ 17,50 (+311%)"
          ctr_vs_benchmark: "below"
          ctr_actual: 0.030
          roas_actual: 1.2
          roas_minimum: 2.0
          qs_average: 5.2
        - id: "1122334455"
          name: "Prospecção B2B"
          status_icon: "🟢"
          alert_level: "OPPORTUNITY"
          alert_reason: "ROAS 6.8x com IS 42% — pode escalar"
          ctr_actual: 0.058
          roas_actual: 6.8
          qs_average: 7.8
anomalies:
  critical:
    - campaign: "WhatsApp Pro"
      account: "MultiChatApp"
      metric: "CPA"
      change_pct: 3.107
      value_current: 71.88
      value_previous: 17.50
      implication: "Campanha consumindo budget sem retorno proporcional — ação imediata."
  warning:
    - campaign: "Retenção Clientes"
      account: "MultiChatApp"
      metric: "CTR"
      change_pct: -0.28
      value_current: 0.019
      value_previous: 0.026
opportunities:
  - campaign: "Prospecção B2B"
    account: "MultiChatApp"
    type: "scale_budget"
    roas: 6.8
    current_budget_brl: 90.0
    recommendation: "ROAS 6.8x com IS 42% — aumentar budget pode gerar +R$ 400/semana"
```

## Quality Criteria

- [ ] Toda campanha classificada com status_icon (🟢🟡🔴⚫🔵)
- [ ] Anomalias listadas com `change_pct`, valor atual e anterior
- [ ] Benchmark usado documentado para cada métrica comparada
- [ ] Oportunidades de escala identificadas (ROAS > 600% ou IS < 30% por budget)
- [ ] Implicação de negócio incluída para cada anomalia crítica

## Veto Conditions

Rejeitar e refazer se ANY for verdadeiro:
1. Alguma campanha ENABLED sem status_icon — classificação incompleta
2. Anomalias críticas (> 25% variação) não listadas em `anomalies.critical` — perda de alerta importante
