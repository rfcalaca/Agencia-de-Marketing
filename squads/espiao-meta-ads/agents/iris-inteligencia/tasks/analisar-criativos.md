---
task: "Analisar Criativos"
order: 1
input: |
  - insights_md: Arquivo insights.md gerado pelo scraping
  - index_json: Arquivo index.json com todos os ads e metadata
  - transcriptions: Arquivos transcription.txt de cada ad-NNN/ (se disponíveis)
  - descriptions: Arquivos description.txt de cada ad-NNN/ (se disponíveis)
output: |
  - hooks_dominantes: Top 3 hooks com tipo e frequência
  - estrutura_copy: Padrão dominante de copy
  - formatos_midia: Proporção vídeo/imagem com estilos
  - ctas: Top 3 CTAs com frequência
  - tom_de_voz: Descrição do tom do concorrente
---

# Analisar Criativos

Extrai padrões de hooks, copy, mídia e CTAs dos dados brutos do scraping.

## Process

1. **Ler index.json** e mapear todos os ads: id, hook, copy, cta, tipo de mídia (vídeo/imagem), data de início.

2. **Identificar hooks**: extrair a primeira frase/elemento de cada ad. Agrupar por padrão (pergunta, número, dor, curiosidade). Contar frequência de cada tipo. Selecionar os 3 mais usados com citação literal.

3. **Analisar copies**: para cada ad, mapear estrutura (Problema → Solução → Prova → CTA). Medir tamanho (palavras). Identificar o tom (urgência, autoridade, empatia, humor). Extrair CTAs exatos.

4. **Mapear formatos de mídia**: contar vídeos vs imagens. Para vídeos: estimar duração e estilo (talking head, screen recording, animação, UGC). Para imagens: descrever estilo visual.

5. **Identificar o ad mais longevo**: verificar qual tem a data de início mais antiga — sinal de high performance.

## Output Format

```yaml
hooks_dominantes:
  - texto: "<hook literal>"
    tipo: pergunta | afirmação | número | dor | curiosidade
    frequencia: N
  - ...

estrutura_copy:
  padrao_dominante: "<descrição da estrutura>"
  tom: urgência | autoridade | empatia | humor | casual
  tamanho_medio: curto | médio | longo

formatos_midia:
  videos: N
  imagens: N
  estilos_video:
    - talking head
    - screen recording
  estilos_imagem:
    - texto sobre fundo
    - produto

ctas:
  - texto: "<CTA literal>"
    frequencia: N
  - ...

ad_mais_longevo:
  id: ad-NNN
  ativo_desde: YYYY-MM-DD
  hook: "<hook>"

limitacoes:
  ads_sem_transcricao: N
  ads_sem_descricao: N
  notas: ""
```

## Output Example

```yaml
hooks_dominantes:
  - texto: "Você ainda faz tráfego pago do jeito antigo?"
    tipo: pergunta/dor
    frequencia: 4
  - texto: "Descobri como reduzir o CPL em 40% sem mudar o budget"
    tipo: número/resultado
    frequencia: 3
  - texto: "O erro que 90% dos gestores cometem"
    tipo: curiosidade/autoridade
    frequencia: 2

estrutura_copy:
  padrao_dominante: "Problema (1-2 frases) → Agravamento → Solução implícita → Prova social → CTA"
  tom: autoridade casual
  tamanho_medio: médio (50-100 palavras)

formatos_midia:
  videos: 7
  imagens: 3
  estilos_video:
    - talking head (5 ads)
    - screen recording (2 ads)
  estilos_imagem:
    - texto sobre fundo escuro (2 ads)
    - foto do criador (1 ad)

ctas:
  - texto: "Clica aqui e vê como funciona"
    frequencia: 5
  - texto: "Quero testar grátis"
    frequencia: 3
  - texto: "Acessa o treinamento"
    frequencia: 2

ad_mais_longevo:
  id: ad-003
  ativo_desde: 2026-01-15
  hook: "Você ainda faz tráfego pago do jeito antigo?"

limitacoes:
  ads_sem_transcricao: 2
  ads_sem_descricao: 0
  notas: "2 vídeos falharam no upload para Gemini (timeout). Análise baseada em 8 de 10 vídeos."
```

## Quality Criteria

- [ ] Hooks extraídos literalmente do index.json (não inventados)
- [ ] Frequência de cada hook contada no conjunto real analisado
- [ ] Formatos de mídia com contagem real (vídeos + imagens = total de ads)
- [ ] Limitações documentadas com número exato de ads incompletos

## Veto Conditions

Rejeitar e refazer se:
1. Os hooks não estiverem entre aspas (sinal de que foram parafraseados, não citados)
2. A soma de vídeos + imagens for diferente do ads_count reportado por Bruno
