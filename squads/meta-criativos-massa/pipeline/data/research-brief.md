# Research Brief — Meta Criativos em Massa

## Domínio 1: Criativos Estáticos para Meta Ads

### Frameworks e Metodologias

**Static Image Performance (2026)**
- Imagens estáticas geram 60-70% das conversões no Meta Ads
- Menor custo de produção permite criar 10 variações no tempo de produzir 1 vídeo
- Meta em 2026 recompensa variação radical: ângulos, tons e arquétipos diferentes
- Volume recomendado: 10 conceitos com 5-10 variações de hook cada (50-100 ads/mês)

**Regra do Hook Visual**
- Apenas os primeiros 125 caracteres aparecem antes do "ver mais"
- O hook precisa parar o scroll em menos de 1,5 segundos
- Design: cores contrastantes, ponto focal único, texto mínimo na imagem
- 98% dos usuários estão no mobile — prioridade absoluta

**Framework de Variação Criativa**
- Testar uma variável por vez (hook OU visual, não ambos)
- Mínimo 3-5 variações por elemento para dados estatísticos
- Alocação de budget: 70% em winners, 20% em iterações de winners, 10% experimental

### Qualidade Gráfica

**Especificações Meta Ads Estático**
- Feed: 1080x1080 (1:1) ou 1080x1350 (4:5 — melhor performance mobile)
- Stories/Reels: 1080x1920 (9:16)
- Texto na imagem: máximo 20% da área (regra antiga mas ainda impacta entrega)
- Formatos aceitos: JPG, PNG
- Tamanho máximo: 30MB

---

## Domínio 2: Copy Persuasiva para Ads de Infoprodutos

### Níveis de Consciência de Schwartz (aplicado a infoprodutos)

- **Desconsciente**: Hook cria o problema ("Você sabia que está perdendo dinheiro todo mês sem perceber?")
- **Consciente do problema**: Hook lidera com dor ("Cansado de tentar dieta e não conseguir?")
- **Consciente da solução**: Hook lidera com mecanismo ("Esse protocolo de 10 dias muda seu metabolismo")
- **Consciente do produto**: Hook lidera com prova ("2.847 pessoas já emagreceram com isso")
- **Mais consciente**: Hook lidera com oferta ("DE R$97 POR R$10 — últimas horas")

### Sofisticação de Mercado (Infoprodutos Brasil 2026)

Mercados de emagrecimento, parentalidade e culinária estão em Stage 4-5:
- Audiência já ouviu toda promessa genérica
- Mecanismo único é mais importante que a promessa
- Especificidade vence generalidade (10 dias > "rápido", 4kg > "emagrecer")
- Nicknames de método aumentam memorabilidade ("Protocolo de Ativação Metabólica")

### Big Ideas que Funcionam em Infoprodutos

- **O Inimigo**: "A indústria de dietas não quer que você saiba disso"
- **Novo Mecanismo**: "Não é dieta. É ativação metabólica."
- **Promessa Específica**: "Elimine até 4kg em 10 dias"
- **Crença a Atacar**: "Você acha que precisa de força de vontade. Não precisa."

---

## Domínio 3: Ângulos Psicológicos para Variação de Criativos

### Os 5 Ângulos Principais (com exemplos do nicho)

**1. Dor (PAS — Problem-Agitate-Solution)**
- Foca no problema atual e sofrimento
- Ex: "Reduza o tempo de tela do seu filho em 2 horas por semana"
- Gatilho: frustração acumulada, identificação com o problema

**2. Medo (Loss Aversion)**
- Foca no que será perdido se não agir
- Ex: "Em 5 anos, seu filho vai crescer viciado em tela — e já é tarde"
- Gatilho: ameaça futura, urgência

**3. Desejo/Transformação (BAB — Before-After-Bridge)**
- Mostra a transformação desejada
- Ex: "De 97kg para 73kg em 90 dias — sem academia"
- Gatilho: aspiração, identidade futura

**4. Prova Social (Social Proof Stack)**
- Usa números, depoimentos, resultados reais
- Ex: "2.847 mães já usaram esse método com seus filhos"
- Gatilho: conformidade social, redução de risco

**5. Contrarian/Curiosidade**
- Desafia crença dominante, cria loop aberto
- Ex: "Parei de fazer dieta e emagreci 4kg em 10 dias"
- Gatilho: dissonância cognitiva, curiosidade

### Variações de Hook por Ângulo

Para cada ângulo, 2 variações estruturais:
- **Variação A**: Headline direta + resultado específico
- **Variação B**: Pergunta/afirmação contraintuitiva

---

## Domínio 4: NanoBanana 2 no Higgsfield (via Playwright)

### Interface e Configurações

- URL: `higgsfield.ai/image/nano_banana_2`
- Aspect ratio recomendado para ads: 4:5 (portrait) ou 1:1 (square)
- Quality: 2K unlimited ON
- Image count: configurável (1-4 por geração)

### Estrutura de Prompt para Ads

```
[LAYOUT_TYPE], [VISUAL_STYLE], [COLOR_SCHEME],
[HEADLINE_TEXT] in [FONT_STYLE] font,
[PRODUCT/SUBJECT] as focal point,
[BACKGROUND], [MOOD], [PLATFORM_SPEC]
```

**Tipos de Layout para Infoprodutos:**
- `Bold headline static ad` — headline grande, produto pequeno, fundo limpo
- `Before-after split composition` — lado esquerdo (problema) / lado direito (solução)
- `Benefit bullet list design` — ícones + bullets + CTA no rodapé
- `Product hero shot` — produto centralizado, texto ao redor
- `Testimonial card design` — foto de pessoa + depoimento + resultado

**Elementos de Prompt que Melhoram Conversão:**
- Especificar texto exato da headline entre aspas
- Definir paleta de cores em hex ou por mood
- Especificar plataforma: "optimized for Facebook feed, mobile-first"
- Contraste alto: "high contrast typography, readable on mobile"

### Fluxo Playwright

1. Navegar para `higgsfield.ai/image/nano_banana_2`
2. Limpar barra via JS (seletor de IMAGEM, não de vídeo)
3. Digitar prompt com `slowly: true`
4. Clicar Gerar → aguardar 7s
5. Verificar imagem gerada → Download → renomear `criativo-NN.png`

---

## Domínio 5: Análise de Referência Visual (quando usuário envia imagem)

### Elementos a Extrair de um Criativo de Referência

1. **Estrutura visual**: Layout (headline top/bottom/center), proporção texto/imagem
2. **Hierarquia tipográfica**: Tamanho relativo de headline, sub-headline, CTA
3. **Paleta de cores**: Cor dominante, cor de acento, cor de fundo
4. **Elementos de persuasão**: Risca de preço, urgência, prova social, ícones de benefício
5. **Hook visual**: O que chama atenção primeiro (cor, face, texto, contraste)
6. **CTA**: Cor, texto, posição

### Variações Baseadas em Referência

Manter: estrutura visual, paleta, proporções
Variar: headline (hook), ângulo psicológico, cor de acento, posição do texto
