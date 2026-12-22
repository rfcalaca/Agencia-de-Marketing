---
task: "Executar Geração de Imagens"
order: 1
input: |
  - prompts_nanobanana: Arquivo com todos os prompts e metadados
  - batch_config: Modo de geração (higgsfield | api_direta)
output: |
  - imagens: criativo-01.png a criativo-NN.png no diretório de output
  - generation_report: generation-report.md com status por imagem
---

# Executar Geração de Imagens

Executa a geração de imagens para cada prompt aprovado, usando Higgsfield via Playwright ou API direta do NanoBanana Pro.

## Process

### Modo A: Higgsfield via Playwright

1. **Criar diretório de output** com timestamp: `squads/meta-criativos-massa/output/{YYYY-MM-DD-HHmmss}/`

2. **Navegar** para `higgsfield.ai/image/nano_banana_2` via `browser_navigate`

3. **Confirmar settings na interface**:
   - Verificar aspect ratio: selecionar 4:5 para prompts com `proporcao: 4:5`, ou 1:1 para quadrado
   - Quality: 2K unlimited ON
   - Image count: 1

4. **Para cada prompt do arquivo `prompts-nanobanana.md`**:

   a. **Limpar barra de prompt via JS** (seletor de IMAGEM — diferente do seletor de vídeo):
   ```javascript
   const editor = document.querySelector('[id="hf:tour-image-prompt"][contenteditable]')
     || document.querySelector('[contenteditable="true"]');
   editor.innerHTML = '<p><br></p>';
   editor.dispatchEvent(new Event('input', { bubbles: true }));
   ```

   b. **Screenshot** para confirmar barra vazia → salvar em `output/{timestamp}/.screens/screen-NN-pre.png`. Se não vazia: executar JS clear novamente.

   c. **Digitar prompt** usando `browser_type` com `slowly: true`

   d. **Clicar Gerar**

   e. **Executar JS clear** imediatamente após clicar (evita texto residual)

   f. **Aguardar** usando Monitor até "Generating" desaparecer do DOM (máx 120s)

   g. **Screenshot** de verificação → salvar em `output/{timestamp}/.screens/screen-NN-post.png`

   h. **Download da imagem**: clicar botão Download na interface do Higgsfield, depois extrair URL via `browser_evaluate` e baixar via `curl`:
   ```bash
   curl -L "https://images.higgs.ai/?...&w=1920&q=85" -o output/{timestamp}/criativo-NN.webp
   ```

   i. **Salvar** em `output/{timestamp}/criativo-NN.webp` — **NUNCA salvar screenshots na raiz do output**. Apenas criativos finais ficam na raiz (aparecem como artefatos na dashboard).

   j. **Verificar** tamanho do arquivo:
   ```bash
   ls -lh squads/meta-criativos-massa/output/{timestamp}/criativo-NN.webp
   ```
   Se < 50KB: retentar uma vez. Se falhar novamente: marcar como ❌ e continuar.

   k. **Reportar**: "✅ criativo-NN.webp salvo (XKB)" ou "❌ criativo-NN.webp falhou"

---

### Modo B: API Direta NanoBanana Pro

1. **Verificar variável de ambiente**: `echo $NANOBANANA_API_KEY` — se vazia, informar usuário e parar

2. **Criar diretório de output** com timestamp

3. **Para cada prompt**:

   a. **Fazer chamada à API**:
   ```bash
   curl -X POST "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-pro-image:generateContent" \
     -H "Authorization: Bearer $NANOBANANA_API_KEY" \
     -H "Content-Type: application/json" \
     -d '{
       "contents": [{"parts": [{"text": "[PROMPT]"}]}],
       "generationConfig": {"responseModalities": ["IMAGE"]}
     }' \
     -o response-NN.json
   ```

   b. **Extrair URL da imagem** da resposta JSON e baixar:
   ```bash
   # Extrair URL ou base64 da resposta e salvar como PNG
   ```

   c. **Salvar** em `output/{timestamp}/criativo-NN.png`

   d. **Verificar** tamanho > 50KB

   e. **Reportar** status

4. **Gerar relatório** ao final

---

### Relatório Final (ambos os modos)

Salvar `output/{timestamp}/generation-report.md`:

```markdown
# Geração Report — [Nome do Produto]
Data: YYYY-MM-DD HH:MM
Modo: higgsfield | api_direta
Total solicitado: N
Total gerado: N
Total falhou: N

| # | Arquivo | Hook ID | Status | Tamanho | Tentativas |
|---|---------|---------|--------|---------|------------|
| 01 | criativo-01.png | hook-01 | ✅ | 412KB | 1 |
| 02 | criativo-02.png | hook-05 | ✅ | 387KB | 1 |
| 03 | criativo-03.png | hook-09 | ❌ | — | 2 (timeout) |
```

## Output Format

```
output/{YYYY-MM-DD-HHmmss}/
  criativo-01.webp          ← criativo final (visível na dashboard como artefato)
  criativo-02.webp
  ...
  criativo-NN.webp
  generation-report.md
  .screens/                 ← screenshots intermediários (ocultos, não aparecem na dashboard)
    screen-01-pre.png
    screen-01-post.png
```

## Output Example

```markdown
# Geração Report — Protocolo de Ativação Metabólica
Data: 2026-04-28 14:32
Modo: higgsfield
Total solicitado: 5
Total gerado: 5
Total falhou: 0

| # | Arquivo | Hook ID | Ângulo | Status | Tamanho |
|---|---------|---------|--------|--------|---------|
| 01 | criativo-01.png | hook-01 | dor | ✅ | 412KB |
| 02 | criativo-02.png | hook-05 | desejo | ✅ | 387KB |
| 03 | criativo-03.png | hook-07 | prova_social | ✅ | 445KB |
| 04 | criativo-04.png | hook-09 | contrarian | ✅ | 398KB |
| 05 | criativo-05.png | hook-03 | medo | ✅ | 421KB |
```

## Quality Criteria

- [ ] Diretório de output criado com timestamp
- [ ] Todos os prompts processados ou documentados como falha
- [ ] Cada arquivo verificado: existe e > 50KB
- [ ] Screenshot de verificação realizado (modo Higgsfield)
- [ ] Nomenclatura `criativo-NN.png` respeitada para todos
- [ ] Relatório salvo com tabela completa

## Veto Conditions

Parar e reportar ao usuário se ANY for verdadeiro:
1. 3 ou mais falhas consecutivas — indica problema de sessão ou API, não problema de prompt
2. Modo API selecionado mas `NANOBANANA_API_KEY` ausente — impossível continuar
