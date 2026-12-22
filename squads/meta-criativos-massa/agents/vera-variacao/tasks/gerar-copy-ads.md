---
task: "Gerar Copy para Ads Manager"
order: 1
input: |
  - criativos_aprovados: Lista de criativos aprovados no checkpoint (hook_id + filename)
  - hooks: hooks.md com ângulo e texto de cada hook
  - product_brief: Dados do produto, oferta e nível de consciência
output: |
  - copy_ads: copy-ads.md com 3 variações de primary text + headline + description + CTA por criativo
---

# Gerar Copy para Ads Manager

Para cada criativo aprovado, escreve 3 variações de primary text e os campos complementares prontos para colar no Meta Ads Manager.

## Process

1. **Ler lista de criativos aprovados** no checkpoint e mapear cada `hook_id` para o ângulo correspondente em `hooks.md`

2. **Ler product-brief.md** para extrair: promessa, mecanismo, preco_atual, preco_anterior, urgencia, nivel_consciencia, objecao_dominante

3. **Para cada criativo aprovado**, gerar:

   **Primary Text A (ângulo dominante — alinhado ao criativo)**:
   - Começa com o mesmo driver emocional do criativo (dor → dor; medo → medo)
   - Hook em 1-2 frases nos primeiros 125 chars
   - Corpo com mecanismo + prova ou transformação (2-3 linhas curtas)
   - Objeção neutralizada em 1 linha
   - CTA imperativo ao final
   - Incluir preço da oferta

   **Primary Text B (transformação)**:
   - Independente do ângulo do criativo, começa com a transformação desejada
   - Visualização do resultado + mecanismo em 2-3 linhas
   - Oferta + CTA

   **Primary Text C (prova social)**:
   - Começa com número de clientes ou resultado médio
   - Prova + produto + oferta em 2-3 linhas
   - CTA

4. **Headline** (máx 40 chars): complementar ao criativo, não repetir a headline visual
   - Para ângulo de dor → headline com resultado: "Emagreça 4kg em 10 Dias"
   - Para ângulo de oferta → headline com preço: "Só R$10 — Oferta limitada"

5. **Description** (máx 30 chars): sub-info de suporte
   - "Promoção por tempo limitado"
   - "Acesso imediato garantido"

6. **CTA Button**: selecionar com base no produto:
   - Produto com preço explícito ≤ R$50: "Comprar agora" ou "Ver oferta"
   - Lead gen / cadastro: "Cadastre-se"
   - Conteúdo gratuito: "Saiba mais"
   - Ticket alto (> R$200): "Saiba mais" ou "Ver detalhes"

7. **Contar caracteres** de cada campo e incluir no output

## Output Format

```markdown
# Copy para Ads Manager — [Nome do Produto]

---

## Criativo 01 — [hook_id] — Ângulo: [ângulo]
Arquivo: criativo-01.png

### Primary Text A (ângulo dominante) — [N chars visíveis]
[Texto completo]

### Primary Text B (transformação) — [N chars visíveis]
[Texto completo]

### Primary Text C (prova social) — [N chars visíveis]
[Texto completo]

### Headline — [N chars]
[Texto]

### Description — [N chars]
[Texto]

### CTA Button
[Nome do botão selecionado]

---

## Criativo 02 — [hook_id] — Ângulo: [ângulo]
[...]
```

## Output Example

```markdown
# Copy para Ads Manager — Protocolo de Ativação Metabólica

---

## Criativo 01 — hook-01 — Ângulo: Dor
Arquivo: criativo-01.png

### Primary Text A (ângulo dor) — 118 chars visíveis
Cansada de tentar emagrecer e nada funcionar?
O Protocolo de Ativação Metabólica é diferente.
Em 10 dias: até 4kg a menos. Sem dieta radical.
🔴 De R$97 por R$10 — tempo limitado.
👇 Clique e comece agora.

### Primary Text B (transformação) — 112 chars visíveis
Imagina acordar daqui 10 dias com 4kg a menos — sem ter passado fome.
É o que o Protocolo de Ativação Metabólica faz.
R$10 apenas. Promoção por tempo limitado.
Clique no link abaixo.

### Primary Text C (prova social) — 107 chars visíveis
2.847 mulheres já eliminaram até 4kg em 10 dias com esse protocolo.
O segredo? Ativar o metabolismo, não cortar comida.
Por apenas R$10. Acesse agora antes que a oferta encerre.

### Headline — 28 chars
Emagreça 4kg em 10 Dias

### Description — 26 chars
Só R$10 — Oferta limitada

### CTA Button
Comprar agora

---

## Criativo 02 — hook-05 — Ângulo: Desejo/Transformação
Arquivo: criativo-02.png

### Primary Text A (ângulo desejo) — 121 chars visíveis
Em 10 dias você pode estar 4kg mais leve — sem academia, sem dieta radical.
O Protocolo de Ativação Metabólica reprograma seu metabolismo.
Funciona mesmo pra quem já tentou tudo.
✅ Agora por R$10. Clique e garanta.

### Primary Text B (dor) — 99 chars visíveis
Já tentou emagrecer e não conseguiu durar mais de uma semana?
Esse protocolo foi feito pra você.
4kg em 10 dias. R$10 agora. Clique.

### Primary Text C (prova social) — 103 chars visíveis
Mais de 2.847 mulheres usaram esse protocolo e emagreceram em média 4kg nos primeiros 10 dias.
Sua vez. Por R$10. Clique no botão abaixo.

### Headline — 36 chars
4kg em 10 Dias — Sem Dieta Radical

### Description — 27 chars
Acesso imediato garantido

### CTA Button
Ver oferta
```

## Quality Criteria

- [ ] 3 variações de primary text para cada criativo
- [ ] Primary text A alinhado ao ângulo do criativo (mesmo driver emocional)
- [ ] Primary text B começa com transformação/resultado
- [ ] Primary text C começa com número ou prova social
- [ ] Todos os primary texts têm CTA imperativo ao final
- [ ] Contador de caracteres visíveis reportado para cada variação
- [ ] Headline ≤ 40 chars, Description ≤ 30 chars
- [ ] CTA button selecionado com coerência de funil
- [ ] Oferta (preço) presente em pelo menos 1 variação por criativo

## Veto Conditions

Rejeitar e reescrever se ANY for verdadeiro:
1. Primary text sem CTA ao final — o prospect não recebe instrução de próxima ação
2. Primary text A com driver emocional oposto ao ângulo do criativo (ex: criativo de medo com copy de inspiração positiva)
