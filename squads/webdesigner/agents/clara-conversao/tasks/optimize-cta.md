---
task: "Optimize CTAs"
order: 3
input: |
  - copy_draft: Output da task write-sections.md
  - brief_completo: Objetivo de conversão e público do brief
output: |
  - copy_final: Copy completa e finalizada com CTAs otimizados e copy-landing-page.md
---

# Optimize CTAs

Finaliza todos os CTAs da LP com verbo de ação + benefício, garante distribuição de prova social e entrega a copy final completa para aprovação.

## Process

1. Leia o copy_draft (write-sections.md output) e identifique todos os pontos de CTA (hero, meio de página, CTA final)
2. Para cada CTA, aplicar a fórmula: **Verbo de ação + Benefício específico** (+ nota de redução de fricção opcional)
   - Exemplos bons: "Iniciar meu trial gratuito de 14 dias →", "Criar minha conta agora — sem cartão de crédito", "Agendar meu diagnóstico grátis →"
   - Exemplos ruins: "Enviar", "Registrar", "Clique aqui", "Saiba mais"
3. Verifique a distribuição de prova social: deve aparecer em pelo menos 3 seções diferentes da LP — se concentrada, distribuir
4. Verifique a leitura em voz alta de toda a copy: ler internamente e marcar qualquer trecho que "tropeça" — reescrever
5. Compilar a copy final completa no formato do output step-04 e salvar como copy-landing-page.md

## Output Format

```markdown
# Copy da Landing Page — [Nome do Cliente]

## Metadados
- **Framework:** [PAS / AIDA]
- **CTA principal:** [texto exato do CTA principal]
- **Ciclo de revisão:** [N/3]
- **Verificação de jargão:** ✅ Nenhum encontrado
- **Verificação de CTA:** ✅ Todos têm verbo+benefício
- **Prova social:** ✅ Distribuída em [N] seções

## [Copy completa de todas as seções com CTAs finalizados]
```

## Output Example

```markdown
# Copy da Landing Page — TechFlow CRM

## Metadados
- **Framework:** PAS
- **CTA principal:** "Iniciar meu trial gratuito de 14 dias →"
- **Ciclo de revisão:** 1/3
- **Verificação de jargão:** ✅ Nenhum encontrado
- **Verificação de CTA:** ✅ Todos têm verbo+benefício
- **Prova social:** ✅ Distribuída em 4 seções (hero, prova imediata, features, depoimentos)

## Headlines (2 variantes)

### Variante A (Recomendada)
**Headline:** Seu time perde vendas por falta de follow-up. Isso acaba hoje.
**Subheadline:** O TechFlow automatiza cada follow-up no WhatsApp para que nenhum lead quente esfrie por esquecimento.
**CTA:** Iniciar meu trial gratuito de 14 dias →
*Sem cartão de crédito. Cancele quando quiser.*

### Variante B
**Headline:** 73% dos leads fecham no 5º contato. Seu time chega até o 2º.
**Subheadline:** O TechFlow faz os follow-ups que seu time esquece — transformando leads parados em vendas fechadas.
**CTA:** Iniciar meu trial gratuito de 14 dias →

---

[... copy completa de todas as seções ...]

### CTA Final
**Headline:** Chega de perder venda por esquecimento.
**CTA:** Iniciar meu trial gratuito de 14 dias →
*14 dias grátis. Sem cartão de crédito. Cancele quando quiser.*
```

## Quality Criteria

- [ ] Todos os CTAs têm verbo de ação + benefício (nenhum "Enviar", "Registrar" ou "Saiba mais" isolado)
- [ ] Prova social distribuída em mínimo 3 seções diferentes
- [ ] Copy finalizada e completa (não rascunho) pronta para entrega ao Davi Design
- [ ] Verificação de jargão e CTA declarada no metadados
- [ ] CTA principal replicado no hero E no CTA final da LP

## Veto Conditions

Reject and redo if ANY are true:
1. Algum CTA sem verbo de ação (ex: apenas "Enviar" ou "Registrar")
2. Copy entregue como rascunho incompleto — todas as seções devem estar finalizadas
