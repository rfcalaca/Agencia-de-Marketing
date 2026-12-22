---
task: "Scoring de Hooks"
order: 1
input: |
  - ads: lista de anúncios com métricas de vídeo (hook_rate, hold_rate, thruplay_rate)
  - video_ads_count: número de ads de vídeo disponíveis
output: |
  - hook_scores: tabela de scoring A/B/C/D para cada vídeo
  - best_hook: ad com maior Hook Rate (score A ou melhor B)
  - hooks_insufficient: ads excluídos por dados insuficientes
---

# Scoring de Hooks

Avalia a performance de atenção inicial de cada criativo de vídeo usando Hook Rate como métrica primária.

## Process

1. **Filtrar apenas ads de formato vídeo** com `data_quality: "sufficient"` (1.000+ impressões, 7+ dias). Marcar os demais como `data_quality: "insufficient"` na saída.

2. **Calcular Hook Rate** para cada vídeo: `Hook Rate = (Visualizações de 3s ÷ Impressões) × 100`
   - Score A: > 40% (excelente)
   - Score B: 30%–40% (bom)
   - Score C: 20%–30% (ok)
   - Score D: < 20% (fraco — perde audiência antes de entregar a mensagem)

3. **Calcular Hold Rate** para cada vídeo: `Hold Rate = (ThruPlay ÷ Visualizações de 3s) × 100`
   - Score A: > 60% (excelente — body mantém atenção até o final)
   - Score B: 40%–60% (bom)
   - Score C: 25%–40% (ok)
   - Score D: < 25% (body fraco — criativo perde atenção rápido)

4. **Cruzar Hook Score com Hold Rate** para diagnóstico:
   - Hook A + Hold Forte = criativo completo
   - Hook A + Hold Fraco = problema no body (hook bom, história perde engajamento)
   - Hook D + Hold qualquer = criativo a pausar

5. **Identificar o melhor hook** do portfólio: ad com maior Hook Rate entre os com dados suficientes.

## Output Format

```markdown
## Scoring de Hooks

| Ad ID   | Nome                    | Hook Rate | Hook Score | Hold Rate | Hold Status | Diagnóstico                          |
|---------|------------------------|-----------|-----------|-----------|-------------|--------------------------------------|
| AD_002  | Hook Estatística       | 44%       | A         | 22%       | Forte       | Hook excelente, body sólido          |
| AD_001  | Hook Problema          | 38%       | B         | 19%       | Forte       | Hook bom, body mantém engajamento    |
| AD_003  | Carrossel Estático     | —         | —         | —         | —           | Formato estático — N/A               |
| AD_004  | Hook Genérico          | 18%       | D         | 9%        | Fraco       | Não captura atenção — recomendar pausa|

## Melhor Hook do Portfólio
**AD_002** — Hook Rate de 44% (Score A)
Os primeiros 3 segundos do AD_002 são os mais eficientes em capturar e reter atenção inicial.

## Insuficientes (excluídos)
- AD_005: apenas 3 dias rodando — aguardar 7 dias para análise
```

## Quality Criteria

- [ ] Apenas vídeos com 1.000+ impressões e 7+ dias analisados
- [ ] Score A/B/C/D atribuído com Hook Rate numérico de suporte
- [ ] Hold Rate classificado para diagnóstico combinado
- [ ] Melhor hook identificado explicitamente
- [ ] Ads insuficientes listados separadamente

## Veto Conditions

Reject and redo if ANY are true:
1. Score atribuído a ad com data_quality "insufficient" — excluir da análise
2. Melhor hook não identificado quando há pelo menos 1 vídeo suficiente
