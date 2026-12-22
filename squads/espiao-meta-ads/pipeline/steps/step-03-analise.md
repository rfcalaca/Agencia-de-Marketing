---
execution: subagent
agent: iris-inteligencia
model_tier: powerful
inputFile: squads/espiao-meta-ads/output/reports
outputFile: squads/espiao-meta-ads/output/analise-criativos.md
---

# Step 03: Análise de Criativos e Padrões

## Context Loading

Carregue estes arquivos antes de executar:
- `squads/espiao-meta-ads/pipeline/data/alvo.md` — nome e URL do concorrente
- `squads/espiao-meta-ads/pipeline/data/domain-framework.md` — framework de análise de ads
- `squads/espiao-meta-ads/pipeline/data/quality-criteria.md` — critérios de qualidade da análise
- O arquivo `insights.md` gerado no step anterior (localizar em `output/reports/<slug>/<data>/`)
- O arquivo `index.json` gerado no step anterior

## Instructions

### Process

1. **Localize o output do scraping**: encontre o diretório mais recente em `squads/espiao-meta-ads/output/reports/` e leia `insights.md` e `index.json`.

2. **Analise os hooks**: dos N ads coletados, identifique:
   - Os 3 hooks mais fortes (primeiras frases/imagens que param o scroll)
   - Padrão de estrutura: pergunta? afirmação? número? dor? curiosidade?
   - Palavras-chave de gatilho mais usadas

3. **Analise os copies**: para cada ad, extraia:
   - Estrutura do corpo (problema → solução → prova → CTA)
   - Tom de voz: urgência, autoridade, empatia, humor
   - Tamanho médio do copy (curto <50 palavras, médio 50-150, longo >150)
   - CTAs mais usados (frases exatas)

4. **Analise os formatos de mídia**:
   - Proporção vídeo vs imagem
   - Para vídeos: duração média, estilo (talking head, screen recording, animação, UGC)
   - Para imagens: estilo visual (texto pesado, produto, pessoa, carrossel)

5. **Detecte padrões estratégicos**:
   - Ângulos psicológicos dominantes: medo, ganância, status, curiosidade, pertencimento
   - Oferta implícita: lead magnet, trial, desconto, urgência
   - Público aparente: iniciante, intermediário, avançado, profissional, empresário
   - Sazonalidade: ads ativos há quanto tempo (sinal de que funcionam)

## Output Format

```markdown
# Análise de Criativos — <Nome do Concorrente>
Data: <YYYY-MM-DD>
Ads analisados: <N>

## 🎣 Hooks Dominantes

### Top 3 Hooks
1. "<hook exato>" — Tipo: <pergunta/afirmação/número/dor> — Aparece em <N> ads
2. "<hook exato>" — Tipo: ...
3. "<hook exato>" — Tipo: ...

### Padrão de Hook
<descrição do padrão: estrutura, emoção ativada, gatilho>

## 📝 Estrutura de Copy

### Formato Dominante
<descrição da estrutura mais usada>

### Tom de Voz
<urgência/autoridade/empatia/humor — com exemplos do texto>

### CTAs Mais Usados
1. "<CTA exato>" — frequência: <N>x
2. "<CTA exato>" — frequência: <N>x
3. "<CTA exato>" — frequência: <N>x

## 🎬 Formatos de Mídia

- Vídeos: <N> (<X>%) — duração média: <Y>s — estilos: <lista>
- Imagens: <N> (<X>%) — estilos: <lista>

## 🧠 Ângulos Psicológicos

| Ângulo | Frequência | Exemplo de ad |
|--------|-----------|---------------|
| Medo/urgência | <N>x | "<trecho>" |
| Oportunidade | <N>x | "<trecho>" |
| Autoridade/prova | <N>x | "<trecho>" |
| Curiosidade | <N>x | "<trecho>" |

## 💡 Insights Principais

1. <insight acionável 1>
2. <insight acionável 2>
3. <insight acionável 3>

## ⚠️ Limitações da Análise
<N de ads com dados incompletos, vídeos não transcritos, etc.>
```

## Output Example

```markdown
# Análise de Criativos — Pedro Sobral
Data: 2026-05-02
Ads analisados: 10

## 🎣 Hooks Dominantes

### Top 3 Hooks
1. "Você ainda faz tráfego pago do jeito antigo?" — Tipo: pergunta/dor — Aparece em 4 ads
2. "Descobri como reduzir o CPL em 40% sem mudar o budget" — Tipo: resultado numérico — Aparece em 3 ads
3. "O erro que 90% dos gestores de tráfego cometem" — Tipo: curiosidade/autoridade — Aparece em 2 ads

### Padrão de Hook
Todos os hooks ativam dor profissional ou curiosidade sobre resultado. Nunca começam com o nome do produto ou com "Olá". Primeira frase sempre referencia o problema do gestor de tráfego, não a solução.

## 📝 Estrutura de Copy

### Formato Dominante
Problema (1-2 frases) → Agravamento da dor (1 frase) → Solução implícita (1-2 frases) → Prova social (1 frase) → CTA direto

### Tom de Voz
Autoridade casual — fala como colega de profissão, não como guru. Usa gírias do mercado ("CPL", "ROAS", "criativo cansado").

### CTAs Mais Usados
1. "Clica aqui e vê como funciona" — frequência: 5x
2. "Quero testar grátis" — frequência: 3x
3. "Acessa o treinamento" — frequência: 2x

## 🎬 Formatos de Mídia

- Vídeos: 7 (70%) — duração média: 28s — estilos: talking head (5), screen recording (2)
- Imagens: 3 (30%) — estilos: texto sobre fundo escuro (2), foto do criador (1)

## 🧠 Ângulos Psicológicos

| Ângulo | Frequência | Exemplo de ad |
|--------|-----------|---------------|
| Medo/urgência | 4x | "Quem não se adaptar vai perder para a IA" |
| Oportunidade | 3x | "Essa janela vai fechar em breve" |
| Autoridade/prova | 2x | "Já ajudei 1.200 gestores a..." |
| Curiosidade | 1x | "O método que ninguém ensina nos cursos" |

## 💡 Insights Principais

1. Hooks com número específico (%) convertem mais — aparecem nos ads mais antigos (rodando há 30+ dias)
2. Vídeos curtos (15-30s) dominam — ads longos só aparecem para remarketing
3. Nenhum ad usa carrossel — formato single video é preferência clara

## ⚠️ Limitações da Análise
2 ads com vídeo não transcritos (upload timeout). 1 ad sem copy visível (só imagem).
```

## Veto Conditions

Rejeitar e refazer se:
1. O output não contiver a seção "Ângulos Psicológicos" com pelo menos 2 ângulos documentados
2. Os hooks listados forem genéricos/inventados em vez de extraídos dos dados reais do index.json

## Quality Criteria

- [ ] Hooks extraídos do index.json/insights.md real (não inventados)
- [ ] Pelo menos 3 CTAs documentados com frequência
- [ ] Seção de formatos de mídia com proporção vídeo/imagem
- [ ] Pelo menos 3 insights acionáveis na conclusão
- [ ] Limitações da análise documentadas honestamente
