---
task: "Design System"
order: 2
input: |
  - wireframe: Output da task wireframe.md
  - brief_completo: Identidade visual do cliente (cores, estilo, URL do site)
output: |
  - design_system_doc: Design system completo com verificação de contraste WCAG AA
---

# Design System

Define o design system completo antes de abrir o Stitch — cores, tipografia, espaçamento, elementos — com verificação de contraste WCAG AA para todas as combinações.

## Process

1. Leia o brief-completo.md e extraia: URL do site atual (se houver), cores informadas pelo cliente, estilo visual preferido
2. Se URL do site existir: fazer web_fetch para identificar cores e fontes dominantes
3. Defina as cores do design system (todos com hex):
   - Primary: cor principal de CTAs e elementos interativos
   - Secondary: cor secundária para backgrounds de seção
   - Accent: cor de destaque para badges, ícones
   - Background: cor de fundo principal
   - Text: cor de texto principal
   - Muted: cor de texto secundário
4. Verifique contraste WCAG AA (mínimo 4.5:1) para cada combinação texto/fundo:
   - Text sobre Background
   - Texto branco sobre Primary (para CTAs)
   - Muted sobre Background
5. Defina tipografia (Google Fonts): família, escala hero/H1/H2/body/caption com px e weight
6. Defina espaçamento (unidade base + múltiplos) e elementos (border-radius, sombras)
7. Documente tudo no formato de output

## Output Format

```markdown
# Design System — [Nome do Cliente]

## Cores
| Token | Hex | Uso | Contraste sobre BG |
|---|---|---|---|
| Primary | #XXXXXX | CTA buttons, links | X.X:1 ✅/❌ |
| Secondary | #XXXXXX | Seções alternadas | — |
| Accent | #XXXXXX | Badges, highlights | — |
| Background | #XXXXXX | Fundo principal | — |
| Text | #XXXXXX | Texto principal | X.X:1 ✅/❌ |
| Muted | #XXXXXX | Texto secundário | X.X:1 ✅/❌ |

Texto sobre Primary (CTA): X.X:1 ✅/❌

## Tipografia
| Nível | Família | Mobile | Desktop | Weight |
|---|---|---|---|---|
| Hero | [fonte] | [px] | [px] | [weight] |
| H1 | [fonte] | [px] | [px] | [weight] |
| H2 | [fonte] | [px] | [px] | [weight] |
| Body | [fonte] | [px] | [px] | [weight] |
| Caption | [fonte] | [px] | [px] | [weight] |

## Espaçamento (base: [N]px)
xs=[px] | sm=[px] | md=[px] | lg=[px] | xl=[px]

## Elementos
- Border-radius (botões): [px]
- Border-radius (cards): [px]
- Sombra card: [css value]
- Sombra hover: [css value]
```

## Output Example

```markdown
# Design System — TechFlow CRM

## Cores
| Token | Hex | Uso | Contraste |
|---|---|---|---|
| Primary | #1A73E8 | CTAs, links | — |
| Secondary | #EFF6FF | Background de seções alternadas | — |
| Accent | #00BCD4 | Badges, ícones de feature | — |
| Background | #FFFFFF | Fundo principal | — |
| Text | #1A1A2E | Texto principal | 16.1:1 ✅ |
| Muted | #6B7280 | Captions, texto secundário | 4.6:1 ✅ |

Texto branco (#FFFFFF) sobre Primary (#1A73E8): 4.6:1 ✅ WCAG AA
Texto branco (#FFFFFF) sobre Text (#1A1A2E): 16.1:1 ✅ WCAG AAA

## Tipografia
| Nível | Família | Mobile | Desktop | Weight |
|---|---|---|---|---|
| Hero | Inter | 40px | 64px | 800 |
| H1 | Inter | 32px | 48px | 700 |
| H2 | Inter | 24px | 32px | 600 |
| Body | Inter | 16px | 18px | 400 |
| Caption | Inter | 13px | 14px | 400 |

## Espaçamento (base: 24px)
xs=8px | sm=16px | md=24px | lg=48px | xl=96px

## Elementos
- Border-radius (botões): 8px
- Border-radius (cards): 16px
- Sombra card: 0 2px 8px rgba(0,0,0,0.08)
- Sombra hover: 0 8px 24px rgba(0,0,0,0.12)
```

## Quality Criteria

- [ ] Todos os 6 tokens de cor definidos com hex
- [ ] Contraste WCAG AA verificado para texto principal, muted e texto sobre CTA (3 combinações mínimas)
- [ ] Tipografia com todos os 5 níveis (hero, H1, H2, body, caption) com tamanhos mobile e desktop
- [ ] Espaçamento com unidade base e 5 múltiplos
- [ ] Border-radius e sombras definidos

## Veto Conditions

Reject and redo if ANY are true:
1. Alguma combinação texto/fundo ativa na LP tem contraste abaixo de 4.5:1
2. Design system sem hex de algum token de cor
