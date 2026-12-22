---
type: checkpoint
outputFile: squads/videos-animados-2/pipeline/data/image-mode.md
---

# Step 02: Modo de Imagem

O Seedance 2.0 suporta dois modos de geração:

- **Text-to-Video**: apenas o prompt de texto define o vídeo
- **Image-to-Video**: uma imagem é usada como primeiro frame — o modelo anima a partir dela

---

## Qual modo você quer usar neste lote?

**Opção 1 — Sem imagem (text-to-video)**
Gera vídeo somente a partir do prompt de texto. Mais rápido, sem etapa de imagem.

**Opção 2 — Imagem da pasta /reference/**
Você já tem imagens prontas na pasta `reference/` do seu projeto. O Iago Imagem faz o upload de cada imagem como primeiro frame.
*Informe o path: ex. `reference/personagem-01.png`*

**Opção 3 — Gerar via API (Grok Aurora / Flux)**
O Iago Imagem gera as imagens usando Grok Aurora (xAI) como primário e Flux fal.ai como fallback.
*Requer: chave configurada em `_opensquad/_memory/xai-api-key.txt` ou `fal-api-key.txt`*

**Opção 4 — Gerar no Higgsfield NanoBanana 2**
O Iago Imagem abre o browser no Higgsfield NanoBanana 2, gera as imagens e as usa como referência.

---

**Responda:** Qual o modo de imagem para este lote?

Se escolher opção 2 (reference/), informe também o path de cada imagem ao lado do respectivo vídeo.
Se escolher opção 3 ou 4, informe uma breve descrição visual para cada imagem a ser gerada.
