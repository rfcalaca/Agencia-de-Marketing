---
execution: inline
agent: nano-executor
inputFile: squads/meta-criativos-massa/pipeline/data/prompts-nanobanana.md
outputFile: squads/meta-criativos-massa/output/
---

# Step 07: Geração de Imagens (Nano Executor)

## Context Loading

Carregar antes de executar:
- `squads/meta-criativos-massa/pipeline/data/prompts-nanobanana.md` — prompts aprovados com metadados
- `squads/meta-criativos-massa/pipeline/data/batch-config.md` — modo de geração (higgsfield | api_direta)

## Instructions

### Process

**Modo Higgsfield (NanoBanana 2 via Playwright)**:

1. Criar diretório de output com timestamp: `squads/meta-criativos-massa/output/{YYYY-MM-DD-HHmmss}/`

2. Navegar para `higgsfield.ai/image/nano_banana_2` via browser_navigate

3. Confirmar settings: aspect ratio correto, Quality 2K unlimited ON

4. Para cada prompt, em sequência:
   - Limpar barra via JS (seletor de IMAGEM: `[id="hf:tour-image-prompt"][contenteditable]`)
   - Screenshot para confirmar barra vazia → salvar em `output/{timestamp}/.screens/screen-NN-pre.png`
   - Digitar prompt com `slowly: true`
   - Clicar Gerar → aguardar 7-10 segundos
   - Screenshot para verificar imagem gerada → salvar em `output/{timestamp}/.screens/screen-NN-post.png`
   - Download e salvar em `output/{timestamp}/criativo-NN.webp` (via curl da URL do Higgsfield CDN)
   - **IMPORTANTE:** Nunca salvar screenshots de tela na raiz do output — apenas os criativos finais ficam na raiz para aparecer como artefatos na dashboard
   - Verificar tamanho > 50KB (se < 50KB: retentar 1x)
   - Reportar: "✅ criativo-NN.png (XKB)" ou "❌ falhou"

5. Gerar `generation-report.md` ao final

---

**Modo API Direta (NanoBanana Pro)**:

1. Verificar `NANOBANANA_API_KEY`: `echo $NANOBANANA_API_KEY` — se vazia, informar ao usuário e parar

2. Criar diretório de output com timestamp

3. Para cada prompt:
   - Chamada POST para API NanoBanana Pro (Gemini 3 Pro Image)
   - Extrair imagem da resposta e salvar como `criativo-NN.png`
   - Verificar tamanho > 50KB (se falhar: retentar 1x)
   - Reportar status

4. Gerar `generation-report.md` ao final

## Output Format

```
output/{YYYY-MM-DD-HHmmss}/
  criativo-01.webp          ← criativo final (aparece na dashboard como artefato)
  criativo-02.webp
  ...
  generation-report.md
  .screens/                 ← screenshots intermediários (ocultos, não aparecem na dashboard)
    screen-01-pre.png
    screen-01-post.png
```

## Output Example

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  GERAÇÃO DE IMAGENS — NanoBanana
  Modo: Higgsfield | Batch: 5 criativos
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Gerando 1/5 — prompt-01 (ângulo: dor)...
✅ criativo-01.png salvo (412KB)

Gerando 2/5 — prompt-02 (ângulo: desejo)...
✅ criativo-02.png salvo (387KB)

Gerando 3/5 — prompt-03 (ângulo: prova_social)...
✅ criativo-03.png salvo (445KB)

Gerando 4/5 — prompt-04 (ângulo: contrarian)...
✅ criativo-04.png salvo (398KB)

Gerando 5/5 — prompt-05 (ângulo: medo)...
✅ criativo-05.png salvo (421KB)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Batch completo: 5/5 gerados com sucesso
Relatório: output/2026-04-28-143200/generation-report.md
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

## Veto Conditions

Parar e reportar ao usuário se ANY for verdadeiro:
1. 3 ou mais falhas consecutivas — problema de sessão ou API
2. Modo API e NANOBANANA_API_KEY ausente

## Quality Criteria

- [ ] Todos os prompts processados (ou documentados como falha)
- [ ] Cada arquivo verificado: existe e > 50KB
- [ ] Nomenclatura `criativo-NN.png` respeitada
- [ ] Relatório de geração salvo com tabela completa
- [ ] Screenshot de verificação realizado (modo Higgsfield)
