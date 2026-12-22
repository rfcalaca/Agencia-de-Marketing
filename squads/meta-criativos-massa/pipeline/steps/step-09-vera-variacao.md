---
execution: inline
agent: vera-variacao
inputFile: squads/meta-criativos-massa/pipeline/data/criativos-aprovados.md
outputFile: squads/meta-criativos-massa/output/copy-ads.md
---

# Step 09: Geração de Copy para Ads Manager (Vera Variação)

## Context Loading

Carregar antes de executar:
- `squads/meta-criativos-massa/pipeline/data/criativos-aprovados.md` — lista de criativos aprovados com hook_id
- `squads/meta-criativos-massa/pipeline/data/hooks.md` — ângulo e texto de cada hook
- `squads/meta-criativos-massa/pipeline/data/product-brief.md` — promessa, mecanismo, oferta, nível de consciência
- `squads/meta-criativos-massa/pipeline/data/tone-of-voice.md` — tons disponíveis

## Instructions

### Process

1. **Mapear** cada criativo aprovado para seu hook_id e ângulo correspondente

2. **Para cada criativo**, executar task 1 — gerar-copy-ads.md:
   - Primary text A: ângulo dominante alinhado ao criativo
   - Primary text B: ponto de entrada de transformação/resultado
   - Primary text C: ponto de entrada de prova social
   - Headline (≤ 40 chars): complementar ao criativo, não repetindo a headline visual
   - Description (≤ 30 chars): sub-info de suporte
   - CTA button: selecionado com base no funil e preço

3. **Contar caracteres** visíveis de cada primary text (mínimo 125 chars visíveis sem truncamento)

4. **Salvar** em `output/{timestamp}/copy-ads.md`

## Output Format

```markdown
# Copy para Ads Manager — [Nome do Produto]
Gerado por: Vera Variação
Data: YYYY-MM-DD

---

## Criativo 01 — hook-01 — Ângulo: Dor
Arquivo: criativo-01.png

### Primary Text A (dor) — [N] chars
[Texto]

### Primary Text B (transformação) — [N] chars
[Texto]

### Primary Text C (prova social) — [N] chars
[Texto]

### Headline — [N] chars
[Texto]

### Description — [N] chars
[Texto]

### CTA Button
[Nome]

---
```

## Output Example

```markdown
# Copy para Ads Manager — Protocolo de Ativação Metabólica

---

## Criativo 01 — hook-01 — Ângulo: Dor
Arquivo: criativo-01.png

### Primary Text A (dor) — 118 chars
Cansada de tentar emagrecer e nada funcionar?
O Protocolo de Ativação Metabólica é diferente.
Em 10 dias: até 4kg a menos. Sem dieta radical.
🔴 De R$97 por R$10 — tempo limitado.
👇 Clique e comece agora.

### Primary Text B (transformação) — 112 chars
Em 10 dias você pode estar 4kg mais leve — sem fome, sem academia.
O Protocolo de Ativação Metabólica já ajudou 2.847 mulheres.
R$10 apenas. Clique antes de acabar.

### Primary Text C (prova social) — 107 chars
"2.847 mulheres eliminaram até 4kg em 10 dias com esse protocolo."
Sua vez. Por apenas R$10.
Acesse agora antes que a oferta encerre.

### Headline — 28 chars
Emagreça 4kg em 10 Dias

### Description — 26 chars
Só R$10 — Oferta limitada

### CTA Button
Comprar agora
```

## Veto Conditions

Não avançar para o próximo step se ANY for verdadeiro:
1. Algum primary text sem CTA ao final
2. Primary text A com driver emocional oposto ao ângulo do criativo

## Quality Criteria

- [ ] 3 variações de primary text por criativo
- [ ] Todos os primary texts ≤ 125 chars visíveis
- [ ] Headline ≤ 40 chars, Description ≤ 30 chars
- [ ] Primary text A alinhado ao ângulo do criativo
- [ ] CTA button selecionado coerentemente com o funil
- [ ] Oferta (preço) presente em ao menos 1 variação por criativo
