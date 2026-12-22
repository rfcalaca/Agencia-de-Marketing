---
execution: inline
agent: renata-revisao
inputFile: squads/webdesigner/output/landing-page-url.md
outputFile: squads/webdesigner/output/review-report.md
---

# Step 10: Renata Revisão — QA & Review Final

## Context Loading

Load these files before executing:
- `squads/webdesigner/output/landing-page-url.md` — URL da LP publicada e relatório técnico do Fábio
- `squads/webdesigner/output/copy-landing-page.md` — copy aprovada para verificar fidelidade de implementação
- `squads/webdesigner/output/brief-completo.md` — brief do cliente para verificar alinhamento
- `squads/webdesigner/pipeline/data/quality-criteria.md` — critérios de qualidade oficiais do squad
- `squads/webdesigner/pipeline/data/output-examples.md` — exemplos de referência de qualidade

## Instructions

### Process

1. **Acesse a LP publicada** no URL do Firebase Hosting (do landing-page-url.md):
   - Abrir no browser (ou usar web_fetch para avaliar o conteúdo)
   - Ler a LP completa de cima a baixo, como um visitante real faria

2. **Avalie as 5 dimensões** do quality-criteria.md:
   - **UX & Estratégia (20%)**: objetivo de conversão claro, jornada coerente, CTA acima do fold
   - **Copy de Conversão (25%)**: headline em 3 segundos, sem jargão, CTAs com verbo+benefício, FAQ respondendo objeções reais
   - **UI Design (25%)**: consistência com design system, contraste WCAG AA, hierarquia visual, mobile-first
   - **Desenvolvimento Técnico (20%)**: formulário funcional, performance (LCP < 2.5s), responsividade, zero erros console
   - **Alinhamento com Brief (10%)**: tom de voz, identidade visual, diferenciais comunicados

3. **Verificar triggers de rejeição automática**:
   - [ ] Formulário não funcional → REJEIÇÃO automática
   - [ ] LCP > 4 segundos → REJEIÇÃO automática
   - [ ] Contraste abaixo de WCAG AA → REJEIÇÃO automática
   - [ ] Jargão corporativo em headline/subheadline → REJEIÇÃO automática
   - [ ] Múltiplos CTAs conflitantes → REJEIÇÃO automática

4. **Calcular veredicto**:
   - APROVADO: média geral ≥ 7/10 E nenhum critério abaixo de 4/10 E nenhum trigger ativo
   - APROVADO COM REVISÕES: média ≥ 7/10 com itens não-bloqueantes entre 4-6/10
   - REJEITADO: média < 7/10 OU qualquer trigger ativo OU qualquer critério crítico abaixo de 4/10

5. **Compilar feedback acionável**:
   - Para cada item abaixo de 10/10: identificar seção exata, elemento específico, instrução de correção
   - Separar BLOQUEANTE (impede aprovação) de SUGESTÃO (melhora sem bloquear)
   - Indicar qual agente é responsável por cada correção

6. **Entregar o review** no formato abaixo.

## Output Format

```markdown
# Review Report — [Nome do Cliente]
**Data:** [data]
**Ciclo:** [N/3]

---

## VEREDICTO: [APROVADO / APROVADO COM REVISÕES / REJEITADO]

### Triggers de Rejeição Automática
- [ ] Formulário não funcional
- [ ] LCP > 4 segundos
- [ ] Contraste abaixo WCAG AA
- [ ] Jargão em headline/subheadline
- [ ] CTAs conflitantes
*Nenhum ativo ✅ / [TRIGGER ATIVO: descrição] ❌*

---

## Tabela de Scores

| Dimensão | Peso | Score | Ponderado |
|---|---|---|---|
| UX & Estratégia | 20% | X/10 | X.X |
| Copy de Conversão | 25% | X/10 | X.X |
| UI Design | 25% | X/10 | X.X |
| Desenvolvimento Técnico | 20% | X/10 | X.X |
| Alinhamento com Brief | 10% | X/10 | X.X |
| **MÉDIA GERAL** | 100% | | **X.X/10** |

---

## Feedback Detalhado

### UX & Estratégia — [X/10]
[Justificativa específica com referência a elementos concretos da LP]

**BLOQUEANTE:** [item] → [instrução de correção] — Responsável: [agente]
**SUGESTÃO:** [item] → [instrução]

### Copy de Conversão — [X/10]
...

### UI Design — [X/10]
...

### Desenvolvimento Técnico — [X/10]
...

### Alinhamento com Brief — [X/10]
...

---

## Ações Requeridas para Aprovação
*(apenas se REJEITADO ou APROVADO COM REVISÕES)*

1. [Ação específica] — Responsável: [agente]
2. [Ação específica] — Responsável: [agente]

## Sugestões (não-bloqueantes)
1. [Sugestão]
2. [Sugestão]
```

## Output Example

```markdown
# Review Report — TechFlow CRM
**Data:** 27/04/2026
**Ciclo:** 1/3

---

## VEREDICTO: APROVADO COM REVISÕES

### Triggers de Rejeição Automática
- [x] Formulário funcional ✅
- [x] LCP < 4 segundos ✅ (1.8s)
- [x] Contraste WCAG AA ✅
- [x] Sem jargão em headline ✅
- [x] CTA único por objetivo ✅
Nenhum trigger ativo ✅

---

## Tabela de Scores

| Dimensão | Peso | Score | Ponderado |
|---|---|---|---|
| UX & Estratégia | 20% | 9/10 | 1.8 |
| Copy de Conversão | 25% | 8/10 | 2.0 |
| UI Design | 25% | 9/10 | 2.25 |
| Desenvolvimento Técnico | 20% | 9/10 | 1.8 |
| Alinhamento com Brief | 10% | 10/10 | 1.0 |
| **MÉDIA GERAL** | | | **8.85/10** |

---

## Feedback Detalhado

### Copy de Conversão — 8/10
Headline clara em 3 segundos, zero jargão, FAQ com as 5 objeções corretas. Dedução: bullet "latência zero na sincronização" (seção Como Funciona) usa jargão técnico fora do vocabulário do público.

### UI Design — 9/10
Design system aplicado consistentemente, WCAG AA em todos elementos. Dedução: espaçamento entre depoimentos no mobile está em 8px — revisar para 16px.

---

## Ações Requeridas

### 🔴 Bloqueantes
*(nenhuma)*

### 🟡 Sugestões
1. Trocar "latência zero na sincronização" por "dados sempre atualizados em tempo real" — **Responsável:** Clara (copy-landing-page.md) + Fábio (implementação)
2. Aumentar `gap` entre `.testimonial-card` de 8px para 16px no CSS mobile — **Responsável:** Fábio
```

## Veto Conditions

Reject and redo if ANY are true:
1. Review entregue sem tabela de scores por dimensão
2. Veredicto não está declarado explicitamente no topo do documento
3. Algum item de feedback não tem instrução de correção específica (apenas "melhorar X")

## Quality Criteria

- [ ] Veredicto explícito no topo (APROVADO / APROVADO COM REVISÕES / REJEITADO)
- [ ] Todos os 5 triggers de rejeição verificados e documentados
- [ ] Tabela de scores com justificativa para cada dimensão
- [ ] Feedback bloqueante separado de sugestões
- [ ] Responsável por cada ação de correção identificado
- [ ] Número do ciclo de revisão documentado
