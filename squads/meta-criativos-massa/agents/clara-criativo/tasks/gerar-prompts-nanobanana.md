---
task: "Gerar Prompts NanoBanana"
order: 2
input: |
  - briefs_visuais: Brief visual completo para cada hook
  - batch_config: Modo de geração (Higgsfield Playwright ou API direta)
output: |
  - prompts_nanobanana: Arquivo com todos os prompts prontos para Nano Executor
---

# Gerar Prompts NanoBanana

Converte cada brief visual em um prompt otimizado para o NanoBanana 2 (Higgsfield) ou NanoBanana Pro (API direta).

## Process

1. **Ler briefs visuais** da task anterior

2. **Verificar modo de geração** no batch-config.md:
   - `modo_geracao: higgsfield` → formato de prompt otimizado para Higgsfield NanoBanana 2
   - `modo_geracao: api_direta` → formato de prompt otimizado para NanoBanana Pro API (Gemini 3 Pro Image)

3. **Para cada brief visual**, montar o prompt seguindo o template do modo correspondente:

   **Template Higgsfield (NanoBanana 2)**:
   ```
   [LAYOUT_TYPE] static Facebook ad creative, mobile-first design,
   background: [HEX_FUNDO],
   headline text: "[HEADLINE_EXATO]" in heavy bold [FONT_STYLE] font, color [HEX_TEXTO],
   accent on key words in [HEX_ACENTO],
   sub-headline: "[SUBHEADLINE]" in medium weight font, color white,
   [ELEMENTO_VISUAL_DESCRICAO],
   [PRECO_ANTERIOR if applicable: strikethrough price "[VALOR]" in red],
   [PRECO_ATUAL if applicable: price "[VALOR]" in large [HEX_CTA] font],
   [URGENCIA if applicable: "[TEXTO_URGENCIA]" in small yellow text],
   CTA element: "[CTA_TEXT]" button in [HEX_CTA],
   high contrast typography, readable on mobile, professional advertising quality,
   [PROPORCAO] aspect ratio, [COLOR_MOOD] color palette
   ```

   **Template API Direta (NanoBanana Pro)**:
   ```
   Create a professional static advertising creative for Facebook/Instagram feed.

   Layout: [LAYOUT_TYPE]
   Background: [HEX_FUNDO] solid color
   Headline: "[HEADLINE_EXATO]" — bold heavy font, [HEX_TEXTO], prominent position
   Accent words "[PALAVRAS_DESTAQUE]" in [HEX_ACENTO]
   Sub-headline: "[SUBHEADLINE]" — medium weight, smaller size
   Visual element: [ELEMENTO_VISUAL_DESCRICAO]
   Price display: [PRECO_ANTERIOR riscado] → [PRECO_ATUAL em destaque]
   CTA: "[CTA_TEXT]" button in [HEX_CTA]

   Requirements:
   - High contrast text/background ratio (minimum 4.5:1)
   - Mobile-first: text readable at thumbnail size
   - [PROPORCAO] aspect ratio (portrait 4:5 or square 1:1)
   - Professional advertising aesthetic
   - No watermarks, no borders, clean composition
   ```

4. **Numerar os prompts** sequencialmente correspondendo aos IDs dos hooks (prompt-01 = hook-01)

5. **Incluir metadados de execução** para o Nano Executor: hook_id, modo, proporcao, output_filename

## Output Format

```yaml
# Prompts NanoBanana — [Nome do Produto]
modo_geracao: "higgsfield | api_direta"
total_prompts: N

prompts:
  - id: "prompt-01"
    hook_id: "hook-01"
    angulo: "dor"
    proporcao: "4:5"
    output_filename: "criativo-01.png"
    prompt: |
      [Texto completo do prompt aqui]
```

## Output Example

```yaml
# Prompts NanoBanana — Protocolo de Ativação Metabólica
modo_geracao: "higgsfield"
total_prompts: 5

prompts:
  - id: "prompt-01"
    hook_id: "hook-01"
    angulo: "dor"
    proporcao: "4:5"
    output_filename: "criativo-01.png"
    prompt: |
      Bold headline static Facebook ad creative, mobile-first design,
      background: #0a0a0a,
      headline text: "Elimine até 4kg em Apenas 10 Dias" in heavy bold impact font, color #ffffff,
      accent on "4kg" and "10 Dias" in neon yellow-green #a8ff00,
      sub-headline: "com esse Protocolo de Ativação Metabólica" in medium weight font, color white,
      green apple with measuring tape icon centered below headline,
      strikethrough price "R$97" in red #ef4444,
      large price "R$10" in bright green #22c55e,
      urgency text "Promoção por tempo limitado" in small yellow below price,
      high contrast typography, readable on mobile, professional advertising quality,
      4:5 portrait aspect ratio, dark neon color palette

  - id: "prompt-02"
    hook_id: "hook-05"
    angulo: "desejo"
    proporcao: "4:5"
    output_filename: "criativo-02.png"
    prompt: |
      Before and after split composition static Facebook ad,
      left side: woman's silhouette facing away, dark muted tones #1a1a1a, label "ANTES" in gray #6b7280,
      right side: same silhouette lighter and brighter warm tones, label "DEPOIS" in amber #f59e0b,
      bold orange arrow pointing right in center dividing the panels,
      top headline: "Em 10 dias você pode estar 4kg mais leve" in bold white font on dark overlay,
      sub-text: "Sem academia. Sem dieta radical." in smaller white text,
      bottom strip: strikethrough "R$97" in red, large "R$10" in amber #f59e0b,
      CTA text: "Ver Como" in amber button,
      high contrast mobile-first design, professional advertising quality,
      4:5 portrait aspect ratio, dark warm color palette
```

## Quality Criteria

- [ ] Um prompt para cada hook aprovado
- [ ] Headline exata do hook entre aspas no prompt
- [ ] Cores em hex no prompt (não nomes genéricos)
- [ ] Proporção especificada em todo prompt
- [ ] "Mobile-first" e "professional advertising quality" em todo prompt
- [ ] Metadados de execução presentes (hook_id, output_filename)
- [ ] Formato correto para o modo de geração escolhido (Higgsfield vs API)

## Veto Conditions

Rejeitar e reescrever se ANY for verdadeiro:
1. Headline no prompt é paráfrase do hook — deve ser texto exato entre aspas
2. Prompt sem especificação de proporção e sem "mobile-first" — saída pode ser inutilizável para Meta Ads
