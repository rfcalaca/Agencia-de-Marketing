---
task: "Executar Geração de Vídeo"
order: 2
input: |
  - prompt: Texto do prompt aprovado
  - prompt_index: Número do prompt (1, 2, 3...)
  - total_prompts: Total de prompts no lote
  - ref_image_path: Caminho da imagem de referência (se image-to-video)
output: |
  - video_file: Arquivo .mp4 baixado (antes de renomear)
  - generation_confirmed: Boolean — geração completou com sucesso
---

# Executar Geração de Vídeo

Executa o fluxo completo de um prompt: limpar → digitar → gerar → aguardar → baixar.

## Process

1. **Log de progresso**: `[{index}/{total}] Iniciando geração...`

2. **Se image-to-video**: Clicar no botão de upload de imagem de referência e fazer upload de `{ref_image_path}` antes de qualquer outra ação.

3. **Limpar barra de prompt via JS** (seletor de VÍDEO):
   ```javascript
   const editor = document.querySelector('[id="hf:tour-video-prompt"][contenteditable]')
     || document.querySelector('[contenteditable="true"]');
   editor.innerHTML = '<p><br></p>';
   editor.dispatchEvent(new Event('input', { bubbles: true }));
   ```

4. **Screenshot** para confirmar visualmente que a barra está vazia. Se ainda mostrar texto: executar JS clear novamente e re-verificar.

5. **Digitar prompt** com `browser_type` e `slowly: true` (delay entre caracteres).

6. **Clicar botão Gerar** via `browser_click`.

7. **Executar JS clear imediatamente** após clicar Gerar (previne prompt anterior de persistir).

8. **Log**: `[{index}/{total}] Gerando... aguardando download (poll a cada 15s, timeout 8min)`

9. **Poll a cada 15 segundos** até botão de download aparecer:
   ```javascript
   // Verificar se botão de download está visível e habilitado
   const dlBtn = document.querySelector('[data-testid="download-btn"]')
     || document.querySelector('button[aria-label*="download"]')
     || document.querySelector('button[aria-label*="Download"]');
   return dlBtn && !dlBtn.disabled && dlBtn.offsetParent !== null;
   ```
   Timeout máximo: 480 segundos (8 minutos).

10. **Ao aparecer botão**: Clicar via `browser_click`.

11. **Aguardar evento de download** via `browser_wait_for` (evento de download do browser).

12. **Log**: `[{index}/{total}] Download iniciado...`

## Output Format

```
[N/Total] Geração concluída:
- Tempo de geração: Xs
- Botão download: apareceu em Xs
- Arquivo: nome-original.mp4
- Status: ✅ Sucesso / ❌ Timeout / ❌ Erro
```

## Output Example

```
[2/4] Limpando barra de prompt... ✓
[2/4] Barra vazia confirmada (screenshot)... ✓
[2/4] Prompt digitado (87 palavras)... ✓
[2/4] Clicando Gerar... ✓
[2/4] Aguardando geração (poll 15s)...
  → 15s: aguardando...
  → 30s: aguardando...
  → 75s: aguardando...
  → 90s: aguardando...
  → 105s: botão de download apareceu ✓
[2/4] Clicando download... ✓
[2/4] Download concluído: 38MB ✓
```

## Quality Criteria

- [ ] JS clear executado com seletor de vídeo `[id="hf:tour-video-prompt"]`
- [ ] Screenshot após JS clear confirma barra vazia
- [ ] JS clear executado novamente após clicar Gerar
- [ ] Poll a cada 15s (não menos frequente)
- [ ] Timeout mínimo de 8 minutos (480s)
- [ ] Arquivo confirmado como baixado antes de prosseguir

## Veto Conditions

Rejeitar e retentar se ANY for verdadeiro:
1. Barra de prompt não está visualmente vazia após JS clear
2. Timeout de 8 minutos atingido sem botão de download aparecer (reportar falha, não repetir automaticamente)
