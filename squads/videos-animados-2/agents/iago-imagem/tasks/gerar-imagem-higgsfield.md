---
task: "Gerar Imagem no Higgsfield NanoBanana 2"
order: 2
input: |
  - image_mode: Deve ser "NanoBanana 2" para esta task
  - batch_config: Número de imagens, descrições de cena
  - browser: Sessão Playwright ativa
output: |
  - images: ref-01.png ... em output/YYYY-MM-DD/images/ (movidas de /reference/)
  - image_report: image-report.md
---

# Gerar Imagem no Higgsfield NanoBanana 2

Controla o browser via Playwright para gerar imagens no Higgsfield NanoBanana 2.

## Process

1. **Navegar** para `higgsfield.ai/image/nano_banana_2`.

2. **Confirmar settings**:
   - Aspect ratio: 9:16
   - Image count: 1 (ou conforme configuração do lote)
   - Quality: 2K unlimited ON
   - Extra free gens: OFF

3. **Para cada imagem do lote**:

   a. **Limpar barra de prompt via JS** (seletor de IMAGEM — diferente do vídeo):
   ```javascript
   const editor = document.querySelector('[id="hf:tour-image-prompt"][contenteditable]')
     || document.querySelector('[contenteditable="true"]');
   editor.innerHTML = '<p><br></p>';
   editor.dispatchEvent(new Event('input', { bubbles: true }));
   ```

   b. **Screenshot** para confirmar barra vazia. Se não vazia: limpar novamente.

   c. **Digitar prompt** com `slowly: true`.

   d. **Clicar Gerar**.

   e. **Executar JS clear** imediatamente após clicar.

   f. **Aguardar 7 segundos** (NanoBanana 2 é mais rápido que Seedance).

   g. **Verificar geração**: confirmar imagem apareceu na tela.

   h. **Salvar imagem**: clicar no botão de download ou right-click → Save.

   i. **Mover** para `squads/videos-animados-2/output/YYYY-MM-DD/images/ref-{NN}.png`.

   j. **Verificar** tamanho do arquivo (> 50KB).

4. **Salvar relatório** em `output/YYYY-MM-DD/images/image-report.md`.

## Output Format

```yaml
# Image Report — NanoBanana 2
date: YYYY-MM-DD
total: N
generated: N
failed: N
```

## Output Example

```markdown
# Image Report — NanoBanana 2 — 2026-04-23

| # | Arquivo    | Status    | Tamanho | Prompt (resumo)              |
|---|------------|-----------|---------|------------------------------|
| 1 | ref-01.png | ✅ Gerada | 445KB   | Woman walking Tokyo night... |
| 2 | ref-02.png | ✅ Gerada | 512KB   | Coffee macro extreme close...|
| 3 | ref-03.png | ❌ Falhou | —       | Timeout 7s, barra não limpou |
```

## Quality Criteria

- [ ] Settings confirmados na interface antes de gerar
- [ ] JS clear executado com seletor de IMAGEM (não de vídeo)
- [ ] Screenshot de confirmação antes de digitar
- [ ] Arquivo verificado: existe e > 50KB
- [ ] Nomenclatura `ref-[NN].png` respeitada
- [ ] Relatório salvo com status por imagem

## Veto Conditions

Rejeitar e retentar se ANY for verdadeiro:
1. Barra de prompt não está visualmente vazia antes de digitar
2. Arquivo salvo com tamanho < 50KB
