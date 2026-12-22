---
task: "Extrair Brief do Produto"
order: 1
input: |
  - batch_config: Configuração do lote com input do usuário (texto e/ou imagem de referência)
  - image_reference: Caminho para imagem de referência (opcional)
output: |
  - product_brief_partial: Brief parcial com dados extraídos do input
---

# Extrair Brief do Produto

Extrai todas as informações do produto ou oferta fornecida pelo usuário, seja por texto ou por análise visual de imagem de referência via Playwright.

## Process

1. **Ler batch-config.md** para identificar o modo de input (texto puro OU imagem de referência)

2. **Se modo = texto**: extrair diretamente do texto fornecido pelo usuário:
   - Nome do produto/método
   - Promessa principal (resultado prometido)
   - Preço atual e preço anterior (se oferta)
   - Público-alvo mencionado
   - Urgência/escassez mencionada

3. **Se modo = imagem de referência**: usar Playwright para ler a imagem salva no output e extrair:
   - Texto da headline principal (exato)
   - Texto do sub-headline (exato)
   - Preço atual e preço anterior (se riscado)
   - Elementos de urgência (ex: "promoção por tempo limitado")
   - Lista de benefícios/bônus se visíveis
   - Layout geral: onde está o texto, onde está o produto/imagem principal
   - Paleta de cores dominante

4. **Consolidar dados** em estrutura YAML parcial com todos os campos extraídos preenchidos e campos ausentes marcados como `null` (para diagnóstico na próxima task)

5. **Se campos críticos estiverem ausentes** (nome do produto, promessa principal), perguntar ao usuário antes de continuar

## Output Format

```yaml
# Product Brief — Extração
produto: "Nome do produto ou método"
headline_referencia: "Texto exato da headline se imagem fornecida, null se não"
promessa: "Resultado prometido com número e prazo se disponível"
preco_atual: "R$XX"
preco_anterior: "R$XX ou null"
urgencia: "Texto de urgência ou null"
beneficios_listados:
  - "Benefício 1 (da imagem/texto)"
  - "Benefício 2"
publico_mencionado: "Descrição do público mencionada ou null"
layout_referencia: "Descrição do layout visual se imagem fornecida"
paleta_referencia: "Cores dominantes identificadas ou null"
campos_ausentes:
  - "Campo 1 que precisa ser perguntado ao usuário"
```

## Output Example

```yaml
# Product Brief — Extração — 2026-04-28

produto: "Protocolo de Ativação Metabólica"
headline_referencia: "Elimine até 4kg em Apenas 10 Dias com esse Protocolo de Ativação Metabólica"
promessa: "Eliminar até 4kg em 10 dias"
preco_atual: "R$10"
preco_anterior: "R$97"
urgencia: "Promoção por tempo limitado"
beneficios_listados: []
publico_mencionado: null
layout_referencia: "Headline centralizada no topo em bold, imagem de celular com app de saúde no centro, maçã verde com fita métrica à direita, preço riscado em vermelho e preço atual em verde no rodapé"
paleta_referencia: "Fundo preto, texto amarelo/verde neon, acento vermelho para preço antigo, verde para preço atual"
campos_ausentes:
  - "publico_mencionado: usuário não informou o público-alvo"
```

## Quality Criteria

- [ ] Headline exata extraída quando imagem fornecida (não parafrasear)
- [ ] Preços separados corretamente (atual vs. anterior riscado)
- [ ] Layout visual descrito de forma que Clara Criativo possa replicar a estrutura
- [ ] Campos ausentes listados explicitamente para diagnóstico na próxima task
- [ ] Nunca inventar informações que não estejam no input

## Veto Conditions

Rejeitar e perguntar ao usuário se ANY for verdadeiro:
1. Nome do produto ausente e não identificável na imagem
2. Promessa principal ausente (sem resultado, sem prazo) — sem isso não é possível gerar hooks
