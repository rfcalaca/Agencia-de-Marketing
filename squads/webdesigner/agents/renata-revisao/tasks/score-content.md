---
task: "Score Content"
order: 1
input: |
  - landing_page_url: URL da LP em produção (landing-page-url.md)
  - copy_final: copy-landing-page.md para verificar fidelidade de implementação
  - brief_completo: brief-completo.md para verificar alinhamento
  - quality_criteria: pipeline/data/quality-criteria.md
output: |
  - scores: Tabela de scores por dimensão com justificativas específicas
---

# Score Content

Avalia a LP publicada em cada uma das 5 dimensões do quality-criteria.md com scores individuais e justificativas específicas por elemento.

## Process

1. **Acesse a LP** no URL de produção (web_fetch do URL ou Playwright):
   - Ler a LP completa do início ao fim como um visitante real
   - Anotar impressão inicial (headline em 3 segundos? CTA visível imediatamente?)

2. **Verifique os triggers de rejeição automática PRIMEIRO**:
   - Formulário funcional: testar submit com dados de teste (nome + email fake)
   - LCP: verificar no relatório do Fábio ou estimar via timing de carregamento
   - Contraste: verificar visualmente texto sobre backgrounds
   - Jargão na headline: ler headline e subheadline — há "inovador", "robusto", "solução"?
   - CTAs conflitantes: contar CTAs no fold — há mais de um objetivo de conversão?

3. **Score cada dimensão** (1-10) com justificativa específica:
   - **UX & Estratégia (20%)**: objetivo de conversão claro, jornada coerente, CTA acima do fold
   - **Copy de Conversão (25%)**: headline 3 segundos, sem jargão, CTA com verbo+benefício, FAQ com objeções reais
   - **UI Design (25%)**: consistência com design system, contraste WCAG AA, hierarquia visual
   - **Desenvolvimento Técnico (20%)**: formulário funcional, LCP, responsividade, zero erros console
   - **Alinhamento com Brief (10%)**: tom, identidade visual, diferenciais comunicados

4. **Calcule o veredicto**:
   - Média ponderada de todos os scores
   - APROVADO: ≥ 7.0 E nenhum critério < 4 E nenhum trigger ativo
   - APROVADO COM REVISÕES: ≥ 7.0 com itens não-críticos entre 4-6
   - REJEITADO: < 7.0 OU qualquer trigger ativo OU critério crítico < 4

## Output Format

```yaml
triggers_rejeicao:
  formulario_funcional: true | false
  lcp_abaixo_4s: true | false
  contraste_wcag_aa: true | false
  sem_jargao_headline: true | false
  cta_unico: true | false
algum_trigger_ativo: true | false

scores:
  ux_estrategia:
    score: X
    justificativa: "..."
  copy_conversao:
    score: X
    justificativa: "..."
  ui_design:
    score: X
    justificativa: "..."
  desenvolvimento_tecnico:
    score: X
    justificativa: "..."
  alinhamento_brief:
    score: X
    justificativa: "..."

media_ponderada: X.X
veredicto_preliminar: "APROVADO | APROVADO_COM_REVISOES | REJEITADO"
```

## Output Example

```yaml
triggers_rejeicao:
  formulario_funcional: true  # testado com dados reais — submit confirmado
  lcp_abaixo_4s: true         # relatório Fábio: LCP 1.8s
  contraste_wcag_aa: true     # verificado visualmente — text/bg = 16.1:1
  sem_jargao_headline: true   # headline "Seu time perde vendas por falta de follow-up" — nenhum jargão
  cta_unico: true             # único CTA primário no fold — "Iniciar meu trial gratuito"
algum_trigger_ativo: false

scores:
  ux_estrategia:
    score: 9
    justificativa: "Objetivo único claro (trial), CTA acima do fold confirmado em 375px, jornada PAS coerente do início ao fim. Dedução de 1 ponto: logo na nav sem alt text — pode confundir leitores de tela."
  copy_conversao:
    score: 8
    justificativa: "Headline compreensível em 3 segundos, zero jargão, FAQ responde as 5 objeções do brief. Dedução de 2 pontos: seção de features usa linguagem levemente técnica em 1 bullet ('latência zero na sincronização') — revisar para linguagem do público."
  ui_design:
    score: 9
    justificativa: "Design system consistente aplicado, contraste WCAG AA em todos os elementos. Dedução de 1 ponto: espaçamento entre depoimentos no mobile está em 8px (xs) — aumentar para 16px (sm) para melhor legibilidade."
  desenvolvimento_tecnico:
    score: 9
    justificativa: "LCP 1.8s, zero erros de console, formulário testado e funcional no Firestore. Dedução de 1 ponto: imagem do depoimento 3 ainda em PNG (150KB) — converter para WebP."
  alinhamento_brief:
    score: 10
    justificativa: "Identidade visual TechFlow respeitada, tom direto e orientado a ROI conforme brief, diferencial do WhatsApp comunicado claramente."

media_ponderada: 8.85
veredicto_preliminar: "APROVADO"
```

## Quality Criteria

- [ ] Todos os 5 triggers de rejeição verificados (não apenas declarados)
- [ ] Scores para todas as 5 dimensões com justificativa específica (não genérica)
- [ ] Veredicto preliminar calculado com média ponderada

## Veto Conditions

Reject and redo if ANY are true:
1. Trigger de rejeição não verificado — declarado sem teste real (ex: "formulário parece funcionar")
2. Alguma dimensão sem justificativa específica (ex: apenas "bom design")
