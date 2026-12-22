# Output Examples — Meta Ads Analysis Squad

## Exemplo 1: Relatório Completo de Performance Semanal

```
# Relatório Meta Ads — 30 Mar a 05 Abr 2026
**Conta:** NovaSpark B2B | **Período:** 7 dias | **Janela de atribuição:** 7-day click, 1-day view

---

## Resumo Executivo

- **ROAS semanal de 3,8x, acima da meta de 3,0x**, com investimento de R$ 4.200 gerando R$ 15.960 em receita. Este é o segundo mês consecutivo acima da meta, sustentado pelos 3 criativos do conjunto "Prova Social" lançados em março.
- **Initiate Checkout rate caiu de 18% para 11%** apesar do CTR estável em 2,1%. Isso significa que a landing page está perdendo intenção de compra já qualificada — o problema não é o criativo, é a página de destino.
- **Recomendação imediata:** Testar nova landing page com CTA acima da dobra e reduzir número de campos do formulário de 6 para 3. Impacto estimado: recuperação de 30–40% das checkouts perdidas.

---

## Métricas Principais

| Métrica              | Esta Semana | Semana Ant. | Variação | Benchmark Mercado | Status |
|---------------------|-------------|-------------|----------|-------------------|--------|
| Investimento (R$)   | 4.200       | 3.800       | +10,5%   | —                 | —      |
| Impressões          | 182.400     | 165.000     | +10,5%   | —                 | —      |
| CPM (R$)            | 23,02       | 23,03       | -0,04%   | R$ 18–28          | 🟢     |
| CTR                 | 2,1%        | 2,0%        | +5,0%    | 1,5%–2,5%         | 🟢     |
| CPC (R$)            | 1,10        | 1,15        | -4,3%    | R$ 0,80–1,50      | 🟢     |
| Cliques             | 3.822       | 3.304       | +15,7%   | —                 | —      |
| Initiate Checkout   | 421         | 595         | -29,2%   | —                 | 🔴     |
| IC Rate             | 11,0%       | 18,0%       | -38,9%   | 10%–20%           | 🟡     |
| Compras             | 63          | 58          | +8,6%    | —                 | 🟢     |
| Custo por Compra(R$)| 66,67       | 65,52       | +1,8%    | R$ 50–90          | 🟢     |
| Receita (R$)        | 15.960      | 14.848      | +7,5%    | —                 | —      |
| ROAS                | 3,8x        | 3,9x        | -2,6%    | 3,0x (meta)       | 🟢     |

---

## Análise de Funil

```
Impressões: 182.400
→ Cliques: 3.822 (CTR: 2,1%) ✅
→ Initiate Checkout: 421 (IC Rate: 11,0%) ⚠️ QUEDA DE 38,9%
→ Compras: 63 (CR de IC para Compra: 15,0%) ✅
→ ROAS: 3,8x ✅
```

**Ponto de ruptura identificado:** CTR → Initiate Checkout
O tráfego chegando à landing page é qualificado (CTR bom, CPC eficiente), mas está deixando de iniciar o checkout. Hipótese primária: mudança na página de destino ou problema de carregamento mobile.

---

## Análise de Criativos

| ID Criativo | Formato | Hook Rate | Hold Rate | CTR   | ROAS | Hook Score | Conv. Score |
|------------|---------|-----------|-----------|-------|------|------------|-------------|
| AD_001     | Vídeo   | 38%       | 19%       | 2,8%  | 4,5x | B          | A           |
| AD_002     | Vídeo   | 44%       | 22%       | 1,9%  | 3,1x | A          | B           |
| AD_003     | Estático| —         | —         | 1,6%  | 2,8x | —          | C           |
| AD_004     | Vídeo   | 18%       | 9%        | 0,9%  | 1,2x | D          | D           |

**Criativo Vencedor de Hook:** AD_002 (Hook Rate: 44%)
**Criativo Vencedor de Conversão:** AD_001 (ROAS: 4,5x, CTR: 2,8%)
**Variação Sugerida:** Hook do AD_002 + Body/CTA do AD_001

---

## Insights

1. **A landing page é o gargalo atual, não o criativo.** CTR subiu 5% enquanto Initiate Checkout caiu 38,9% — uma divergência severa que indica problema pós-clique. Verificar: (a) velocidade de carregamento mobile, (b) se houve alteração de código na semana, (c) exibição do formulário no Safari. Confiança: Alta — padrão consistente por 4 dias consecutivos.

2. **AD_002 tem o melhor hook do portfólio mas converte abaixo do AD_001.** Hook Rate de 44% (excelente) mas ROAS de 3,1x vs 4,5x do AD_001. Isso significa que o AD_002 captura atenção melhor mas o body/CTA do AD_001 converte mais. A implicação é que combinar o hook do AD_002 com o body do AD_001 deve produzir o melhor criativo do portfólio. Confiança: Média — recomenda-se teste de 7 dias para confirmar.

3. **AD_004 deve ser pausado imediatamente.** ROAS de 1,2x (abaixo do break-even estimado de 2,0x), Hook Rate de 18% (score D) por 9 dias consecutivos. Está consumindo orçamento sem retorno. Confiança: Alta — 9 dias de dados, padrão consistente.

---

## Recomendações Priorizadas

1. **Investigar e corrigir landing page — Prioridade: Alta | Confiança: Alta | Esforço: Médio**
   Reverter ou investigar qualquer alteração feita na landing page nos últimos 7 dias. Testar velocidade de carregamento mobile (meta: < 3s). Comparar taxa de saída por device. Impacto esperado: recuperar 150–200 Initiate Checkouts por semana.

2. **Criar variação AD_002_hook + AD_001_body — Prioridade: Alta | Confiança: Média | Esforço: Baixo**
   Produzir variação combinando os 3 primeiros segundos do AD_002 com o roteiro de body e CTA do AD_001. Lançar como AD_005 na próxima semana em campanha de teste. Impacto esperado: ROAS potencial de 4,5x–5,0x.

3. **Pausar AD_004 — Prioridade: Alta | Confiança: Alta | Esforço: Baixo**
   9 dias de ROAS < 1,5x com score D em hook e conversão. Liberar orçamento para AD_001 e AD_002. Ação imediata, < 5 minutos. Impacto esperado: melhora de 8–12% no ROAS médio da conta.

4. **Escalar AD_001 em 25% de budget — Prioridade: Média | Confiança: Alta | Esforço: Baixo**
   AD_001 com ROAS de 4,5x por 14 dias consecutivos, acima da meta de 3,0x. Aumentar budget do ad set em 25% (não mais que isso para preservar aprendizado). Impacto esperado: +8–15 compras por semana.

5. **Monitorar Frequency dos ad sets de escala — Prioridade: Média | Confiança: Alta | Esforço: Baixo**
   AD_001 e AD_002 estão com Frequency 2,8 e 3,1 respectivamente. Quando atingir 3,5+, preparar novos criativos para rotacionar. Prazo estimado: 10–14 dias.

---

## Variações de Criativos Sugeridas

| Variação | Hook (de) | Body/CTA (de) | Hipótese | Prioridade |
|----------|-----------|---------------|----------|------------|
| AD_005   | AD_002    | AD_001        | Melhor hook + melhor conversão | Alta |
| AD_006   | AD_002    | Novo texto: foco em ROI | Testar nova angle para público frio | Média |

---

## Metodologia
- **Período:** 30 Mar – 05 Abr 2026 (7 dias)
- **Fonte:** Meta Ads API — nível de anúncio (ad level)
- **Janela de atribuição:** 7-day click, 1-day view
- **Exclusões:** Campanhas com < 500 impressões excluídas da análise de criativos
- **Benchmarks:** AdAmigo.ai Meta Ads Benchmarks 2026, segmento SaaS B2B
```

---

## Exemplo 2: Análise de Criativo Pontual

```
# Análise de Criativo — AD_002 vs AD_001
**Data:** 2026-04-06 | **Período analisado:** 14 dias

## Comparação Direta

| Métrica         | AD_001 (Body forte) | AD_002 (Hook forte) | Vencedor |
|----------------|---------------------|---------------------|----------|
| Hook Rate      | 38%                 | 44%                 | AD_002   |
| Hold Rate      | 19%                 | 22%                 | AD_002   |
| ThruPlay Rate  | 6,2%                | 4,8%                | AD_001   |
| CTR            | 2,8%                | 1,9%                | AD_001   |
| CPC (R$)       | 0,89                | 1,21                | AD_001   |
| IC Rate        | 14,5%               | 11,2%               | AD_001   |
| ROAS           | 4,5x                | 3,1x                | AD_001   |

## Diagnóstico

**AD_002:** Excelente em capturar atenção (hook score A) mas perde no body — o espectador para de assistir antes do CTA, indicando que a narrativa do meio não mantém o interesse gerado pelo hook.

**AD_001:** Hook score B (bom, não excepcional) mas body score A — quem passa do hook converte muito melhor. ThruPlay de 6,2% sugere que o roteiro inteiro é coerente e convincente.

## Recomendação

Criar AD_005 com os primeiros 3 segundos do AD_002 e o body/CTA do AD_001.

**Hipótese:** Hook de AD_002 captura mais atenção (44% vs 38%) → body de AD_001 converte melhor (ROAS 4,5x) → combinação deve produzir ROAS estimado de 4,8x–5,5x.

**Confiança:** Média (hipótese fundamentada em dados de 14 dias; precisa de teste real de 7–14 dias para confirmar)
```
