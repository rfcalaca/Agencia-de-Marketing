---
task: "Gerar Recomendações Priorizadas"
order: 1
input: |
  - metrics_analysis: análise de funil e insights do Dante Dados
  - creative_analysis: scoring de criativos e variações do Carlos Criativo
  - roas_target: meta de ROAS da conta
output: |
  - recommendations: lista de máx. 5 recomendações priorizadas
  - immediate_actions: top 3 ações para esta semana
---

# Gerar Recomendações Priorizadas

Sintetiza todos os insights de métricas e criativos em recomendações acionáveis, priorizadas por Impacto × Confiança.

## Process

1. **Ler todos os insights** do metrics-analysis.md e todos os scores e variações do creative-analysis.md. Identificar o problema central desta análise (tema principal).

2. **Listar candidatos a recomendação** — pode haver 10+ candidatos. Para cada um estimar:
   - Impacto: Alto (mudança > 20% em ROAS ou compras) / Médio / Baixo
   - Confiança: Alta / Média / Baixa (baseada nos dados de suporte)
   - Esforço: Baixo (<2h) / Médio (2–8h) / Alto (8h+)

3. **Priorizar**: Selecionar as top 5 por Impacto × Confiança. Em caso de empate, preferir esforço mais baixo.
   - Alta prioridade: Impacto Alto + Confiança Alta
   - Média: Impacto Alto + Confiança Média, ou Impacto Médio + Confiança Alta
   - Baixa: demais combinações

4. **Redigir cada recomendação** com:
   - **Ação**: imperativo claro e específico ("Pausar AD_004", "Criar variação AD_005 com hook de AD_002")
   - **Impacto esperado**: quantificado ("Recuperar 150+ IC por semana", "ROAS estimado de 4,8x+")
   - **Confiança**: Alta/Média/Baixa com justificativa em 1 linha
   - **Esforço**: Baixo/Médio/Alto com estimativa de tempo
   - **Prioridade**: Alta/Média/Baixa

5. **Definir top 3 Próximos Passos** para esta semana: as 3 ações que o gestor deve executar nos próximos 5 dias úteis.

## Output Format

```markdown
## Recomendações Priorizadas

### 1. [Ação clara] — Prioridade: Alta
**Ação:** [Descrição específica]
**Impacto esperado:** [resultado quantificado]
**Confiança:** Alta — [justificativa de 1 linha]
**Esforço:** Baixo — [estimativa: ex: "5 minutos no Ads Manager"]

### 2. [...]

## Próximos Passos (esta semana)
1. [Ação 1 — até quando]
2. [Ação 2 — até quando]
3. [Ação 3 — até quando]
```

## Quality Criteria

- [ ] Máximo 5 recomendações ordenadas por prioridade (Alta primeiro)
- [ ] Cada recomendação contém todos os 5 campos obrigatórios
- [ ] Pelo menos 1 recomendação sobre criativo (variação ou pausa)
- [ ] Próximos Passos com 3 ações para a semana
- [ ] Nenhuma recomendação sem base de dados citada

## Veto Conditions

Reject and redo if ANY are true:
1. Mais de 5 recomendações — cortar as de menor Impacto × Confiança
2. Recomendação sem "Impacto esperado" quantificado — sempre estimar mesmo que em range
