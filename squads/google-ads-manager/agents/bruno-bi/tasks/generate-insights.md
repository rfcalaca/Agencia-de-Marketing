---
task: "Generate Insights"
order: 2
input: |
  - performance_analysis: saída da task analyze-performance.md
  - benchmarks: pipeline/data/google-ads-benchmarks.md
output: |
  - insights: 4–6 descobertas com implicação de negócio
  - recommendations: 3–5 sugestões priorizadas P1/P2/P3
  - ready_commands: comandos prontos para execução via Carlos Comandos
---

# Generate Insights

Transforma a análise de performance em insights acionáveis com implicação de negócio e recomendações priorizadas.

## Process

1. Revisar anomalias e oportunidades da task anterior e sintetizar os 4–6 padrões mais relevantes
2. Para cada insight, estruturar obrigatoriamente em 3 partes: O que aconteceu → Por que importa ("Isso significa...") → O que sugere
3. Gerar 3–5 recomendações priorizadas usando matriz Impacto × Esforço:
   - P1: Impacto alto + Esforço baixo (pausar campanha sangrando, adicionar negativa crítica)
   - P2: Impacto alto + Esforço médio (reestruturar grupos, ajustar lances)
   - P3: Impacto médio + Esforço baixo (ajustar orçamento incremental)
4. Para cada recomendação com ação executável via API, gerar o comando pronto (sintaxe de command-reference.md)
5. Atribuir confidence level a cada recomendação: Alto (3+ semanas de dados), Médio (1–2 semanas), Baixo (< 1 semana ou dado único)

## Output Format

```yaml
insights:
  - id: 1
    title: "Campanha WhatsApp Pro perdeu eficiência em 3x"
    what_happened: "CPA subiu de R$ 17,50 para R$ 71,88 (+311%) na última semana"
    what_it_means: "Isso significa que a campanha está gerando o mesmo volume de cliques mas convertendo menos — indica problema na landing page ou mudança de concorrência"
    what_it_suggests: "Pausar imediatamente para revisar: Quality Score, landing page de destino e termos de busca que ativaram a campanha"
    alert_level: "CRITICAL"
    confidence: "Alto"

recommendations:
  - priority: "P1"
    action: "Pausar campanha WhatsApp Pro imediatamente"
    expected_impact: "Interromper ~R$ 41/dia de gasto sem conversão"
    confidence: "Alto"
    effort: "Baixo"
    evidence: "CPA R$ 71,88 vs target R$ 25 — 3x acima do limite"
    ready_command: "PAUSAR CAMPANHA \"WhatsApp Pro\" CONTA MultiChatApp"

  - priority: "P1"
    action: "Aumentar orçamento de Prospecção B2B em 67%"
    expected_impact: "Escalar campanha com ROAS 6.8x — estimativa +R$ 400/semana de receita"
    confidence: "Alto"
    effort: "Baixo"
    evidence: "ROAS 6.8x com IS 42% — perdendo impressões por budget limitado"
    ready_command: "ORÇAMENTO 150 CAMPANHA \"Prospecção B2B\" CONTA MultiChatApp"

ready_commands:
  - "PAUSAR CAMPANHA \"WhatsApp Pro\" CONTA MultiChatApp"
  - "ORÇAMENTO 150 CAMPANHA \"Prospecção B2B\" CONTA MultiChatApp"
  - "NEGATIVA \"grátis\" CAMPANHA \"WhatsApp Pro\" CONTA MultiChatApp"
```

## Quality Criteria

- [ ] 4–6 insights (nem mais, nem menos — mais dilui foco)
- [ ] Todo insight tem as 3 partes: aconteceu → significa → sugere
- [ ] "Isso significa..." presente em cada insight
- [ ] 3–5 recomendações com P1/P2/P3, confidence level e esforço
- [ ] Comandos prontos para toda recomendação executável via API
- [ ] Nenhum qualificador vago (significativo, bom, expressivo)

## Veto Conditions

Rejeitar e refazer se ANY for verdadeiro:
1. Algum insight sem "Isso significa..." — implicação de negócio é obrigatória
2. Recomendações sem prioridade atribuída — lista plana não é útil para decisão
