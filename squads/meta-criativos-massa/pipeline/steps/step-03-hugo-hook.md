---
execution: inline
agent: hugo-hook
inputFile: squads/meta-criativos-massa/pipeline/data/product-brief.md
outputFile: squads/meta-criativos-massa/pipeline/data/hooks.md
---

# Step 03: Geração de Ângulos e Hooks (Hugo Hook)

## Context Loading

Carregar antes de executar:
- `squads/meta-criativos-massa/pipeline/data/product-brief.md` — brief completo com mecanismo, transformação core, nível de consciência e sofisticação de mercado
- `squads/meta-criativos-massa/pipeline/data/research-brief.md` — frameworks de ângulos psicológicos e hooks
- `squads/meta-criativos-massa/pipeline/data/tone-of-voice.md` — tons disponíveis para calibrar os hooks
- `squads/meta-criativos-massa/pipeline/data/batch-config.md` — volume do lote (3, 5 ou 10 variações)

## Instructions

### Process

1. **Ler product-brief.md** e absorver: mecanismo único, transformação core, nível de consciência, sofisticação, objeção dominante, avatar

2. **Ler volume do lote** em batch-config.md:
   - 3 variações → gerar ângulos Dor, Desejo e Prova Social (Hooks A de cada)
   - 5 variações → gerar todos os 5 ângulos (Hooks A de cada)
   - 10 variações → gerar todos os 5 ângulos com Hooks A e B de cada

3. **Executar task 1 — gerar-angulos.md**: definir Big Idea por ângulo calibrada ao produto e ao nível de consciência

4. **Executar task 2 — gerar-hooks.md**: escrever hooks com headline_visual (máx 8 palavras) e texto completo

5. **Salvar** em `hooks.md` e apresentar ao usuário de forma organizada por ângulo para o próximo checkpoint

## Output Format

```yaml
# Hooks — [Nome do Produto]
total: N (conforme volume escolhido)

angulo_1_dor:
  big_idea: "..."
  hook_a:
    id: "hook-01"
    headline_visual: "máx 8 palavras"
    texto_completo: "..."
    driver: "dor_solucao"
  hook_b:  # apenas para lote de 10
    id: "hook-02"
    ...

angulo_2_medo:
  big_idea: "..."
  hook_a:
    id: "hook-03"  # ou hook-02 para lote de 5
    ...

# [continuar para ângulos 3, 4, 5]
```

## Output Example

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  HOOKS GERADOS — Protocolo de Ativação Metabólica
  Volume: 5 variações (1 hook por ângulo)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔴 ÂNGULO 1 — DOR
Big Idea: "Você não falhou nas dietas — as dietas falharam em você."

Hook 01:
  Headline visual: "Elimine até 4kg em Apenas 10 Dias"
  Texto completo: "Elimine até 4kg em Apenas 10 Dias com esse Protocolo de Ativação Metabólica"

😨 ÂNGULO 2 — MEDO
Big Idea: "Cada dia sem ativar o metabolismo torna o emagrecimento mais difícil."

Hook 02:
  Headline visual: "Emagrecer fica mais difícil a cada ano"
  Texto: "Cada dia que você passa sem ativar o metabolismo, emagrecer fica mais difícil"

✨ ÂNGULO 3 — DESEJO/TRANSFORMAÇÃO
Big Idea: "Em 10 dias você pode estar 4kg mais leve sem dieta radical."

Hook 03:
  Headline visual: "Em 10 dias você pode estar 4kg mais leve"
  Texto: "Em 10 dias você pode estar 4kg mais leve — sem academia, sem dieta radical"

👥 ÂNGULO 4 — PROVA SOCIAL
Big Idea: "2.847 mulheres já ativaram o metabolismo com este protocolo."

Hook 04:
  Headline visual: "2.847 mulheres já usaram esse protocolo"
  Texto: "2.847 mulheres já ativaram o metabolismo com esse protocolo de 10 dias"

⚡ ÂNGULO 5 — CONTRARIAN
Big Idea: "Parar de fazer dieta é o que realmente funciona."

Hook 05:
  Headline visual: "Parei de fazer dieta e emagreci 4kg"
  Texto: "Parei de fazer dieta e emagreci 4kg em 10 dias. Veja como."
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

## Veto Conditions

Não avançar para o próximo step se ANY for verdadeiro:
1. Menos hooks do que o volume solicitado foram gerados
2. Algum hook não tem especificidade (sem número, prazo ou mecanismo nomeado)

## Quality Criteria

- [ ] Número correto de hooks gerado (3, 5 ou 10 conforme batch-config)
- [ ] Ângulos distintos (sem repetição de driver psicológico)
- [ ] Headline_visual com máx 8-10 palavras em todos os hooks
- [ ] Big Idea definida para cada ângulo
- [ ] Apresentação ao usuário clara e organizada por ângulo antes do checkpoint
