---
task: "Scoring de Body Copy e Conversão"
order: 2
input: |
  - ads: lista de todos os anúncios (vídeo e estático) com CTR, ROAS, spend
  - roas_target: meta de ROAS da conta
  - hook_scores: resultado da tarefa anterior
output: |
  - body_scores: tabela de scoring de body e conversão por ad
  - best_body: ad com melhor performance combinada de CTR + ROAS
  - top3_winners: top 3 criativos por score de conversão
  - bottom3: bottom 3 criativos com diagnóstico e recomendação
---

# Scoring de Body Copy e Conversão

Avalia a performance de conversão de cada criativo — vídeo e estático — usando CTR e ROAS como métricas primárias.

## Process

1. **Avaliar todos os ads** com `data_quality: "sufficient"` independentemente do formato.

2. **Calcular Body Score** baseado em CTR:
   - Score A: CTR > 2,5% (excelente — copy convence o usuário a clicar)
   - Score B: 1,5%–2,5% (bom — dentro do benchmark superior)
   - Score C: 0,8%–1,5% (médio — funciona mas abaixo do potencial)
   - Score D: < 0,8% (fraco — copy não converte atenção em ação)

3. **Calcular Conversion Score** baseado em ROAS vs meta:
   - Score A: ROAS > 150% da meta (ex: se meta 3,0x → ROAS > 4,5x)
   - Score B: 100%–150% da meta (saudável)
   - Score C: 70%–100% da meta (marginal)
   - Score D: < 70% da meta (perdedor — candidato a pausa)

4. **Combinar scores** para classificação final do criativo:
   - Vencedor: Body ≥ B + Conversion ≥ B
   - Potencial: Body A + Conversion C (click bom, conversão caindo — problema pós-clique)
   - Neutro: Body B/C + Conversion B/C
   - Pausar: qualquer Conversion D

5. **Ordenar por ROAS** e identificar Top 3 vencedores e Bottom 3 com diagnóstico e recomendação clara (escalar / manter / pausar).

## Output Format

```markdown
## Scoring de Body e Conversão

| Ad ID  | Formato | CTR   | Body Score | ROAS | Conv. Score | Classificação | Recomendação |
|--------|---------|-------|-----------|------|------------|---------------|-------------|
| AD_001 | Vídeo   | 2,8%  | A         | 4,5x | A          | Vencedor      | Escalar      |
| AD_002 | Vídeo   | 1,9%  | B         | 3,1x | B          | Vencedor      | Manter       |
| AD_003 | Estático| 1,6%  | C         | 2,8x | C          | Neutro        | Monitorar    |
| AD_004 | Vídeo   | 0,9%  | D         | 1,2x | D          | Pausar        | Pausar hoje  |

## Top 3 Criativos Vencedores
1. **AD_001** — ROAS 4,5x, CTR 2,8% (Body A + Conversão A) — criativo mais eficiente
2. **AD_002** — ROAS 3,1x, CTR 1,9% (Body B + Conversão B) — sólido, candidato a variação
3. **AD_003** — ROAS 2,8x, CTR 1,6% (Body C + Conversão C) — oportunidade de melhoria

## Bottom 3 (Pausa ou Variação)
1. **AD_004** — ROAS 1,2x, CTR 0,9% — Score D em tudo, pausa imediata recomendada

## Melhor Body do Portfólio
**AD_001** — CTR de 2,8% (Score A) + ROAS 4,5x
O body/CTA do AD_001 é o mais eficiente em converter cliques em compras.
```

## Quality Criteria

- [ ] Todos os ads suficientes avaliados (vídeo e estático)
- [ ] Body Score e Conversion Score calculados separadamente
- [ ] Top 3 e Bottom 3 identificados com justificativa
- [ ] Recomendação clara para cada ad (escalar/manter/monitorar/pausar)
- [ ] Melhor body do portfólio identificado explicitamente

## Veto Conditions

Reject and redo if ANY are true:
1. Ad com Conversion Score D sem recomendação de pausa — pausas devem ser recomendadas explicitamente
2. Top 3 ou Bottom 3 ausentes quando há 3+ ads com dados suficientes
