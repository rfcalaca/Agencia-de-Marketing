---
execution: inline
agent: vera-veredito
inputFile: squads/espiao-meta-ads/output/estrategia-contraataque.md
outputFile: squads/espiao-meta-ads/output/relatorio-final.md
---

# Step 06: Revisão Final e Relatório Consolidado

## Context Loading

Carregue estes arquivos antes de executar:
- `squads/espiao-meta-ads/output/analise-criativos.md` — análise dos criativos
- `squads/espiao-meta-ads/output/estrategia-contraataque.md` — estratégia de contra-ataque
- `squads/espiao-meta-ads/pipeline/data/quality-criteria.md` — critérios de qualidade
- `squads/espiao-meta-ads/pipeline/data/anti-patterns.md` — anti-padrões de análise competitiva
- `_opensquad/_memory/company.md` — perfil de Wil

## Instructions

### Process

1. **Valide a análise de criativos**: verifique se os hooks, copies e padrões são baseados em dados reais (não inventados), se os ângulos psicológicos estão corretos, e se as limitações foram documentadas.

2. **Valide a estratégia de contra-ataque**: verifique se:
   - As adaptações são coerentes com o tom de voz de Wil (acessível, inspirador, técnico-prático)
   - As 5 ideias de anúncio são acionáveis (não apenas conceituais)
   - Os gaps de oportunidade são reais (não especulativos) dado os dados coletados
   - A prioridade de teste faz sentido estratégico

3. **Identifique falhas ou inconsistências**: se houver informação contraditória entre a análise e a estratégia, sinalize e resolva.

4. **Gere o relatório consolidado**: una análise + estratégia em um relatório executivo único, limpo e pronto para Wil usar.

5. **Emita o veredicto final**: APROVADO ou REJEITAR (com feedback específico para o agente responsável).

## Output Format

```markdown
# Relatório de Inteligência Competitiva
Concorrente: <nome>
Data: <YYYY-MM-DD>
Status: ✅ APROVADO | ❌ REJEITAR

---

## Sumário Executivo

<3-5 frases resumindo os achados mais importantes e a recomendação central>

---

## Parte 1: O Que o Concorrente Está Fazendo

### Padrão de Criativos
<resumo dos hooks, copies e formatos — condensado da análise>

### Estratégia Subjacente
<qual a estratégia de funil aparente do concorrente>

---

## Parte 2: O Que Wil Deve Fazer

### Adaptar
<lista das adaptações validadas>

### Evitar
<lista dos elementos a evitar>

### Oportunidades
<lista dos gaps validados>

---

## Parte 3: Plano de Ação — 5 Anúncios Prioritários

<as 5 ideias de anúncio validadas, com ordem de prioridade de teste>

---

## Veredicto de Qualidade

| Critério | Status | Nota |
|----------|--------|------|
| Dados baseados em scraping real | ✅/⚠️ | <nota> |
| Adaptações coerentes com tom de Wil | ✅/⚠️ | <nota> |
| Ideias de anúncio acionáveis | ✅/⚠️ | <nota> |
| Gaps de oportunidade fundamentados | ✅/⚠️ | <nota> |

**Veredicto:** APROVADO / REJEITAR — <razão>
```

## Output Example

```markdown
# Relatório de Inteligência Competitiva
Concorrente: Pedro Sobral
Data: 2026-05-02
Status: ✅ APROVADO

---

## Sumário Executivo

Pedro Sobral domina o nicho de gestores de tráfego com vídeos curtos (15-30s), hooks de dor profissional e CTAs suaves. Nenhum dos 10 ads analisados menciona IA — gap estratégico direto para Wil. A recomendação principal é entrar com "IA para gestores de tráfego" como posicionamento diferenciado, testando primeiro o formato screen recording (inexistente no portfólio do concorrente).

---

## Parte 1: O Que o Concorrente Está Fazendo

### Padrão de Criativos
Hooks de dor profissional com número específico (ex: "reduza CPL em 40%"). Vídeos talking head 15-30s. CTAs suaves sem vender diretamente. Tom de "colega que descobriu algo" — autoridade casual.

### Estratégia Subjacente
Topo de funil educacional para capturar leads de gestores insatisfeitos. Funil de nurturing via conteúdo antes de oferecer produto pago. Não há ads de remarketing visíveis — tudo awareness/consideração.

---

## Parte 2: O Que Wil Deve Fazer

### Adaptar
- Hooks com número específico (mas referenciando resultado de IA, não de tráfego tradicional)
- Vídeos curtos 15-20s no topo de funil
- CTAs suaves com acesso a conteúdo, não venda direta

### Evitar
- Promessas de "método exclusivo" ou "segredo"
- Ads longos (>40s) no topo de funil
- Linguagem técnica de tráfego sem contexto de IA

### Oportunidades
- Screen recording de IA em ação — zero concorrência visual
- Público tech-first (devs, gestores que usam ferramentas modernas)
- Ângulo de comparação "antes vs depois com IA"

---

## Parte 3: Plano de Ação — 5 Anúncios Prioritários

1. 🔴 "Botei o Claude para analisar meus ads — olha o que aconteceu" (screen recording, 20s)
2. 🔴 "Gestores que não usam IA estão pagando mais por resultado" (talking head, 15s)
3. 🟡 "3 prompts de IA que uso toda semana para otimizar campanhas" (carrossel educacional)
4. 🟡 "Comparei: gestão manual vs IA no Meta Ads. Os números são estes" (screen recording, 30s)
5. 🟢 "Por que o Claude virou meu analista de tráfego número 1" (talking head, 25s, storytelling)

---

## Veredicto de Qualidade

| Critério | Status | Nota |
|----------|--------|------|
| Dados baseados em scraping real | ✅ | 10 ads reais analisados |
| Adaptações coerentes com tom de Wil | ✅ | Tom acessível preservado |
| Ideias de anúncio acionáveis | ✅ | Hooks e formatos específicos |
| Gaps de oportunidade fundamentados | ✅ | IA ausente em 100% dos ads do concorrente |

**Veredicto:** APROVADO — relatório pronto para uso imediato.
```

## Veto Conditions

Rejeitar e refazer se:
1. O relatório final não contiver os 5 anúncios prioritários com hooks específicos (não genéricos)
2. O veredicto for APROVADO mas a seção de qualidade contiver mais de 1 item com ⚠️

## Quality Criteria

- [ ] Sumário executivo em ≤5 frases com a recomendação central clara
- [ ] Relatório consolida análise + estratégia sem repetições desnecessárias
- [ ] 5 anúncios priorizados com emoji de prioridade (🔴 🟡 🟢)
- [ ] Tabela de veredicto de qualidade preenchida com status real
- [ ] Arquivo salvo em squads/espiao-meta-ads/output/relatorio-final.md
