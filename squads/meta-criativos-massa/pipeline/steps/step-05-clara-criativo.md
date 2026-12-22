---
execution: inline
agent: clara-criativo
inputFile: squads/meta-criativos-massa/pipeline/data/hooks-aprovados.md
outputFile: squads/meta-criativos-massa/pipeline/data/prompts-nanobanana.md
---

# Step 05: Brief Visual e Prompts NanoBanana (Clara Criativo)

## Context Loading

Carregar antes de executar:
- `squads/meta-criativos-massa/pipeline/data/hooks-aprovados.md` — hooks selecionados no checkpoint
- `squads/meta-criativos-massa/pipeline/data/product-brief.md` — dados do produto, oferta, paleta e layout de referência
- `squads/meta-criativos-massa/pipeline/data/batch-config.md` — modo de geração (higgsfield ou api_direta) e modo de input
- `squads/meta-criativos-massa/pipeline/data/domain-framework.md` — layouts disponíveis e templates de prompt

## Instructions

### Process

1. **Ler hooks-aprovados.md** e product-brief.md. Verificar se há referência visual (`manter_estrutura: true/false`)

2. **Executar task 1 — criar-brief-visual.md**: para cada hook aprovado, definir layout, paleta (em hex), hierarquia tipográfica e elementos visuais. Variar layouts entre ângulos diferentes.

3. **Executar task 2 — gerar-prompts-nanobanana.md**: converter cada brief visual em prompt completo para o modo de geração configurado (Higgsfield ou API direta)

4. **Apresentar os prompts** ao usuário de forma clara antes do próximo checkpoint

## Output Format

```yaml
# Prompts NanoBanana — [Nome do Produto]
modo_geracao: "higgsfield | api_direta"
total_prompts: N

prompts:
  - id: "prompt-01"
    hook_id: "hook-01"
    angulo: "dor"
    layout: "bold_headline"
    proporcao: "4:5"
    output_filename: "criativo-01.png"
    prompt: |
      [Texto completo do prompt]
```

## Output Example

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  PROMPTS NANOBANANA — Protocolo de Ativação Metabólica
  Modo: Higgsfield | Total: 5 prompts
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PROMPT 01 — hook-01 | Ângulo: Dor | Layout: Bold Headline
Arquivo: criativo-01.png

Bold headline static Facebook ad creative, mobile-first design,
background: #0a0a0a,
headline text: "Elimine até 4kg em Apenas 10 Dias" in heavy bold impact font, color #ffffff,
accent on "4kg" and "10 Dias" in neon yellow-green #a8ff00,
sub-headline: "com esse Protocolo de Ativação Metabólica" in medium white font,
green apple with measuring tape centered below headline,
strikethrough price "R$97" in red #ef4444,
large price "R$10" in bright green #22c55e,
urgency "Promoção por tempo limitado" in small yellow,
CTA element "Quero Começar" in green button,
high contrast typography, readable on mobile, professional advertising quality,
4:5 portrait aspect ratio, dark neon color palette

━━
PROMPT 02 — hook-03 | Ângulo: Desejo | Layout: Before/After Split
[...]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

## Veto Conditions

Não avançar para o próximo step se ANY for verdadeiro:
1. Algum prompt sem headline exata entre aspas
2. Algum prompt sem proporção especificada
3. Todos os prompts usando exatamente o mesmo layout (sem variação)

## Quality Criteria

- [ ] Um prompt por hook aprovado
- [ ] Headline exata do hook entre aspas em cada prompt
- [ ] Cores em hex em todo prompt
- [ ] Proporção especificada (4:5 ou 1:1)
- [ ] Layouts variados entre diferentes ângulos
- [ ] "Mobile-first" e "professional advertising quality" em todo prompt
- [ ] Metadados de execução presentes (hook_id, output_filename, modo)
