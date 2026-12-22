---
task: "Stitch Project"
order: 3
input: |
  - design_system_doc: Output da task design-system.md
  - wireframe: Output da task wireframe.md
  - copy_final: copy-landing-page.md com headlines e CTAs
output: |
  - stitch_export: Projeto no Google Stitch exportado e aberto no Firebase Studio
  - design_system_md: Arquivo design-system.md salvo em squads/webdesigner/output/
---

# Stitch Project

Gera o projeto completo no Google Stitch usando o design system e wireframe definidos, e exporta para o Firebase Studio pronto para desenvolvimento.

## Process

1. Acesse o Google Stitch em stitch.withgoogle.com (usar Playwright se necessário)
2. Crie um novo projeto com o prompt detalhado — incluir no prompt:
   - Design system completo (cores hex, tipografia, espaçamento)
   - Estrutura de seções do wireframe
   - Headlines e CTAs principais da copy
   - Estilo visual (dark/tech/clean/vibrante)
   - Instrução explícita: "Usar modo Thinking para máxima qualidade"
3. Selecionar modo **Thinking** (Gemini 2.5 Pro) antes de gerar
4. Revisar o output gerado — verificar: contraste, hierarquia visual, CTA acima do fold em mobile
5. Se necessário, usar modo **Redesign** para ajustes específicos (ex: "aumentar tamanho da headline", "ajustar cor do CTA para #1A73E8")
6. Exportar para Firebase Studio usando a função de export nativa do Stitch
7. Abrir o workspace no Firebase Studio, verificar: estrutura HTML/CSS limpa, zero erros de console, responsividade em 375px
8. Documentar URLs (projeto Stitch + workspace Firebase Studio) no output

## Output Format

```markdown
# Stitch Project — [Nome do Cliente]

## Projeto no Google Stitch
- **URL:** [stitch.withgoogle.com/project/...]
- **Modo:** Thinking ✅
- **Iterações de Redesign:** [N iterações]
- **Decisões de Redesign:** [o que foi ajustado e por quê]

## Verificações de Design
- [ ] Contraste WCAG AA: ✅ conforme design system
- [ ] CTA acima do fold (375px): ✅
- [ ] Hierarquia visual: ✅ headline > subheadline > body
- [ ] Identidade visual do cliente: ✅

## Export para Firebase Studio
- **Workspace URL:** [studio.firebase.google.com/...]
- **Status:** Aberto sem erros de console ✅
- [ ] Estrutura HTML/CSS limpa ✅
- [ ] Responsividade 375px ✅

## Design System Final (para Fábio Firebase)
[Design system completo em formato de referência rápida]
```

## Output Example

```markdown
# Stitch Project — TechFlow CRM

## Projeto no Google Stitch
- **URL:** stitch.withgoogle.com/project/techflow-crm-lp-2026
- **Modo:** Thinking ✅
- **Iterações de Redesign:** 2
- **Decisões de Redesign:**
  1. Hero headline estava em 32px mobile — ajustado para 40px para seguir design system
  2. CTA button estava com cor cinza — ajustado para #1A73E8 (Primary) com texto branco

## Verificações
- [x] Contraste WCAG AA: ✅ Text/BG = 16.1:1, Branco/Primary = 4.6:1
- [x] CTA acima do fold (375px): ✅ confirmado
- [x] Hierarquia visual: ✅
- [x] Identidade visual: ✅ azul #1A73E8 + branco, Inter font

## Export para Firebase Studio
- **Workspace:** studio.firebase.google.com/u/0/project/techflow-lp-studio
- **Status:** Aberto sem erros de console ✅
- [x] HTML/CSS limpo ✅
- [x] Responsividade 375px ✅

## Design System Final
Cores: Primary #1A73E8 | Background #FFFFFF | Text #1A1A2E | Muted #6B7280
Tipografia: Inter | Hero 40px/800 | H1 32px/700 | H2 24px/600 | Body 16px/400
Espaçamento base: 24px | Botões border-radius: 8px
```

## Quality Criteria

- [ ] Projeto gerado no Stitch com modo Thinking (não Flash ou Ideate)
- [ ] Design system do Davi respeitado no output do Stitch
- [ ] Export realizado e workspace aberto no Firebase Studio
- [ ] Zero erros de console no Firebase Studio
- [ ] Responsividade em 375px confirmada

## Veto Conditions

Reject and redo if ANY are true:
1. Projeto gerado com modo Flash (não Thinking) sem justificativa explícita
2. Export do Stitch não abre ou apresenta erros críticos de estrutura no Firebase Studio
