---
task: "Wireframe"
order: 1
input: |
  - copy_final: copy-landing-page.md com estrutura de seções aprovada
  - brief_completo: Identidade visual e objetivo de conversão
output: |
  - wireframe: Wireframe estrutural mobile-first (375px) de todas as seções
---

# Wireframe

Cria o wireframe estrutural da LP em formato texto/ASCII antes de abrir o Google Stitch — garante que a hierarquia visual e posicionamento de CTAs estão corretos antes de qualquer decisão de design.

## Process

1. Leia a copy-landing-page.md e identifique todas as seções com seus elementos (headlines, subheadlines, bullets, CTAs, imagens, formulários)
2. Crie o wireframe começando pelo mobile (375px) — representar cada seção com delimitadores ASCII e anotar os elementos por nome
3. Verificar que o CTA principal está visível acima do fold (sem scroll) no mobile
4. Verificar hierarquia visual: headline deve ser o maior elemento por seção, CTA deve ter destaque máximo
5. Criar versão simplificada do wireframe desktop (1280px) como expansão do mobile

## Output Format

```
# Wireframe — [Nome do Cliente]

## Mobile (375px)

┌─────────────────────────────┐
│ [BARRA DE NAV]              │
│ Logo          [CTA] btn     │
├─────────────────────────────┤
│                             │
│ HEADLINE H1 (bold, grande)  │
│                             │
│ Subheadline body text       │
│                             │
│ • Bullet 1                  │
│ • Bullet 2                  │
│ • Bullet 3                  │
│                             │
│ [CTA BUTTON — largo]        │ ← ACIMA DO FOLD
│ Nota de garantia            │
├─────────────────────────────┤
│ LOGOS [ A ] [ B ] [ C ]     │
├─────────────────────────────┤
│ [SEÇÃO N]                   │
│ Headline seção              │
│ Body copy...                │
└─────────────────────────────┘

## Desktop (1280px) — expansão

[2 colunas: texto à esquerda, visual à direita para hero]
[Logos em linha horizontal]
...
```

## Output Example

```
# Wireframe — TechFlow CRM

## Mobile (375px)

┌─────────────────────────────┐
│ [TechFlow Logo]  [Trial →]  │ ← sticky nav
├─────────────────────────────┤
│                             │
│ Seu time perde vendas por   │
│ falta de follow-up.         │ ← H1, 48px bold
│ Isso acaba hoje.            │
│                             │
│ O TechFlow automatiza cada  │
│ follow-up no WhatsApp...    │ ← body 18px
│                             │
│ ✓ Configuração em 30 min   │
│ ✓ WhatsApp Business nativo  │
│ ✓ Pipeline em tempo real    │
│                             │
│ [INICIAR TRIAL GRÁTIS →]   │ ← CTA btn, coral
│  Sem cartão de crédito      │ ← ACIMA DO FOLD ✅
├─────────────────────────────┤
│ +3.200 times usam           │
│ [Logo A][Logo B][Logo C]   │
├─────────────────────────────┤
│ SEÇÃO PROBLEMA              │
│ Você sabe que tem leads...  │
│                             │
│ [ícone] Dor 1               │
│ [ícone] Dor 2               │
│ [ícone] Dor 3               │
├─────────────────────────────┤
│ SOLUÇÃO                     │
│ O TechFlow monitora...      │
│                             │
│ Feature 1 título            │
│ Descrição como benefício    │
│                             │
│ Feature 2 título            │
│ Descrição                   │
│                             │
│ Feature 3 título            │
│ Descrição                   │
├─────────────────────────────┤
│ DEPOIMENTOS                 │
│ "Quote depoimento 1..."     │
│ Nome Sobrenome, Cargo       │
│                             │
│ "Quote depoimento 2..."     │
│ Nome Sobrenome, Cargo       │
├─────────────────────────────┤
│ PRICING                     │
│ Plano A | [PLANO B] | C    │ ← highlight no meio
│ R$XX/mês  R$XX/mês  ...    │
│ [CTA]     [CTA]     [CTA]  │
├─────────────────────────────┤
│ FAQ — Accordion             │
│ > Pergunta 1                │
│ > Pergunta 2                │
│ > Pergunta 3                │
│ > Pergunta 4                │
│ > Pergunta 5                │
├─────────────────────────────┤
│ CTA FINAL                   │
│ Chega de perder venda...    │
│ [INICIAR TRIAL GRÁTIS →]   │
│ 14 dias grátis. Sem cartão  │
└─────────────────────────────┘

CTA acima do fold em 375px: ✅ CONFIRMADO
```

## Quality Criteria

- [ ] Wireframe mobile (375px) com todas as seções da copy
- [ ] CTA principal visível acima do fold no mobile — documentado explicitamente
- [ ] Wireframe desktop como expansão do mobile
- [ ] Hierarquia visual clara por seção (headline > subheadline > body > caption)

## Veto Conditions

Reject and redo if ANY are true:
1. CTA principal não está acima do fold no wireframe mobile (375px)
2. Alguma seção da copy não está representada no wireframe
