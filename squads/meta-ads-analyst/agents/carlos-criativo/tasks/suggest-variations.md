---
task: "Sugerir Variações de Criativos"
order: 3
input: |
  - best_hook: ad com melhor Hook Rate
  - best_body: ad com melhor CTR + ROAS
  - top3_winners: top criativos por performance
  - bottom3: criativos a pausar ou variar
output: |
  - variations: lista de variações sugeridas com hipótese e prioridade
  - creative_strategy: resumo da estratégia de testes para a próxima semana
---

# Sugerir Variações de Criativos

Propõe combinações novas de criativos baseadas nos componentes de melhor performance identificados.

## Process

1. **Identificar a variação primária**: combinar o melhor hook com o melhor body. Se best_hook ≠ best_body, esta é sempre a Variação 1 (Prioridade Alta). Formular hipótese: "Esperamos que [Hook Rate do best_hook] + [CTR/ROAS do best_body] produza ROAS de [estimativa baseada nos dados]."

2. **Identificar variações secundárias** (máx. 3 no total):
   - Se um criativo tem Hook A mas Body C: sugerir variação do body com nova angle ou CTA
   - Se um criativo tem Body A mas Hook C: sugerir novo hook para o mesmo body
   - Verificar se algum criativo bottom tem conceito que vale resgatar com componente vencedor

3. **Para cada variação, especificar**:
   - ID do hook de origem + que segundos usar (ex: "primeiros 3s do AD_002")
   - ID do body de origem + que parte usar (ex: "roteiro do AD_001 a partir dos 4s")
   - Hipótese clara: por que essa combinação deve superar os individuais
   - Estimativa de ROAS baseada nos dados
   - Prioridade: Alta (combinação de top-scorers) / Média / Baixa

4. **Definir estratégia de teste**: quantas variações lançar por semana, em qual campanha (teste vs. escala), e qual métrica confirma sucesso (ex: "ROAS > 4,0x por 7 dias consecutivos").

5. **Se best_hook = best_body** (mesmo criativo): recomendar exploração de nova angle com o mesmo criativo como referência.

## Output Format

```markdown
## Variações Sugeridas

| ID Sugerido | Hook (de)          | Body (de) | ROAS Estimado | Hipótese                                         | Prioridade |
|------------|-------------------|----------|--------------|--------------------------------------------------|-----------|
| AD_005     | AD_002 (primeiros 3s) | AD_001 (4s em diante) | 4,8x–5,5x | Hook mais forte (44%) + body mais convertedor (4,5x ROAS) | Alta      |
| AD_006     | AD_002             | Novo body: foco em ROI específico | 3,5x+ | Testar nova angle para público que não conhece o produto | Média |

## Estratégia de Testes

- **Variação 1 (AD_005):** Lançar imediatamente na campanha de testes
  - Budget: R$ 50–100/dia por 7 dias
  - Decisão: Se ROAS > 4,5x após 7 dias → mover para campanha de escala
  - Paralelo: pode rodar junto com AD_001 e AD_002

- **Próxima semana:** Produzir e lançar AD_006 apenas se AD_005 confirmar hipótese

## Criativo de Referência para Próximos Criativos
AD_001 é a barra atual de qualidade: CTR 2,8%, ROAS 4,5x.
Todo novo criativo deve superar esses números para justificar investimento de escala.
```

## Quality Criteria

- [ ] Pelo menos 1 variação combinada com hook + body especificados por ad ID
- [ ] Hipótese clara para cada variação com base em dados
- [ ] ROAS estimado presente (mesmo que como range)
- [ ] Estratégia de teste definida com budget, prazo e critério de sucesso
- [ ] Prioridade explícita para cada variação

## Veto Conditions

Reject and redo if ANY are true:
1. Variação sem identificar exatamente qual ad ID fornece o hook e qual fornece o body
2. Hipótese sem base em dados — "pode ser bom" não é hipótese aceitável
