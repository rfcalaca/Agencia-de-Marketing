# Critérios de Qualidade — Meta Criativos em Massa

## Critérios de Aprovação por Agente

---

### Bruno Brief (Analista de Produto)

| Critério | Threshold | Método de Verificação |
|---|---|---|
| Promessa extraída | Presente | Brief preenchido com transformação core |
| Nível de consciência | Definido | Schwartz 1-5 identificado |
| Sofisticação de mercado | Definido | Stage 1-5 identificado |
| Mecanismo único | Presente | Diferencial do produto nomeado |
| Objeção principal | Definida | 1 objeção dominante identificada |
| Transformação core | Formulada | [Antes] → [Depois] com especificidade |

---

### Hugo Hook (Gerador de Hooks)

| Critério | Threshold | Método de Verificação |
|---|---|---|
| Cobertura de ângulos | 5/5 ângulos | Dor, Medo, Desejo, Prova Social, Contrarian |
| Variações por ângulo | 2/2 | Hook A (direto) + Hook B (contraintuitivo) |
| Especificidade | Presente | Número, prazo ou resultado em cada hook |
| Alinhamento | Consistente | Hook alinhado ao nível de consciência |
| Distinção | Máxima | Cada ângulo usa driver psicológico diferente |
| Legibilidade mobile | Passa | Máx 8 palavras no headline principal |

**Veto automático:**
- Hook genérico (poderia ser de qualquer produto no nicho) → reescrever
- Hook sem especificidade (sem número, prazo ou resultado) → reescrever
- Dois hooks com o mesmo ângulo psicológico → diversificar

---

### Clara Criativo (Diretora de Arte & Prompt Engineer)

| Critério | Threshold | Método de Verificação |
|---|---|---|
| Layout definido | 1 por hook | 5 layouts disponíveis |
| Prompt completo | Todos campos | Layout, headline, cores, produto, CTA |
| Texto headline no prompt | Exato | Entre aspas no prompt |
| Proporção | Definida | 4:5 ou 1:1 especificado |
| Especificidade visual | Alta | Hex colors, font style, contraste |
| Alinhamento hook/visual | Consistente | Visual reforça o ângulo psicológico |

**Veto automático:**
- Prompt sem texto exato de headline → adicionar
- Prompt sem cor de fundo definida → especificar
- Prompt genérico sem elementos persuasivos → enriquecer

---

### Nano Executor (Geração de Imagens)

| Critério | Threshold | Método de Verificação |
|---|---|---|
| Imagem gerada | Arquivo existe | PNG salvo em output/ |
| Tamanho do arquivo | > 50KB | Verificação de arquivo |
| Resolução | Adequada | Verificação visual |
| Texto legível | Visível | Screenshot review |
| Sem cortes | Todos elementos | Screenshot review |
| Nomenclatura | criativo-NN.png | Verificação de nome |

---

### Vera Variação (Copy para Ads)

| Critério | Threshold | Método de Verificação |
|---|---|---|
| Primary text A | ≤ 125 chars visíveis | Contador de caracteres |
| Primary text B | ≤ 125 chars visíveis | Contador de caracteres |
| Primary text C | ≤ 125 chars visíveis | Contador de caracteres |
| Headline | ≤ 40 chars | Contador de caracteres |
| Description | ≤ 30 chars | Contador de caracteres |
| Ângulo consistente | Alinhado | Copy alinhada ao ângulo visual |
| CTA button | Selecionado | 1 das opções Meta escolhida |

---

### Rita Revisão (Revisora de Qualidade)

**Score mínimo para aprovação: 7/10**
**Critério abaixo de 4/10 = REJEIÇÃO automática**

| Critério | Peso | Descrição |
|---|---|---|
| Clareza do hook | 25% | Hook visível, legível, específico |
| Força persuasiva | 25% | Ângulo psicológico presente e potente |
| Congruência visual/copy | 20% | Imagem e texto contam a mesma história |
| Presença de CTA | 15% | CTA visível na imagem e na copy |
| Qualidade técnica | 15% | Contraste, proporção, sem cortes |

**Vetos duros (REJEIÇÃO independente do score):**
- Texto principal ilegível no mobile
- Copy sem CTA
- Ângulo visual e copy completamente desalinhados
- Imagem com artefatos visíveis (geração com erro)
