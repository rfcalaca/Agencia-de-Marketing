# Templates de Layout — Gerador de Criativos Estático

Esta pasta armazena referências de **formato/layout** de criativos estáticos para Meta Ads.
O conteúdo (produto, nicho, copy) é irrelevante — o que importa é a estrutura visual.

**Localização:** `squads/meta-criativos-massa/pipeline/references/`

---

## Templates disponíveis

| Arquivo | Nome do Template | Proporção | Zona 1 (topo) | Zona 2 (centro) | Zona 3 (base) |
|---------|-----------------|-----------|---------------|-----------------|---------------|
| ref-pregacoes-prontas.jpg | Dark Offer | 1:1 | Headline bold, fonte grande, fundo escuro | Imagem do produto centralizada | Caixas de preço riscado + oferta |
| ref-dieta-app-vertical.jpg | 3D Story | 9:16 | Caixa preta com headline branca | Personagem/mão 3D segurando produto | Barra de preço riscado + oferta |
| ref-protocolo-metabolico.jpg | Illustration Feed | 4:5 | Headline com destaque em palavra-chave | Mão cartoon/ilustrada segurando produto + elementos flutuantes | Barra de preço riscado + oferta |
| ref-squads100.jpg | AI Tech Feed | 1:1 | Headline bold com destaque em cor | Imagem realista AI/tech do produto (tablet/robôs) + logo badge | Barra de preço riscado + oferta |

---

## Análise de layout por template

### Template: Dark Offer (`ref-pregacoes-prontas.jpg`)
```
┌─────────────────────────────┐
│   HEADLINE GRANDE EM BOLD   │  ← 40% — tipografia dominante, fundo escuro
│   CAIXA ALTA, COR BRANCA    │
├─────────────────────────────┤
│                             │
│     [IMAGEM DO PRODUTO]     │  ← 35% — produto centralizado, iluminação suave
│                             │
├──────────────┬──────────────┤
│ DE R$XX  ❌  │  POR R$XX ✅ │  ← 25% — duas caixas coloridas contrastantes
│  (cor escura)│  (verde)     │
└─────────────────────────────┘
```
- **Proporção:** 1:1 (feed Facebook/Instagram)
- **Fundo:** Escuro/gradiente — transmite autoridade, funciona para nichos sérios
- **Headline:** Fonte serif ou sans bold, branca, ocupa faixa inteira do topo
- **Produto:** Centralizado, bem iluminado, com espaço respiro
- **CTA preço:** Duas caixas lado a lado, cores contrastantes (escuro/roxo vs verde)

---

### Template: 3D Story (`ref-dieta-app-vertical.jpg`)
```
┌───────────────────┐
│ ┌───────────────┐ │  ← 35% — caixa preta com headline branca bold
│ │ HEADLINE BOLD │ │
│ │ com DESTAQUE  │ │
│ └───────────────┘ │
│                   │
│  [MÃO 3D/REAL]   │  ← 50% — personagem ou mão segurando produto
│  [PRODUTO NO     │         elementos 3D flutuantes (fita, emoji, ícone)
│   CENTRO]        │
│                   │
├────────┬──────────┤
│ DE R$XX│ POR R$XX │  ← 15% — barra estreita, caixa vermelha + caixa verde/amarela
└────────┴──────────┘
  *promoção por tempo limitado
```
- **Proporção:** 9:16 (Stories e Reels)
- **Fundo:** Foto realista de ambiente (cozinha, sala) — sensação de contexto de uso
- **Headline:** Caixa preta flutuante no topo — destaca sobre qualquer fundo
- **Produto:** Mão 3D (personagem) segurando smartphone/produto, ocupa a maior área
- **Elementos:** Objetos 3D flutuantes reforçam o benefício do produto
- **CTA preço:** Barra na base, fina, duas caixas compactas

---

### Template: Illustration Feed (`ref-protocolo-metabolico.jpg`)
```
┌──────────────────────────────┐
│ Headline com [DESTAQUE COR]  │  ← 30% — texto sobre fundo foto, palavra-chave colorida
│ em palavra-chave principal   │
├──────────────────────────────┤
│                              │
│  [MÃO CARTOON/ILUSTRADA]    │  ← 50% — ilustração ou mão cartoon segurando produto
│  [PRODUTO NO CENTRO]         │         elementos flutuantes (maçã, fita, badge)
│  + elementos flutuantes      │
│                              │
├────────────┬─────────────────┤
│ DE R$XX ❌ │   POR R$XX ✅   │  ← 20% — barra de preço, mesma lógica das outras refs
└────────────┴─────────────────┘
  *promoção por tempo limitado
```
- **Proporção:** 4:5 (feed Instagram — ocupa mais espaço vertical)
- **Fundo:** Foto de ambiente desfocada — produto em contexto
- **Headline:** Texto sobre fundo foto, palavra-chave principal em amarelo/cor de destaque
- **Produto:** Mão cartoon/ilustrada (contrasta com foto) + objetos 3D — chama atenção
- **CTA preço:** Barra na base, duas caixas (vermelho + amarelo)

---

### Template: AI Tech Feed (`ref-squads100.jpg`)
```
┌──────────────────────────────┐
│  Headline bold com           │  ← 30% — texto preto sobre fundo claro ou direto na foto
│  [palavras em COR DE MARCA]  │         destaque em cor da marca/produto
├──────────────────────────────┤
│                              │
│  [IMAGEM REALISTA AI/TECH]   │  ← 45% — foto/render realista do produto em uso
│  [PRODUTO CENTRALIZADO]      │         badge ou logo no canto (autoridade)
│  + badge de autoridade       │
│                              │
├────────────┬─────────────────┤
│ DE U$XXX❌ │  POR U$XX,XX ✅  │  ← 25% — barra de preço, caixas com moeda e valor
└────────────┴─────────────────┘
  *acesso por tempo limitado
```
- **Proporção:** 1:1 (feed Facebook/Instagram)
- **Fundo:** Foto realista/render de ambiente tech (sala de controle, robôs, IA)
- **Headline:** Bold, preto ou branco dependendo do fundo, palavras-chave em cor da marca
- **Produto:** Imagem realista (não cartoon) do produto/interface em destaque central
- **Badge:** Logo ou certificação no canto superior direito — reforça autoridade
- **CTA preço:** Duas caixas largas (vermelha riscado + verde oferta)

---

## Padrão universal identificado

Todos os 4 templates seguem a mesma estrutura de 3 zonas:

```
ZONA 1 — HEADLINE (20–40% da altura)
  → O que o produto faz / promessa principal
  → Sempre tipografia grande e legível em thumbnail

ZONA 2 — PRODUTO VISUAL (35–55% da altura)
  → Imagem do produto, app, ou serviço em uso
  → Mão segurando / contexto de uso / render realista

ZONA 3 — CTA + PREÇO (15–25% da altura)
  → DE [preço original riscado] + POR [preço de oferta]
  → Sempre duas caixas coloridas contrastantes
  → *texto de urgência abaixo (promoção por tempo limitado)
```

## Padrão de preço universal
Todas as referências usam âncora de preço. Padrão:
- Caixa escura/vermelha: preço original riscado
- Caixa verde/amarela: preço de oferta em destaque
- Texto pequeno: `*promoção/acesso por tempo limitado`
