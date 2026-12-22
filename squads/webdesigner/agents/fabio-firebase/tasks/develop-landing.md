---
task: "Develop Landing Page"
order: 2
input: |
  - project_ready: Setup verificado (setup-project.md output)
  - copy_final: copy-landing-page.md com todo o texto aprovado
  - design_system_md: design-system.md com cores, tipografia e espaçamento
output: |
  - landing_developed: LP desenvolvida com copy, formulário e performance otimizada
---

# Develop Landing Page

Implementa a copy aprovada no workspace do Firebase Studio, desenvolve o formulário de conversão, otimiza performance e testa responsividade nos 3 breakpoints.

## Process

1. **Implemente a copy** usando o Gemini do Firebase Studio:
   - Substituir todo texto placeholder pela copy real da Clara (copy-landing-page.md)
   - Garantir que a variante de headline aprovada está implementada
   - Implementar todos os elementos: headlines, subheadlines, bullets, depoimentos, FAQ (accordion), CTAs
   - Usar o design system (cores hex, fontes, espaçamentos) do Davi para consistência

2. **Desenvolva o formulário de conversão**:
   - Campos conforme brief: mínimo nome + email; máximo 3 campos no fold
   - Validações client-side: campos obrigatórios, formato de email válido
   - Integração: conectar ao Firebase Firestore (coleção "leads-{nome-cliente}") OU webhook externo se especificado no brief
   - Mensagem de confirmação pós-submit: "Recebemos sua solicitação! Em breve entraremos em contato."
   - **Testar submit com dados reais — confirmar que chegam ao destino**

3. **Otimize performance**:
   - Converter imagens para WebP (usar Gemini para gerar código de conversão ou script)
   - Implementar lazy loading em todas as imagens fora do fold
   - Remover CSS/JS não utilizado
   - Verificar que não há JavaScript bloqueante no <head> sem defer/async

4. **Teste responsividade** nos 3 breakpoints:
   - 375px mobile: layout correto, CTA acima do fold, textos legíveis (mín. 16px body), botões com altura mínima 44px
   - 768px tablet: layout intermediário funcional
   - 1280px desktop: layout completo sem elementos quebrados ou estourados

5. **Rode Lighthouse** no Chrome DevTools (aba Lighthouse, dispositivo: Mobile):
   - Verificar Performance, Accessibility, Best Practices, SEO
   - Meta: Performance ≥ 80, Accessibility ≥ 90
   - Documentar LCP, CLS e INP

## Output Format

```yaml
implementacao:
  copy: "completa | parcial"
  formulario: "funcional | não-testado | com-erro"
  formulario_destino: "Firestore coleção X | webhook URL Y"
  submit_testado: true | false
  imagens_webp: true | false
  lazy_loading: true | false

responsividade:
  375px: "ok | quebrado"
  768px: "ok | quebrado"
  1280px: "ok | quebrado"

performance:
  lcp: "X.Xs"
  cls: "X.XX"
  inp: "Xms"
  score_performance: "XX/100"
  score_accessibility: "XX/100"

erros_console: "nenhum | [lista]"
```

## Output Example

```yaml
implementacao:
  copy: "completa"
  formulario: "funcional"
  formulario_destino: "Firestore coleção techflow-leads"
  submit_testado: true
  imagens_webp: true
  lazy_loading: true

responsividade:
  "375px": "ok — hero, nav sticky, CTA visível, FAQ accordion funcional"
  "768px": "ok — layout 2 colunas no hero, logos em linha"
  "1280px": "ok — desktop completo sem overflow"

performance:
  lcp: "1.8s"
  cls: "0.02"
  inp: "150ms"
  score_performance: "91/100"
  score_accessibility: "94/100"

erros_console: "nenhum"
```

## Quality Criteria

- [ ] Copy completa implementada em todas as seções
- [ ] Formulário funcional com submit testado e dados chegando ao destino
- [ ] Responsividade ok em 375px, 768px e 1280px
- [ ] Lighthouse Performance mobile ≥ 80
- [ ] LCP < 2.5 segundos
- [ ] Zero erros de JavaScript no console
- [ ] Imagens em WebP com lazy loading

## Veto Conditions

Reject and redo if ANY are true:
1. Formulário de submit não funcional (dados não chegam ao destino) — BLOQUEANTE
2. LCP > 4 segundos no Lighthouse mobile
3. Layout completamente quebrado em 375px
