---
execution: inline
agent: sofia-strategia
inputFile: squads/espiao-meta-ads/output/analise-criativos.md
outputFile: squads/espiao-meta-ads/output/estrategia-contraataque.md
---

# Step 04: Estratégia de Contra-ataque

## Context Loading

Carregue estes arquivos antes de executar:
- `squads/espiao-meta-ads/output/analise-criativos.md` — análise dos criativos do concorrente
- `squads/espiao-meta-ads/pipeline/data/alvo.md` — nome e URL do concorrente
- `_opensquad/_memory/company.md` — perfil completo de Wil (nicho, plataformas, tom de voz, público)
- `squads/espiao-meta-ads/pipeline/data/domain-framework.md` — framework estratégico de ads

## Instructions

### Process

1. **Compare os padrões do concorrente com o perfil de Wil**: identifique sobreposições de público e nichos onde os dois competem diretamente.

2. **Identifique o que copiar (adaptado)**: elementos do concorrente que funcionam e são compatíveis com o tom de Wil. NÃO copiar literalmente — extrair o padrão e reinterpretar com a voz de Wil.

3. **Identifique o que evitar**: armadilhas que o concorrente usa (promessas exageradas, jargão que afasta iniciantes, etc.) que seriam incongruentes com o posicionamento de Wil.

4. **Identifique os gaps de oportunidade**: ângulos, formatos e públicos que o concorrente NÃO está explorando — espaço livre para Wil dominar.

5. **Gere 5 ideias de anúncios** para Wil baseadas na inteligência coletada: cada uma com hook, formato, ângulo psicológico e CTA sugerido.

## Output Format

```markdown
# Estratégia de Contra-ataque — vs. <Nome do Concorrente>
Data: <YYYY-MM-DD>

## 🎯 Diagnóstico Competitivo

### Sobreposição de público
<onde Wil e o concorrente disputam o mesmo público>

### Vantagem de Wil
<o que Wil tem que o concorrente não tem — autenticidade, nicho específico, formato>

## ✅ O Que Adaptar (não copiar)

| Elemento | Como o concorrente usa | Como Wil pode adaptar |
|----------|----------------------|----------------------|
| <padrão 1> | <descrição> | <adaptação para voz de Wil> |
| <padrão 2> | <descrição> | <adaptação> |
| <padrão 3> | <descrição> | <adaptação> |

## 🚫 O Que Evitar

1. **<elemento>**: <por que não funciona para Wil>
2. **<elemento>**: <por que não funciona>
3. **<elemento>**: <por que não funciona>

## 🔓 Gaps de Oportunidade

1. **<ângulo/formato não explorado>**: <descrição da oportunidade>
2. **<ângulo/formato>**: <descrição>
3. **<público sub-atendido>**: <descrição>

## 💡 5 Ideias de Anúncio para Wil

### Ideia 1 — <título>
- **Hook:** "<hook exato>"
- **Formato:** <vídeo 15s / imagem / carrossel>
- **Ângulo:** <psicológico>
- **Copy (resumo):** <2-3 frases>
- **CTA:** "<CTA>"
- **Por que vai funcionar:** <raciocínio estratégico>

### Ideia 2 — <título>
[idem]

### Ideia 3 — <título>
[idem]

### Ideia 4 — <título>
[idem]

### Ideia 5 — <título>
[idem]

## 📊 Prioridade de Teste

| Ideia | Potencial | Facilidade | Prioridade |
|-------|-----------|------------|------------|
| Ideia 1 | Alta | Alta | 🔴 Testar primeiro |
| Ideia 2 | Alta | Média | 🟡 Testar segundo |
| ... | | | |
```

## Output Example

```markdown
# Estratégia de Contra-ataque — vs. Pedro Sobral
Data: 2026-05-02

## 🎯 Diagnóstico Competitivo

### Sobreposição de público
Ambos falam com gestores de tráfego e empreendedores digitais brasileiros. O concorrente foca em quem já compra tráfego; Wil pode focar em quem quer aprender a usar IA para amplificar os resultados de tráfego.

### Vantagem de Wil
Wil fala de IA aplicada ao tráfego — nicho específico que Pedro Sobral não explora. Pode ser o "cara da IA para gestores de tráfego" antes que o mercado defina esse líder.

## ✅ O Que Adaptar

| Elemento | Como Pedro usa | Como Wil pode adaptar |
|----------|----------------|----------------------|
| Hook com número (%) | "Reduza CPL em 40%" | "Como a IA reduziu meu CPL em 3x sem aumentar budget" |
| Vídeo curto 15-30s | Talking head direto ao ponto | Wil na tela mostrando o Claude em ação — mais visual |
| CTA suave ("clica aqui") | Sem fricção, sem vender | "Testa de graça" — mesma suavidade |

## 🚫 O Que Evitar

1. **Linguagem de "guru"**: Pedro usa termos como "método exclusivo" — soa distante para quem quer aprender com alguém real
2. **Promessas de resultado garantido**: "Reduza X em Y%" sem contexto afasta o público de Wil (mais técnico)
3. **Ads longos (>45s) no topo de funil**: dados mostram que os ads mais longevos do concorrente são ≤30s

## 🔓 Gaps de Oportunidade

1. **IA como ferramenta de tráfego**: nenhum ad do concorrente fala de IA — mercado não saturado
2. **Público tech-first**: gestores que usam Claude Code, Cursor, etc. — completamente ignorado
3. **Formato screen recording + narração**: Pedro faz só talking head — screen recording de IA em ação seria diferencial visual

## 💡 5 Ideias de Anúncio para Wil

### Ideia 1 — O Teste ao Vivo
- **Hook:** "Botei o Claude para analisar meus ads — olha o que aconteceu"
- **Formato:** Vídeo 20s (screen recording com narração)
- **Ângulo:** Curiosidade + prova real
- **Copy:** Wil abre o Claude, cola os dados do Meta Ads, IA responde com recomendação. "Isso é o que eu faço toda semana. Quer aprender?"
- **CTA:** "Vê o tutorial completo"
- **Por que vai funcionar:** nenhum concorrente mostra IA em ação em ads — diferencial visual imediato

### Ideia 2 — A Virada de Chave
- **Hook:** "Gestores de tráfego que ainda não usam IA estão pagando mais por resultado"
- **Formato:** Vídeo 15s (talking head direto)
- **Ângulo:** Medo/urgência + oportunidade
- **Copy:** "Não é exagero. Testei os dois métodos nos últimos 3 meses. Quer ver os números?"
- **CTA:** "Acessa o comparativo"
- **Por que vai funcionar:** ativa medo com dado específico, resolve com prova concreta

[...]

## 📊 Prioridade de Teste

| Ideia | Potencial | Facilidade | Prioridade |
|-------|-----------|------------|------------|
| Ideia 1 | Alta | Alta | 🔴 Testar primeiro |
| Ideia 2 | Alta | Alta | 🔴 Testar junto |
| Ideia 3 | Média | Alta | 🟡 Semana 2 |
```

## Veto Conditions

Rejeitar e refazer se:
1. As 5 ideias de anúncio não citarem especificamente IA ou Claude Code — deve ser o diferenciador central de Wil
2. A análise de gaps não identificar pelo menos 1 oportunidade que o concorrente está claramente ignorando

## Quality Criteria

- [ ] Diagnóstico competitivo referencia dados reais da análise anterior
- [ ] Tabela "O Que Adaptar" tem pelo menos 3 elementos com adaptações específicas para a voz de Wil
- [ ] 5 ideias de anúncio com hook, formato, ângulo e CTA completos
- [ ] Tabela de prioridade indica qual ideia testar primeiro e por quê
