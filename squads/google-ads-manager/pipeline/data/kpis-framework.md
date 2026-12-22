# Framework de Análise de Campanhas Google Ads

## Hierarquia de Análise (Top-Down)

```
Conta
  └── Campanha
        └── Grupo de Anúncios
              └── Anúncio
                    └── Palavra-chave
```

Sempre analisar de cima para baixo: identificar o nível onde o problema está antes de aprofundar.

## Métricas por Nível

### Nível Conta
- Total spend vs budget mensal
- Conversões totais vs meta
- ROAS geral da conta
- Impression Share geral
- Anomalias globais (picos/quedas)

### Nível Campanha
- Spend vs budget alocado
- ROAS / CPA por campanha
- CTR por campanha
- Quality Score médio
- Status (ENABLED/PAUSED/REMOVED)
- Tipo de campanha (SEARCH/DISPLAY/SHOPPING/PERFORMANCE_MAX/VIDEO)

### Nível Grupo de Anúncios
- CTR
- CPC médio
- Impressões vs cliques
- Taxa de conversão
- Quality Score médio dos termos

### Nível Palavra-chave
- Impressões, Cliques, CTR
- CPC, Custo total
- Conversões, Taxa de conversão
- Quality Score (1–10)
- Match type (EXACT/PHRASE/BROAD)
- Search Terms que ativaram a keyword

## Processo de Análise em 6 Passos

### Passo 1 — Panorama Geral
- Total investido no período vs total investido no período anterior
- Total de conversões no período vs período anterior
- ROAS geral: está acima/abaixo do target do anunciante?
- Identificar campanhas com status diferente do esperado (pausada sem saber, etc.)

### Passo 2 — Identificação de Campanhas Críticas
- Listar campanhas com ROAS < 200% (ou abaixo do target definido)
- Listar campanhas com CPA > limite definido
- Listar campanhas com CTR < 1.5% (Search)
- Listar campanhas com queda > 25% em conversões

### Passo 3 — Diagnóstico por Campanha Problemática
Para cada campanha crítica:
1. Verificar Impression Share: perdas por budget ou qualidade?
2. Verificar Quality Score médio: está abaixo de 6?
3. Verificar Search Terms: termos irrelevantes consumindo budget?
4. Verificar landing page: taxa de conversão < 2% indica problema de landing
5. Verificar lances: está usando Smart Bidding? Suficiente de dados?

### Passo 4 — Identificação de Oportunidades
- Campanhas com ROAS > 600%: aumentar budget (pode escalar)
- Keywords com QS > 8 e CTR alto: expandir grupo de anúncios
- Campanhas com IS > 80%: otimizar qualidade (não mais orçamento)
- Campanhas com IS < 40% por budget: avaliar aumento de investimento

### Passo 5 — Priorização de Sugestões
Usar matriz Impacto × Esforço:
- **P1 — Urgente**: impacto alto + esforço baixo (ex: pausar campanha sangrando, adicionar negativas)
- **P2 — Importante**: impacto alto + esforço médio (ex: restruturar grupos de anúncios)
- **P3 — Incremento**: impacto médio + esforço baixo (ex: ajustar lances por dispositivo)
- **P4 — Backlog**: impacto baixo ou esforço alto (ex: criar novas variações de anúncio)

### Passo 6 — Compilação do Relatório
- Executive Summary: 3 bullets máximo (spend, resultado, ação principal)
- Tabela de campanhas com status colorido
- Insights: 4–6 descobertas com "o que significa para o negócio"
- Sugestões: 3–5 ações priorizadas com impacto estimado
- Comandos executáveis: lista de comandos prontos para executar via Carlos Comandos

## Triggers de Alerta Automático

| Evento | Nível | Ação Recomendada |
|--------|-------|-----------------|
| Spend diário > 120% do budget diário médio | CRÍTICO | Verificar pacing, ajustar budget |
| Conversões caem > 25% dia-a-dia | CRÍTICO | Verificar tracking, landing page |
| CTR cai > 25% em campanha ativa | ALERTA | Revisar anúncios, verificar concorrência |
| CPA ultrapassa 2x o target | CRÍTICO | Pausar, revisar targeting |
| Quality Score < 4 em keyword com alto gasto | ALERTA | Revisar ad relevance e landing page |
| Campanha gasta sem conversões (> 3x CPA target) | CRÍTICO | Pausar até revisão |
| IS < 30% por budget em campanha de alta performance | OPORTUNIDADE | Aumentar orçamento |

## Formato de Saída do Relatório

### Relatório Executivo (Telegram)
```
📊 *Google Ads — [CONTA] — [DATA]*

💰 Gasto: R$ X.XXX | Meta: R$ X.XXX ([X]% do budget)
🎯 Conversões: XX ([±X]% vs semana anterior)
📈 ROAS: X.Xx | CPA: R$ XX,XX

🔴 CRÍTICO: [1 alerta principal]
🟡 ATENÇÃO: [1 alerta secundário]
✅ DESTAQUE: [1 campanha performando bem]

Top 3 Ações Recomendadas:
1. [Ação com impacto estimado]
2. [Ação com impacto estimado]
3. [Ação com impacto estimado]

🔗 Dashboard completa: http://localhost:3737
```

### Relatório Completo (Dashboard/Arquivo)
- Seção 1: Executive Summary (3 bullets)
- Seção 2: Tabela de Campanhas (todas as campanhas com status)
- Seção 3: Análise por Campanha (detalhamento das críticas e destaques)
- Seção 4: Keywords em Destaque (top performers + piores)
- Seção 5: Insights (4–6 com implicação de negócio)
- Seção 6: Sugestões Priorizadas (3–5 ações com P1/P2/P3)
- Seção 7: Comandos Prontos para Executar
- Seção 8: Metodologia (período, contas analisadas, exclusões)
