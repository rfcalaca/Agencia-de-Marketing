---
execution: subagent
agent: squads/meta-ads-analyst/agents/carlos-criativo
inputFile: squads/meta-ads-analyst/output/raw-data.json
outputFile: squads/meta-ads-analyst/output/creative-analysis.md
model_tier: powerful
---

# Step 04: Análise de Criativos

> Este step roda em paralelo com o Step 03.

## Context Loading

Load these files before executing:
- `squads/meta-ads-analyst/output/raw-data.json` — dados brutos no nível de anúncio (ads[]) com métricas de vídeo
- `squads/meta-ads-analyst/pipeline/data/research-brief.md` — thresholds de scoring A/B/C/D para hook, body e conversão
- `squads/meta-ads-analyst/pipeline/data/domain-framework.md` — Hook-Body-Conversion Matrix

## Instructions

### Process

1. **Separar anúncios por formato** (vídeo vs estático) — análises de hook/retenção se aplicam apenas a vídeos.

2. **Scoring de Hook** (apenas vídeos):
   - Calcular Hook Rate para cada vídeo
   - Atribuir score: A (>40%), B (30–40%), C (20–30%), D (<20%)
   - Ignorar vídeos com < 1.000 impressões (dados insuficientes)

3. **Scoring de Body/Conversão** (todos os formatos):
   - CTR score: A (>2,5%), B (1,5–2,5%), C (0,8–1,5%), D (<0,8%)
   - Conversão score: A (ROAS >150% da meta), B (100–150%), C (70–100%), D (<70%)

4. **Identificar Top 3 vencedores e Bottom 3** por ROAS ponderado.

5. **Identificar melhor hook e melhor body** do portfólio separadamente.

6. **Sugerir variações combinadas**: especificar exatamente qual hook + qual body, com hipótese do ganho esperado.

## Output Format

```markdown
# Análise de Criativos — [Período]

## Scoring por Criativo

| ID      | Formato | Hook Rate | Hook Score | CTR  | Body Score | ROAS | Conv. Score |
|---------|---------|-----------|-----------|------|-----------|------|------------|
...

## Top 3 Criativos Vencedores

[Ad ID, scores, métricas, por que vence]

## Bottom 3 Criativos (oportunidade ou pausa)

[Ad ID, scores, diagnóstico, recomendação: pausar ou testar variação]

## Melhor Hook do Portfólio
[Ad ID + Hook Rate + por que é o melhor]

## Melhor Body do Portfólio
[Ad ID + CTR + ROAS + por que é o melhor]

## Variações Sugeridas

| Variação | Hook (de) | Body (de) | Hipótese | Prioridade |
|----------|----------|----------|---------|-----------|
...
```

## Quality Criteria

- [ ] Todos os anúncios com 1.000+ impressões e 7+ dias analisados
- [ ] Score A/B/C/D atribuído a cada criativo com métrica de suporte
- [ ] Top 3 e Bottom 3 identificados com justificativa
- [ ] Mínimo 1 variação combinada sugerida com hipótese
- [ ] Comparações apenas entre criativos do mesmo formato
