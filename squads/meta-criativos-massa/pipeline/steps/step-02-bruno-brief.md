---
execution: inline
agent: bruno-brief
inputFile: squads/meta-criativos-massa/pipeline/data/batch-config.md
outputFile: squads/meta-criativos-massa/pipeline/data/product-brief.md
---

# Step 02: Análise de Produto (Bruno Brief)

## Context Loading

Carregar antes de executar:
- `squads/meta-criativos-massa/pipeline/data/batch-config.md` — configuração do lote e input do usuário (produto, imagem de referência se houver)
- `squads/meta-criativos-massa/pipeline/data/research-brief.md` — frameworks de Schwartz e sofisticação de mercado
- `squads/meta-criativos-massa/pipeline/data/domain-framework.md` — framework operacional de diagnóstico

## Instructions

### Process

1. **Ler batch-config.md** para identificar o modo de input (texto, imagem ou ambos) e os dados do produto fornecidos pelo usuário

2. **Se modo incluir imagem**: usar Playwright para navegar/abrir a imagem e extrair visualmente todos os elementos (headline exata, preço, cores, layout, elementos de urgência)

3. **Executar task 1 — extrair-brief.md**: coletar todos os dados disponíveis sobre o produto. Se campos críticos estiverem ausentes (nome e promessa), perguntar ao usuário antes de continuar.

4. **Executar task 2 — diagnosticar-mercado.md**: aplicar Schwartz + sofisticação de mercado + formular mecanismo único + transformação core + objeção dominante

5. **Salvar** o brief completo em `product-brief.md`

6. **Confirmar ao usuário**: "✅ Brief de produto completo. Diagnóstico: [Nível de consciência X, Mercado Stage Y, Mecanismo: Z]"

## Output Format

```yaml
# Product Brief — Completo

## Produto
nome: "..."
categoria: "infoproduto | ecommerce | servico"
nicho: "..."

## Oferta
promessa: "..."
mecanismo_unico: "..."
preco_atual: "R$XX"
preco_anterior: "R$XX ou null"
urgencia: "..."
garantia: "..."

## Diagnóstico
nivel_consciencia: N
nivel_consciencia_justificativa: "..."
sofisticacao_mercado: N
sofisticacao_mercado_justificativa: "..."
transformacao_core: "[Antes] → [Depois]"
objecao_dominante: "..."

## Público
avatar_primario: "..."
plataforma_primaria: "Meta Ads (Facebook/Instagram)"

## Referência Visual (se fornecida)
layout_referencia: "..."
paleta_referencia: "..."
headline_referencia: "..."
manter_estrutura: true | false
```

## Output Example

```yaml
# Product Brief — Completo
# 2026-04-28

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
nivel_consciencia_justificativa: "Público sabe que soluções existem mas não conhece este mecanismo específico"
sofisticacao_mercado: 4
sofisticacao_mercado_justificativa: "Mercado de emagrecimento saturado — mecanismo proprietário é o diferencial"
transformacao_core: "Mulher com excesso de peso que tentou dietas → 4kg a menos em 10 dias sem restrição radical"
objecao_dominante: "Já tentei tudo e não funciona para mim"

## Público
avatar_primario: "Mulheres 30-50 anos, com excesso de peso, que já tentaram 2+ dietas sem sucesso"
plataforma_primaria: "Meta Ads (Facebook/Instagram)"

## Referência Visual
layout_referencia: "Headline centralizada no topo, imagem de celular + maçã verde com fita métrica, preço riscado vermelho / preço atual verde"
paleta_referencia: "Fundo #0a0a0a, texto branco, acento amarelo-verde neon, vermelho para preço antigo"
headline_referencia: "Elimine até 4kg em Apenas 10 Dias com esse Protocolo de Ativação Metabólica"
manter_estrutura: true
```

## Veto Conditions

Parar e perguntar ao usuário antes de continuar se ANY for verdadeiro:
1. Nome do produto ausente e não identificável na imagem
2. Promessa principal ausente (sem resultado nem prazo) — sem isso, Hugo Hook não consegue criar hooks específicos

## Quality Criteria

- [ ] Todos os campos de produto preenchidos ou marcados como null com justificativa
- [ ] Nível de consciência e sofisticação de mercado definidos com justificativa
- [ ] Mecanismo único nomeado (não apenas benefício genérico)
- [ ] Transformação core com [Antes] → [Depois] específico
- [ ] Referência visual documentada quando imagem foi fornecida
