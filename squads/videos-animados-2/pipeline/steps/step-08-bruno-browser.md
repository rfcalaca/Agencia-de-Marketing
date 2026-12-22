---
execution: inline
agent: bruno-browser
inputFile: squads/videos-animados-2/pipeline/data/prompts.md
outputFile: squads/videos-animados-2/output/
---

# Step 08: Geração no Higgsfield

## Context Loading

- `squads/videos-animados-2/pipeline/data/prompts.md` — prompts aprovados
- `squads/videos-animados-2/pipeline/data/session-resume.md` — estado da sessão
- `squads/videos-animados-2/pipeline/data/image-mode.md` — modo de imagem
- `squads/videos-animados-2/output/YYYY-MM-DD/images/` — imagens de referência (se image-to-video)
- `squads/videos-animados-2/agents/bruno-browser.agent.md` — persona e fluxo

## Instructions

### Process

**Fase 1 — Configurar sessão (uma vez por lote):**
1. Navegar para `higgsfield.ai/create/video/`
2. Confirmar: Seedance 2.0 Fast | 9:16 | **duração conforme batch-config.md (8s ou 15s)** | 720p | Reference OFF (ou ON se image-to-video)
3. Capturar screenshot dos settings confirmados

**Fase 2 — Para cada prompt pendente no SESSION-RESUME:**

1. **Se image-to-video**: Fazer upload da imagem `ref-NN.png` via botão de referência.

2. **Limpar barra via JS** (seletor de VÍDEO):
   ```javascript
   const editor = document.querySelector('[id="hf:tour-video-prompt"][contenteditable]')
     || document.querySelector('[contenteditable="true"]');
   editor.innerHTML = '<p><br></p>';
   editor.dispatchEvent(new Event('input', { bubbles: true }));
   ```

3. **Screenshot** para confirmar barra vazia. Se não vazia: limpar novamente.

4. **Digitar prompt** com `slowly: true`.

5. **Clicar Gerar**.

6. **Executar JS clear** imediatamente após clicar.

7. **Poll a cada 15s** até botão de download aparecer (timeout: 480s / 8 min).

8. **Clicar download** e aguardar evento de download.

9. **Renomear** para `[keyword]-[NN].mp4` e mover para `output/YYYY-MM-DD/`.

10. **Verificar**: arquivo existe e > 1MB.

11. **Informar Sara Session**: atualizar SESSION-RESUME com status e "Last known state".

12. **Repetir** para próximo prompt.

## Output Format

```
[N/Total] ✅ {keyword}-{NN}.mp4 salvo ({size}MB) — {tempo de geração}s
[N/Total] ❌ {keyword}-{NN} falhou — {motivo}
```

## Output Example

```
Iniciando sessão Higgsfield Seedance 2.0...
✅ Settings confirmados: 9:16 | 8s | 720p | Seedance 2.0 Fast

[1/3] Limpando barra... ✓ | Prompt digitado (87w)... ✓ | Gerando...
  → Poll 15s: aguardando... 30s: aguardando... 95s: download disponível ✓
[1/3] ✅ tokyo-night-01.mp4 salvo (42MB) em output/2026-04-23/

[2/3] Limpando barra... ✓ | Prompt digitado (92w)... ✓ | Gerando...
  → Poll 15s: aguardando... 75s: download disponível ✓
[2/3] ✅ coffee-macro-02.mp4 salvo (38MB) em output/2026-04-23/

[3/3] Limpando barra... ✓ | Prompt digitado (78w)... ✓ | Gerando...
  → Poll 15s... 30s... 480s: timeout ❌
[3/3] ❌ walking-alley-03 falhou — timeout 8min sem botão de download

Lote concluído: 2/3 ✅ | 1/3 ❌
```

## Veto Conditions

Rejeitar e parar se ANY for verdadeiro:
1. Modelo na interface não é Seedance 2.0
2. Aspect ratio diferente de 9:16

## Quality Criteria

- [ ] Settings confirmados antes do primeiro prompt
- [ ] JS clear com seletor de vídeo `hf:tour-video-prompt`
- [ ] Screenshot após cada JS clear
- [ ] JS clear executado após clicar Gerar
- [ ] Poll a cada 15s com timeout de 8min
- [ ] Arquivo .mp4 > 1MB verificado
- [ ] Nomenclatura `[keyword]-[NN].mp4`
- [ ] Sara Session atualizada após cada vídeo
