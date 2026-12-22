---
execution: inline
agent: davi-design
inputFile: squads/webdesigner/output/copy-landing-page.md
outputFile: squads/webdesigner/output/design-system.md
---

# Step 06: Davi Design — UI/UX Design no Google Stitch

## Context Loading

Load these files before executing:
- `squads/webdesigner/output/copy-landing-page.md` — copy aprovada com todas as seções
- `squads/webdesigner/output/brief-completo.md` — identidade visual, público e tom do cliente
- `squads/webdesigner/pipeline/data/domain-framework.md` — framework de UX para LPs
- `squads/webdesigner/pipeline/data/output-examples.md` — exemplo de design system de referência

## Instructions

### Process

1. **Extraia diretrizes de identidade visual** do brief-completo.md:
   - Cores existentes do cliente (se houver), URL do site atual, estilo preferido
   - Se nenhuma cor definida: usar paleta moderna adequada ao segmento (dark/tech, clean, vibrante)
   - Se URL do site existente: fazer web_fetch para extrair cores e fontes dominantes

2. **Defina o Design System completo** antes de abrir o Stitch:
   - Cores: primária, secundária, accent, background, texto, muted (todos com hex)
   - Tipografia: família (Google Fonts), escala (hero/H1/H2/body/caption com px e weight)
   - Espaçamento: unidade base (ex: 24px) e múltiplos (xs/sm/md/lg/xl)
   - Grid: colunas, gutters, margens
   - Elementos: border-radius de botões e cards, estilo de sombras
   - Verificar contraste WCAG AA para todas as combinações texto/fundo

3. **Crie o wireframe estrutural** em texto/ASCII:
   - Mapear cada seção da LP (baseado na estrutura do brief)
   - Posicionamento de: headline, subheadline, CTA, imagens, depoimentos, FAQ
   - Garantir CTA acima do fold em 375px (mobile)
   - Confirmar hierarquia visual por seção

4. **Gere o projeto no Google Stitch**:
   - Acesse stitch.withgoogle.com
   - Use modo **Thinking** (Gemini 2.5 Pro) para máxima qualidade
   - Prompt para o Stitch: incluir design system definido no passo 2 + estrutura de seções + copy key (headlines, CTAs) + estilo visual do cliente
   - Iterar com modo **Redesign** para ajustes específicos se necessário
   - Verificar contraste em todos os elementos de texto no output gerado

5. **Exporte para Firebase Studio**:
   - Usar função de export nativa do Stitch
   - Abrir no Firebase Studio e verificar: estrutura HTML/CSS limpa, sem erros de console, responsividade em mobile (375px)
   - Documentar o URL do projeto no Firebase Studio e link do projeto no Stitch

6. **Entregue os artefatos** no formato de output abaixo.

## Output Format

```markdown
# Design System & Artefatos — [Nome do Cliente]

## Design System

### Cores
| Token | Hex | Uso |
|---|---|---|
| Primary | #XXXXXX | CTA, links ativos, accent principal |
| Secondary | #XXXXXX | Seções de destaque, fundos alternativos |
| Accent | #XXXXXX | Highlights, badges, ícones |
| Background | #XXXXXX | Fundo principal da LP |
| Text | #XXXXXX | Texto principal |
| Muted | #XXXXXX | Texto secundário, captions |

### Tipografia
| Nível | Família | Tamanho | Weight |
|---|---|---|---|
| Hero | [fonte] | [px] | [weight] |
| H1 | [fonte] | [px] | [weight] |
| H2 | [fonte] | [px] | [weight] |
| Body | [fonte] | [px] | [weight] |
| Caption | [fonte] | [px] | [weight] |

### Espaçamento (base: [N]px)
| Token | Valor |
|---|---|
| xs | [px] |
| sm | [px] |
| md | [px] — base |
| lg | [px] |
| xl | [px] |

### Elementos
- Border-radius botões: [px]
- Border-radius cards: [px]
- Sombra elevação baixa: [css]
- Sombra elevação média: [css]

### Verificação de Contraste
| Combinação | Ratio | WCAG AA |
|---|---|---|
| Text sobre Background | X.X:1 | ✅/❌ |
| Texto sobre Primary | X.X:1 | ✅/❌ |

## Wireframe (Mobile 375px)

```
[ASCII wireframe da estrutura mobile]
```

## Projeto Stitch
- **URL do projeto no Stitch:** [url]
- **Modo usado:** Thinking (Gemini 2.5 Pro)
- **Export realizado:** ✅

## Projeto Firebase Studio
- **URL do workspace:** [url]
- **Status:** [Aberto e sem erros de console ✅]
- **Responsividade mobile (375px):** ✅
```

## Output Example

```markdown
# Design System & Artefatos — TechFlow CRM

## Design System

### Cores
| Token | Hex | Uso |
|---|---|---|
| Primary | #1A73E8 | CTA buttons, links ativos |
| Secondary | #0D47A1 | Header background, seções dark |
| Accent | #00BCD4 | Badges, highlights, ícones |
| Background | #FFFFFF | Fundo principal |
| Text | #1A1A2E | Texto principal |
| Muted | #6B7280 | Captions, texto secundário |

### Tipografia
| Nível | Família | Tamanho | Weight |
|---|---|---|---|
| Hero | Inter | 64px | 800 |
| H1 | Inter | 48px | 700 |
| H2 | Inter | 32px | 600 |
| Body | Inter | 18px | 400 |
| Caption | Inter | 14px | 400 |

### Espaçamento (base: 24px)
| Token | Valor |
|---|---|
| xs | 8px |
| sm | 16px |
| md | 24px — base |
| lg | 48px |
| xl | 96px |

### Verificação de Contraste
| Combinação | Ratio | WCAG AA |
|---|---|---|
| #1A1A2E sobre #FFFFFF | 16.1:1 | ✅ |
| #FFFFFF sobre #1A73E8 | 4.6:1 | ✅ |
| #6B7280 sobre #FFFFFF | 4.6:1 | ✅ |

## Wireframe Mobile (375px)

```
┌─────────────────────┐
│ [Logo]    [CTA btn] │  ← nav sticky
├─────────────────────┤
│                     │
│  Headline H1        │
│  Subheadline body   │
│                     │
│  [CTA BUTTON]       │  ← acima do fold
│  sem cartão crédito │
├─────────────────────┤
│ Logos clientes      │
├─────────────────────┤
│ Seção Problema      │
│  ...                │
└─────────────────────┘
```

## Projeto Stitch
- **URL:** stitch.withgoogle.com/project/techflow-lp-2026
- **Modo:** Thinking ✅
- **Export:** ✅

## Firebase Studio
- **Workspace:** studio.firebase.google.com/u/0/project/techflow-lp
- **Status:** Sem erros de console ✅
- **375px OK:** ✅
```

## Veto Conditions

Reject and redo if ANY are true:
1. Design system não inclui hex de todas as cores (ausência de qualquer token)
2. Alguma combinação texto/fundo não passa WCAG AA (4.5:1)
3. Export do Stitch apresenta erros de console no Firebase Studio
4. CTA principal não está acima do fold no wireframe mobile (375px)

## Quality Criteria

- [ ] Design system completo com todos os tokens (cores hex, tipografia, espaçamento, elementos)
- [ ] Contraste WCAG AA verificado para todas as combinações texto/fundo
- [ ] Wireframe mobile (375px) criado antes do projeto no Stitch
- [ ] Projeto gerado no Stitch com modo Thinking
- [ ] Export abre no Firebase Studio sem erros de console
- [ ] Responsividade em 375px confirmada no Firebase Studio
- [ ] Identidade visual do cliente respeitada (cores, estilo, tom)
