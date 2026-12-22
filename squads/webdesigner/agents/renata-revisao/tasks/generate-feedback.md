---
task: "Generate Feedback"
order: 2
input: |
  - scores: Output da task score-content.md
  - output_examples: pipeline/data/output-examples.md para comparação de qualidade
output: |
  - review_report: Relatório completo de review com veredicto, scores e feedback acionável
---

# Generate Feedback

Transforma os scores em feedback estruturado e acionável — identifica exatamente o que precisa ser corrigido, qual agente é responsável, e emite o veredicto final.

## Process

1. Leia os scores da task score-content.md e o veredicto preliminar
2. Para cada dimensão com score < 10: identificar elementos específicos que causaram dedução
   - Não usar "melhorar o design" — usar "Aumentar o padding entre a headline e o CTA de 16px para 24px (Davi Design — design-system.md)"
   - Identificar o elemento exato (seção, parágrafo, componente), a dimensão do problema, e a instrução de correção
3. Separar cada item de feedback como BLOQUEANTE (impede aprovação) ou SUGESTÃO (melhora sem bloquear)
4. Assignar responsável por cada item bloqueante: Bruno (brief), Clara (copy), Davi (design), Fábio (dev)
5. Emitir veredicto final e compilar o review-report.md completo

## Output Format

```markdown
# Review Report — [Nome do Cliente]
**Data:** [DD/MM/AAAA]
**Ciclo:** [N/3]
**Revisor:** Renata Revisão

---

## VEREDICTO: [APROVADO | APROVADO COM REVISÕES | REJEITADO]

### Triggers de Rejeição Automática
- [x/✗] Formulário funcional
- [x/✗] LCP < 4 segundos
- [x/✗] Contraste WCAG AA
- [x/✗] Sem jargão em headline/subheadline
- [x/✗] CTA único por objetivo

---

## Tabela de Scores

| Dimensão | Peso | Score | Ponderado |
|---|---|---|---|
| UX & Estratégia | 20% | X/10 | X.X |
| Copy de Conversão | 25% | X/10 | X.X |
| UI Design | 25% | X/10 | X.X |
| Desenvolvimento Técnico | 20% | X/10 | X.X |
| Alinhamento com Brief | 10% | X/10 | X.X |
| **MÉDIA GERAL** | | | **X.X/10** |

---

## Feedback Detalhado

### UX & Estratégia — [X/10]
[Justificativa específica]

### Copy de Conversão — [X/10]
[Justificativa específica]

### UI Design — [X/10]
[Justificativa específica]

### Desenvolvimento Técnico — [X/10]
[Justificativa específica]

### Alinhamento com Brief — [X/10]
[Justificativa específica]

---

## Ações Requeridas *(se REJEITADO ou APROVADO COM REVISÕES)*

### 🔴 Bloqueantes (devem ser corrigidas antes de re-review)
1. [Ação específica] — **Responsável:** [Agente]
2. [Ação específica] — **Responsável:** [Agente]

### 🟡 Sugestões (melhoram qualidade, não bloqueiam)
1. [Sugestão específica]
2. [Sugestão específica]
```

## Output Example

```markdown
# Review Report — TechFlow CRM
**Data:** 27/04/2026
**Ciclo:** 1/3
**Revisor:** Renata Revisão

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
A headline é clara em 3 segundos, zero jargão, FAQ responde as 5 objeções. Dedução: na seção "Como funciona", o bullet "latência zero na sincronização" usa jargão técnico que o público-alvo (gestores comerciais) não usa — substituir por "seus dados sempre atualizados, em tempo real".

### UI Design — 9/10
Design system aplicado consistentemente. Dedução: espaçamento entre depoimentos no mobile está em 8px — insuficiente para leitura confortável. Aumentar para 16px (token sm do design system).

---

## Ações Requeridas

### 🔴 Bloqueantes
*(nenhuma — veredicto APROVADO COM REVISÕES)*

### 🟡 Sugestões
1. Trocar "latência zero na sincronização" por "seus dados sempre atualizados, em tempo real" — **Responsável:** Clara (copy-landing-page.md, seção "Como funciona", bullet 2) + Fábio (implementar no HTML)
2. Aumentar `gap` entre `.testimonial-card` de `8px` para `16px` no CSS mobile — **Responsável:** Fábio (develop-landing.md)
```

## Quality Criteria

- [ ] Veredicto explícito no topo (primeira linha do documento)
- [ ] Tabela de scores com todos os 5 pesos e média ponderada calculada
- [ ] Feedback bloqueante separado de sugestões com símbolo claro
- [ ] Responsável por cada item bloqueante identificado (agente específico)
- [ ] Nenhum item de feedback vago ("melhorar X") — todos têm instrução específica

## Veto Conditions

Reject and redo if ANY are true:
1. Veredicto não está na primeira linha do documento
2. Algum item bloqueante sem responsável identificado
3. Feedback contém directives vagas sem instrução específica ("melhorar o design", "revisar a copy")
