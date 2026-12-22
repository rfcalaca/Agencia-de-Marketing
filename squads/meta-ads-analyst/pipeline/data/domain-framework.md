# Domain Framework — Gestão de Tráfego Meta Ads
## Framework Operacional para Análise de Campanhas

---

## Framework Principal: CAIR (Coletar → Analisar → Interpretar → Recomendar)

### Fase 1 — COLETAR
Extrair dados brutos da Meta Ads API para o período selecionado.

**Dados obrigatórios por campanha:**
- Investimento total (spend)
- Impressões, Alcance, Frequência
- CPM, CPC, CTR
- Cliques, Outbound Clicks
- Initiate Checkout (volume e custo)
- Compras / Purchases (volume, valor e custo)
- ROAS (website_purchase_roas)
- Métricas de vídeo (se aplicável): Hook Rate, Hold Rate, ThruPlay

**Granularidade:**
- Nível de conta → visão geral
- Nível de campanha → por objetivo
- Nível de ad set → por audiência
- Nível de anúncio → por criativo (mais granular)

---

### Fase 2 — ANALISAR
Processar os dados coletados aplicando benchmarks e comparações.

**2.1 Análise de Funil**
```
CPM (visibilidade) → CTR (criativo/audiência) → CPC (custo por clique)
→ Initiate Checkout Rate → Purchase Rate → ROAS
```

**2.2 Benchmarking Triplo (obrigatório)**
Para cada métrica principal, comparar contra:
1. **Período anterior** (WoW ou MoM)
2. **Benchmark de mercado** (referências do research-brief.md)
3. **Meta interna** (target de ROAS, CPA do cliente)

**2.3 Classificação de Saúde por Métrica**
| Status       | Critério                                              |
|-------------|-------------------------------------------------------|
| 🟢 Saudável  | Acima do benchmark de mercado E acima do período ant. |
| 🟡 Atenção   | -10% a -25% vs período anterior OU abaixo do benchmark |
| 🔴 Crítico   | Abaixo de -25% vs período anterior OU ROAS < 1x       |
| 🔍 Investigar | Acima +50% do target (possível erro ou evento único)   |

---

### Fase 3 — INTERPRETAR
Transformar padrões em insights de negócio acionáveis.

**Estrutura obrigatória de insight:**
1. **O que aconteceu**: dados específicos, direção e magnitude
2. **Por que importa**: implicação de negócio ("Isso significa que...")
3. **O que sugere**: hipótese ou direção de ação

**Regras de interpretação:**
- Nunca apresentar número sem contexto comparativo
- Máximo 4–6 insights por relatório (mais que isso dilui o foco)
- Todo insight deve ter nível de confiança: Alta / Média / Baixa
- Correlação ≠ causalidade — usar "correlaciona com", não "causou"

---

### Fase 4 — RECOMENDAR
Gerar ações priorizadas com contexto de execução.

**Estrutura obrigatória de recomendação:**
- **Ação**: diretiva clara e específica
- **Impacto esperado**: resultado quantificado quando possível
- **Nível de confiança**: Alta / Média / Baixa
- **Esforço de implementação**: Baixo (<2h) / Médio (2–8h) / Alto (8h+)
- **Prioridade**: Alta / Média / Baixa (baseada em Impacto × Confiança)

**Regra de prioridade:**
- Impacto Alto + Confiança Alta = Prioridade Alta
- Impacto Alto + Confiança Baixa = Prioridade Média (precisa de mais dados)
- Impacto Baixo (qualquer confiança) = Prioridade Baixa

**Máximo 5 recomendações por relatório, ordenadas por prioridade.**

---

## Framework de Análise de Criativos

### Método: Hook-Body-Conversion Matrix

**Passo 1 — Scoring de Hooks (para vídeos)**
| Score | Hook Rate | Classificação |
|-------|-----------|---------------|
| A     | > 40%     | Excelente     |
| B     | 30%–40%   | Bom           |
| C     | 20%–30%   | Médio         |
| D     | < 20%     | Fraco         |

**Passo 2 — Scoring de Body Copy**
| Score | CTR       | Classificação |
|-------|-----------|---------------|
| A     | > 2,5%    | Excelente     |
| B     | 1,5%–2,5% | Bom           |
| C     | 0,8%–1,5% | Médio         |
| D     | < 0,8%    | Fraco         |

**Passo 3 — Scoring de Conversão**
| Score | ROAS vs Meta | Classificação |
|-------|-------------|---------------|
| A     | > 150% da meta | Vencedor   |
| B     | 100%–150%   | Saudável      |
| C     | 70%–100%    | Marginal      |
| D     | < 70%       | Perdedor      |

**Passo 4 — Identificar Combinação Vencedora**
- Criativo com melhor Hook Score (ex: Hook Rate mais alto)
- Criativo com melhor Body Score (ex: CTR mais alto)
- Sugerir variação: body do criativo B + hook do criativo A

---

## Estrutura do Relatório Final

```
# Relatório Meta Ads — [Período]

## Resumo Executivo (3 bullets)
## Tabela de Métricas Principais
## Análise de Funil
## Análise de Criativos
## Top 3 Criativos por Performance
## Bottom 3 Criativos (por oportunidade)
## Insights (máx. 6, com nível de confiança)
## Recomendações Priorizadas (máx. 5)
## Variações Sugeridas de Criativos
## Metodologia
```
