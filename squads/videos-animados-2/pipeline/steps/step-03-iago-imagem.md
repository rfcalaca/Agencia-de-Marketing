---
execution: subagent
agent: iago-imagem
model_tier: powerful
inputFile: squads/videos-animados-2/pipeline/data/image-mode.md
outputFile: squads/videos-animados-2/output/images/
---

# Step 03: Geração de Imagens

## Context Loading

Carregar antes de executar:
- `squads/videos-animados-2/pipeline/data/image-mode.md` — modo selecionado e descrições de imagem
- `squads/videos-animados-2/pipeline/data/batch-config.md` — número de imagens e briefing
- `_opensquad/_memory/xai-api-key.txt` — chave Grok Aurora (se modo API)
- `_opensquad/_memory/fal-api-key.txt` — chave Flux fal.ai (se modo API, fallback)
- `squads/videos-animados-2/agents/iago-imagem.agent.md` — persona e princípios

## Instructions

### Process

1. Ler `image-mode.md` para identificar o modo (API ou NanoBanana 2).

2. **Se modo API** (Grok Aurora / Flux):
   - Verificar chaves de API em `_opensquad/_memory/`
   - Para cada imagem: construir prompt em inglês + sufixo de qualidade
   - Chamar Grok Aurora → Flux como fallback
   - Verificar arquivo: existe e > 50KB
   - Salvar como `output/YYYY-MM-DD/images/ref-NN.png`

3. **Se modo NanoBanana 2**:
   - Navegar para `higgsfield.ai/image/nano_banana_2`
   - Confirmar settings: 9:16, 2K unlimited ON
   - Para cada imagem: limpar barra (seletor de IMAGEM), digitar, gerar, aguardar 7s, baixar
   - Salvar como `output/YYYY-MM-DD/images/ref-NN.png`

4. Gerar `output/YYYY-MM-DD/images/image-report.md` com status por imagem.

## Output Format

```
output/YYYY-MM-DD/images/
├── ref-01.png
├── ref-02.png
└── image-report.md
```

## Output Example

```
Geração de imagens concluída:
✅ ref-01.png — 312KB (Grok Aurora)
✅ ref-02.png — 287KB (Grok Aurora)
⚠ ref-03.png — Placeholder (timeout após 2 tentativas)

image-report.md salvo.
```

## Veto Conditions

Rejeitar e retentar se ANY for verdadeiro:
1. Arquivo < 50KB (erro silencioso de API)
2. Modo de imagem "text-to-video" — este step não deve executar nesse caso

## Quality Criteria

- [ ] Modo de imagem lido do arquivo (não assumido)
- [ ] Chaves de API verificadas antes de chamar
- [ ] Cada arquivo verificado: existe e > 50KB
- [ ] Nomenclatura `ref-NN.png` respeitada
- [ ] image-report.md salvo com status completo
