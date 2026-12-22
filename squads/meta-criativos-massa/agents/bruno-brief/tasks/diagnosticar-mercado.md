---
task: "Diagnosticar Mercado e Finalizar Brief"
order: 2
input: |
  - product_brief_partial: Brief parcial gerado pela task anterior
  - research_brief: pipeline/data/research-brief.md com frameworks de referência
output: |
  - product_brief: Brief completo em product-brief.md pronto para Hugo Hook
---

# Diagnosticar Mercado e Finalizar Brief

Aplica os frameworks de Consciência de Schwartz e Sofisticação de Mercado ao produto extraído, identifica o mecanismo único, formula a transformação core e completa o brief de produto.

## Process

1. **Ler product_brief_partial** da task anterior

2. **Aplicar Consciência de Schwartz** (identificar em qual nível o público-alvo primário está):
   - Nível 1 (Unaware): não sabe que tem o problema
   - Nível 2 (Problem Aware): sabe do problema, não conhece soluções
   - Nível 3 (Solution Aware): conhece soluções, não conhece este produto
   - Nível 4 (Product Aware): conhece o produto, não está convencido
   - Nível 5 (Most Aware): pronto para comprar, precisa de oferta
   - Registrar o nível com justificativa de 1-2 linhas

3. **Identificar Estágio de Sofisticação do Mercado**:
   - Stage 1: Primeiro a fazer a promessa — promessa direta converte
   - Stage 2: Competição crescendo — amplificar o benefício
   - Stage 3: Mecanismo importa mais que promessa — HOW é o diferencial
   - Stage 4: Fadiga de promessa — nichar, humanizar, especificar
   - Stage 5: Identidade — o produto é expressão de quem o cliente quer ser
   - Para infoprodutos de emagrecimento/parentalidade no Brasil 2026: tipicamente Stage 4

4. **Extrair o Mecanismo Único**: o processo, método ou insight proprietário que diferencia este produto de todos os outros na categoria. Se o usuário não nomeou, inferir do conteúdo fornecido e validar mentalmente.

5. **Formular a Transformação Core**: [Estado Atual com especificidade] → [Estado Desejado com especificidade e prazo]

6. **Identificar a Objeção Dominante**: o maior bloqueio mental ou emocional. Tipicamente:
   - "Já tentei antes e não funcionou"
   - "Não tenho tempo"
   - "É caro demais"
   - "Não acredito que funciona"
   - "Meu caso é diferente"

7. **Montar o brief completo** com todos os campos e salvar em `product-brief.md`

## Output Format

```yaml
# Product Brief — Completo
# Gerado por: Bruno Brief
# Data: YYYY-MM-DD

## Produto
nome: "Nome oficial"
categoria: "infoproduto | ecommerce | servico"
nicho: "emagrecimento | parentalidade | culinaria | financas | etc"

## Oferta
promessa: "Resultado específico com número e prazo"
mecanismo_unico: "Nome e descrição do mecanismo proprietário"
preco_atual: "R$XX"
preco_anterior: "R$XX ou null"
urgencia: "Texto de urgência ou null"
garantia: "X dias de garantia ou null"

## Diagnóstico
nivel_consciencia: 3
nivel_consciencia_justificativa: "Público já tentou dietas, conhece soluções, não conhece este mecanismo específico"
sofisticacao_mercado: 4
sofisticacao_mercado_justificativa: "Mercado de emagrecimento saturado com promessas similares — mecanismo único é diferencial"
transformacao_core: "Mulher com excesso de peso que já tentou dietas → 4kg a menos em 10 dias sem dieta radical"
objecao_dominante: "Já tentei tudo e nada funcionou para mim"

## Público
avatar_primario: "Mulheres 30-50 anos, tentaram 2+ dietas sem sucesso, buscam resultado rápido"
plataforma_primaria: "Meta Ads (Facebook/Instagram)"

## Referência Visual (se imagem fornecida)
layout_referencia: "Descrição do layout"
paleta_referencia: "Cores identificadas"
headline_referencia: "Headline exata da referência"
manter_estrutura: true  # true = Clara deve manter estrutura base; false = criar do zero
```

## Output Example

```yaml
# Product Brief — Completo
# Gerado por: Bruno Brief
# Data: 2026-04-28

## Produto
nome: "Protocolo de Ativação Metabólica"
categoria: "infoproduto"
nicho: "emagrecimento"

## Oferta
promessa: "Eliminar até 4kg em 10 dias"
mecanismo_unico: "Protocolo de Ativação Metabólica — sequência de hábitos que reprograma o metabolismo sem restrição calórica severa"
preco_atual: "R$10"
preco_anterior: "R$97"
urgencia: "Promoção por tempo limitado"
garantia: null

## Diagnóstico
nivel_consciencia: 3
nivel_consciencia_justificativa: "O público sabe que existe soluções para emagrecer, mas não conhece este mecanismo específico de ativação metabólica"
sofisticacao_mercado: 4
sofisticacao_mercado_justificativa: "Emagrecimento no Brasil 2026 está em Stage 4 — promessas genéricas são invisíveis. O mecanismo proprietário e a especificidade do prazo (10 dias) são os diferenciais"
transformacao_core: "Mulher que já tentou dieta e não conseguiu emagrecer → elimina até 4kg em 10 dias sem academia ou restrição radical"
objecao_dominante: "Já tentei tudo e não funciona para mim"

## Público
avatar_primario: "Mulheres 30-50 anos, com excesso de peso, que já tentaram 2+ dietas sem sucesso duradouro, buscam resultado rápido e método diferente dos tradicionais"
plataforma_primaria: "Meta Ads (Facebook/Instagram)"

## Referência Visual
layout_referencia: "Headline bold centralizada no topo, imagem de celular com app de saúde no centro, maçã verde com fita métrica como ícone de benefício, preço riscado em vermelho e preço em verde no rodapé"
paleta_referencia: "Fundo preto #0a0a0a, texto amarelo-verde neon, acento vermelho para preço antigo, verde brilhante para preço atual"
headline_referencia: "Elimine até 4kg em Apenas 10 Dias com esse Protocolo de Ativação Metabólica"
manter_estrutura: true
```

## Quality Criteria

- [ ] Nível de consciência definido com justificativa específica para este nicho
- [ ] Estágio de sofisticação de mercado definido com justificativa
- [ ] Mecanismo único nomeado (não apenas "método eficaz")
- [ ] Transformação core com [Antes] → [Depois] específico, com prazo quando disponível
- [ ] Objeção dominante definida como frase que o prospect diria internamente
- [ ] Avatar primário com age range, situação de vida e dor específica

## Veto Conditions

Rejeitar e retornar à task 1 se ANY for verdadeiro:
1. Nível de consciência = null após ambas as tasks — impossível criar hooks sem este dado
2. Mecanismo único ausente ou idêntico a um benefício genérico ("emagrecer rápido" não é mecanismo)
