---
task: "Gerar Hooks para Cada Ângulo"
order: 2
input: |
  - angulos_definidos: 5 ângulos com Big Ideas definidos na task anterior
  - product_brief: Brief completo com dados do produto
output: |
  - hooks: 10 hooks completos (5 ângulos × 2 variações) em hooks.md
---

# Gerar Hooks para Cada Ângulo

Para cada um dos 5 ângulos, escreve 2 variações de hook: Hook A (declaração direta com dado concreto) e Hook B (pergunta ou afirmação contraintuitiva).

## Process

1. **Para cada ângulo** definido na task anterior, escrever 2 hooks:

   **Hook A — Declaração Direta**:
   - Começa com verbo imperativo ou número
   - Inclui resultado específico, prazo ou mecanismo
   - Estrutura: [Resultado] + [Prazo/Mecanismo] — máx 8 palavras
   - Ex: "Elimine até 4kg em Apenas 10 Dias"

   **Hook B — Contraintuitivo / Pergunta / Pattern Interrupt**:
   - Desafia expectativa ou cria loop aberto
   - Pode ser pergunta retórica ou afirmação surpreendente
   - Inclui especificidade do produto
   - Ex: "Parei de fazer dieta e emagreci 4kg em 10 dias"

2. **Verificar mobile-first**: contar palavras de cada headline. Máx 8-10 palavras para legibilidade em thumbnail. Se acima, cortar sem perder especificidade.

3. **Verificar scroll-stop test**: para cada hook, fazer a pergunta: "Se eu estivesse scrollando em velocidade normal, esse texto me faria parar?" Se não, reescrever.

4. **Verificar distinção**: confirmar que nenhum Hook A e Hook B de ângulos diferentes usam o mesmo driver emocional dominante.

5. **Formatar output** com todos os 10 hooks numerados, agrupados por ângulo, com campo `headline_visual` (texto que vai na imagem, máx 8 palavras) e `big_idea` do ângulo acima.

## Output Format

```yaml
# Hooks — [Nome do Produto]
# Total: 10 hooks | 5 ângulos | 2 variações cada

angulo_1_dor:
  big_idea: "Big idea do ângulo dor"
  hook_a:
    id: "hook-01"
    headline_visual: "Texto da headline — máx 8 palavras"
    texto_completo: "Texto completo se headline for resumo de algo maior"
    driver: "dor"
    estrutura: "declaracao_direta"

  hook_b:
    id: "hook-02"
    headline_visual: "Texto da headline — máx 8 palavras"
    texto_completo: "Texto completo"
    driver: "dor_contraintuitivo"
    estrutura: "pattern_interrupt"

angulo_2_medo:
  big_idea: "..."
  hook_a:
    id: "hook-03"
    ...
  hook_b:
    id: "hook-04"
    ...

# [continuar para ângulos 3, 4, 5]
```

## Output Example

```yaml
# Hooks — Protocolo de Ativação Metabólica
# Total: 10 hooks | 5 ângulos | 2 variações cada

angulo_1_dor:
  big_idea: "Você não falhou nas dietas — as dietas falharam em você."
  hook_a:
    id: "hook-01"
    headline_visual: "Elimine até 4kg em Apenas 10 Dias"
    texto_completo: "Elimine até 4kg em Apenas 10 Dias com esse Protocolo de Ativação Metabólica"
    driver: "dor_solucao"
    estrutura: "declaracao_direta"

  hook_b:
    id: "hook-02"
    headline_visual: "Já tentou tudo pra emagrecer e não funcionou?"
    texto_completo: "Já tentou tudo pra emagrecer e não funcionou? Isso vai mudar."
    driver: "dor_reconhecimento"
    estrutura: "pergunta_retórica"

angulo_2_medo:
  big_idea: "Cada dia sem ativar o metabolismo torna o emagrecimento mais difícil."
  hook_a:
    id: "hook-03"
    headline_visual: "Emagrecer fica mais difícil a cada ano"
    texto_completo: "Cada dia que você passa sem ativar o metabolismo, emagrecer fica mais difícil"
    driver: "medo_tempo"
    estrutura: "declaracao_direta"

  hook_b:
    id: "hook-04"
    headline_visual: "O que bloqueia seu metabolismo sem você saber"
    texto_completo: "O que está impedindo você de emagrecer não é falta de força de vontade"
    driver: "medo_desconhecido"
    estrutura: "pattern_interrupt"

angulo_3_desejo:
  big_idea: "Em 10 dias você pode estar 4kg mais leve sem dieta radical."
  hook_a:
    id: "hook-05"
    headline_visual: "Em 10 dias você pode estar 4kg mais leve"
    texto_completo: "Em 10 dias você pode estar 4kg mais leve — sem academia, sem dieta radical"
    driver: "desejo_transformacao"
    estrutura: "declaracao_direta"

  hook_b:
    id: "hook-06"
    headline_visual: "Imagina entrar no espelho daqui 10 dias"
    texto_completo: "Imagina entrar no espelho daqui 10 dias e não reconhecer a diferença"
    driver: "desejo_future_pacing"
    estrutura: "future_pacing"

angulo_4_prova_social:
  big_idea: "2.847 mulheres já ativaram o metabolismo com este protocolo."
  hook_a:
    id: "hook-07"
    headline_visual: "2.847 mulheres já usaram esse protocolo"
    texto_completo: "2.847 mulheres já ativaram o metabolismo com esse protocolo de 10 dias"
    driver: "prova_social_numero"
    estrutura: "declaracao_direta"

  hook_b:
    id: "hook-08"
    headline_visual: "Por que elas pararam de fazer dieta e emagrecem mais"
    texto_completo: "Por que tantas mulheres estão parando de fazer dieta — e emagrecendo mais?"
    driver: "prova_social_curiosidade"
    estrutura: "pergunta_open_loop"

angulo_5_contrarian:
  big_idea: "Parar de fazer dieta é o que realmente funciona para ativar o metabolismo."
  hook_a:
    id: "hook-09"
    headline_visual: "Parei de fazer dieta e emagreci 4kg em 10 dias"
    texto_completo: "Parei de fazer dieta e emagreci 4kg em 10 dias. Veja como."
    driver: "contrarian_resultado"
    estrutura: "declaracao_contraintuitiva"

  hook_b:
    id: "hook-10"
    headline_visual: "O que academia não quer que você saiba"
    texto_completo: "O que as academias não querem que você saiba sobre emagrecer rápido"
    driver: "contrarian_enemy"
    estrutura: "enemy_framing"
```

## Quality Criteria

- [ ] 10 hooks gerados (5 ângulos × 2 variações)
- [ ] Cada hook tem `headline_visual` com máximo 8-10 palavras
- [ ] Cada hook tem dado concreto (número, prazo, mecanismo nomeado)
- [ ] Nenhum par de hooks compartilha driver psicológico idêntico
- [ ] Hooks A e B de cada ângulo usam estruturas genuinamente diferentes
- [ ] IDs únicos (hook-01 a hook-10) para rastreabilidade no pipeline

## Veto Conditions

Rejeitar e reescrever se ANY for verdadeiro:
1. `headline_visual` acima de 10 palavras — ilegível em thumbnail mobile
2. Hook completamente genérico: não referencia produto, mecanismo ou resultado específico
