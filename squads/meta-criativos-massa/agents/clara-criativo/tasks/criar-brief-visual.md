---
task: "Criar Brief Visual por Hook"
order: 1
input: |
  - hooks_aprovados: Lista de hooks selecionados pelo usuário no checkpoint
  - product_brief: Brief com dados de oferta, paleta de referência e layout de referência
output: |
  - briefs_visuais: Brief visual completo para cada hook aprovado
---

# Criar Brief Visual por Hook

Para cada hook aprovado, define o layout, paleta de cores, hierarquia tipográfica e elementos visuais antes de gerar os prompts.

## Process

1. **Ler hooks-aprovados.md** e identificar quantos hooks seguem para geração

2. **Verificar se há referência visual** no product-brief.md:
   - Se `manter_estrutura: true`: usar paleta e layout da referência como base, variar hook e acento
   - Se `manter_estrutura: false` ou sem referência: criar design system do zero

3. **Para cada hook aprovado**, escolher um layout dos 5 disponíveis baseado no ângulo:

   | Ângulo | Layout Recomendado |
   |---|---|
   | Dor | Bold Headline (foco no texto, fundo escuro) |
   | Medo | Bold Headline ou Split (tensão visual) |
   | Desejo/Transformação | Before/After Split ou Product Hero |
   | Prova Social | Testimonial Card (foto de pessoa + número) |
   | Contrarian | Bold Headline (afirmação disruptiva em destaque) |

   **Layouts disponíveis**:
   - **Bold Headline**: headline gigante, fundo colorido, produto pequeno ou ausente
   - **Before/After Split**: divisão esquerda/direita — estado anterior vs. estado posterior
   - **Benefit Bullets**: lista de benefícios com ícones + CTA no rodapé
   - **Testimonial Card**: foto de pessoa, depoimento curto, resultado em destaque
   - **Offer Focused**: preço riscado + preço atual grande + urgência

4. **Definir paleta por hook**:
   - Cor de fundo (hex)
   - Cor de texto principal (hex)
   - Cor de acento/destaque (hex) — variar por ângulo para diferenciação visual
   - Cor de CTA (hex)

5. **Definir hierarquia de texto**:
   - Headline visual (texto exato do hook — máx 8 palavras)
   - Sub-headline (contexto ou mecanismo — máx 12 palavras)
   - CTA text (máx 4 palavras)
   - Preço/oferta (se aplicável)

6. **Documentar cada brief** em estrutura YAML antes de passar para geração de prompts

## Output Format

```yaml
# Briefs Visuais — [Nome do Produto]

briefs:
  - hook_id: "hook-01"
    hook_texto: "Headline do hook"
    angulo: "dor"
    layout: "bold_headline"
    proporcao: "4:5"
    cores:
      fundo: "#0a0a0a"
      texto: "#ffffff"
      acento: "#a8ff00"
      cta: "#22c55e"
    hierarquia:
      headline: "Texto exato — máx 8 palavras"
      subheadline: "Contexto adicional — máx 12 palavras"
      cta_text: "Texto do botão"
      preco_atual: "R$10 (se aplicável)"
      preco_anterior: "R$97 riscado (se aplicável)"
    elementos_visuais: "Descrição do elemento visual principal (produto, pessoa, ícone)"
    rationale: "Por que este layout para este ângulo"
```

## Output Example

```yaml
# Briefs Visuais — Protocolo de Ativação Metabólica

briefs:
  - hook_id: "hook-01"
    hook_texto: "Elimine até 4kg em Apenas 10 Dias"
    angulo: "dor"
    layout: "bold_headline"
    proporcao: "4:5"
    cores:
      fundo: "#0a0a0a"
      texto: "#ffffff"
      acento: "#a8ff00"
      cta: "#22c55e"
    hierarquia:
      headline: "Elimine até 4kg em Apenas 10 Dias"
      subheadline: "com esse Protocolo de Ativação Metabólica"
      cta_text: "Quero Começar"
      preco_atual: "R$10"
      preco_anterior: "R$97"
    elementos_visuais: "Maçã verde com fita métrica como elemento de saúde, centralizado abaixo da headline"
    rationale: "Fundo preto + acento neon cria urgência visual. Bold headline em destaque comunica o resultado antes de qualquer scroll."

  - hook_id: "hook-05"
    hook_texto: "Em 10 dias você pode estar 4kg mais leve"
    angulo: "desejo"
    layout: "before_after_split"
    proporcao: "4:5"
    cores:
      fundo: "#1a1a1a"
      texto: "#ffffff"
      acento: "#f59e0b"
      cta: "#f59e0b"
    hierarquia:
      headline: "Em 10 dias você pode estar 4kg mais leve"
      subheadline: "Sem academia. Sem dieta radical."
      cta_text: "Ver Como"
      preco_atual: "R$10"
      preco_anterior: "R$97"
    elementos_visuais: "Lado esquerdo: mulher de costas, tons escuros, texto ANTES em cinza. Lado direito: mesma silhueta mais leve, tons quentes, texto DEPOIS em amarelo. Seta central em laranja."
    rationale: "Before/After amplifica a transformação visual do ângulo de desejo. O contraste de luminosidade esquerda/direita reforça a mudança de estado."
```

## Quality Criteria

- [ ] Um brief visual para cada hook aprovado
- [ ] Layout escolhido coerente com o ângulo psicológico
- [ ] Todas as cores em hex
- [ ] Headline visual = texto exato do hook (sem parafrasear)
- [ ] Sub-headline com máx 12 palavras
- [ ] CTA text com máx 4 palavras
- [ ] Elemento visual principal descrito de forma que NanoBanana entenda
- [ ] Rationale presente para cada escolha de layout

## Veto Conditions

Rejeitar e rever se ANY for verdadeiro:
1. Dois hooks do mesmo batch usam exatamente o mesmo layout, paleta e composição — não há diferenciação visual
2. Headline visual no brief tem mais de 10 palavras (ilegível em mobile)
