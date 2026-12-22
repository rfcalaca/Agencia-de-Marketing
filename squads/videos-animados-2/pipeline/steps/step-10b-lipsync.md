---
execution: inline
agent: lucas-lipsync
condition: "lipsync-config exists"
inputFile: squads/videos-animados-2/pipeline/data/lipsync-config.md
outputFile: squads/videos-animados-2/output/YYYY-MM-DD/
---

# Step 10b: Lipsync

## Condição de Execução

Este step só roda se o usuário confirmou lipsync no checkpoint do Step 10 e `pipeline/data/lipsync-config.md` foi criado.

Se o arquivo não existir: pular este step e ir para Step 11.

## Context Loading

- `squads/videos-animados-2/pipeline/data/lipsync-config.md` — modo por item (wav2lip ou sadtalker), paths de input e áudio
- `squads/videos-animados-2/agents/lucas-lipsync.agent.md` — persona, comandos e anti-patterns
- `squads/videos-animados-2/output/YYYY-MM-DD/` — vídeos gerados (Wav2Lip)
- `squads/videos-animados-2/output/YYYY-MM-DD/images/` — imagens de referência (SadTalker)
- `squads/videos-animados-2/output/YYYY-MM-DD/audio/` — áudios gerados no Step 10

## Instructions

### Fase 1 — Verificar instalação

```bash
# Wav2Lip
ls ~/wav2lip/checkpoints/wav2lip_gan.pth

# SadTalker
ls ~/SadTalker/inference.py
```

Se alguma ferramenta necessária para os itens do lote não estiver instalada: informar ao usuário com as instruções abaixo e parar.

**Instalação Wav2Lip:**
```bash
git clone https://github.com/Rudrabha/Wav2Lip.git ~/wav2lip
cd ~/wav2lip && pip install -r requirements.txt
# Baixar checkpoint: https://github.com/Rudrabha/Wav2Lip#getting-the-weights
```

**Instalação SadTalker:**
```bash
git clone https://github.com/OpenTalker/SadTalker.git ~/SadTalker
cd ~/SadTalker && pip install -r requirements.txt
bash scripts/download_models.sh
```

### Fase 2 — Processar cada item do lipsync-config.md

Para cada item da tabela em `lipsync-config.md`:

#### Wav2Lip (vídeo existente → lábios sincronizados)

```bash
cd ~/wav2lip
python inference.py \
  --checkpoint_path checkpoints/wav2lip_gan.pth \
  --face {path_absoluto_video} \
  --audio {path_absoluto_audio} \
  --outfile {path_absoluto_output_lipsync}
```

- Input: `output/YYYY-MM-DD/keyword-NN.mp4`
- Áudio: `output/YYYY-MM-DD/audio/voz-NN.wav`
- Output: `output/YYYY-MM-DD/keyword-NN-lipsync.mp4`

#### SadTalker (imagem estática → rosto animado com lipsync)

```bash
cd ~/SadTalker
python inference.py \
  --driven_audio {path_absoluto_audio} \
  --source_image {path_absoluto_imagem} \
  --result_dir {path_absoluto_dir_output} \
  --still \
  --preprocess full \
  --enhancer gfpgan
```

- Input: `output/YYYY-MM-DD/images/ref-NN.png`
- Áudio: `output/YYYY-MM-DD/audio/voz-NN.wav`
- Output dir: `output/YYYY-MM-DD/` (SadTalker nomeia automaticamente — renomear para `ref-NN-lipsync.mp4` após geração)

### Fase 3 — Verificar e renomear outputs

Para cada item processado:
1. Confirmar que o arquivo output existe em disco
2. Confirmar tamanho > 1MB
3. Para SadTalker: renomear output automático para `ref-NN-lipsync.mp4`

### Fase 4 — Gerar relatório

Salvar `output/YYYY-MM-DD/lipsync-report.md`.

## Output Format

```
Verificando instalação...
✅ Wav2Lip: ~/wav2lip/checkpoints/wav2lip_gan.pth encontrado
✅ SadTalker: ~/SadTalker/inference.py encontrado

[1/3] Wav2Lip: keyword-01.mp4 + voz-01.wav → processando...
[1/3] ✅ keyword-01-lipsync.mp4 salvo (36MB)

[2/3] SadTalker: ref-02.png + voz-02.wav → processando...
[2/3] ✅ ref-02-lipsync.mp4 salvo (28MB)

[3/3] Wav2Lip: keyword-03.mp4 + voz-03.wav → processando...
[3/3] ❌ keyword-03 — rosto não detectado pelo Wav2Lip

Lote concluído: 2/3 ✅ | 1/3 ❌
```

## Output Format — lipsync-report.md

```markdown
# Lipsync Report — YYYY-MM-DD

| # | Ferramenta  | Input                    | Output                        | Tamanho | Status       |
|---|-------------|--------------------------|-------------------------------|---------|--------------|
| 1 | wav2lip     | keyword-01.mp4           | keyword-01-lipsync.mp4        | 36MB    | ✅ Ok        |
| 2 | sadtalker   | ref-02.png               | ref-02-lipsync.mp4            | 28MB    | ✅ Ok        |
| 3 | wav2lip     | keyword-03.mp4           | —                             | —       | ❌ Sem rosto |

## Resultado: 2/3 processados com sucesso
```

## Veto Conditions

Parar e reportar ao usuário se:
1. Ferramenta necessária não instalada (não prosseguir sem confirmação do usuário)
2. `lipsync-config.md` não existe ou está vazio

## Quality Criteria

- [ ] Instalação verificada antes do primeiro item
- [ ] Modo correto por item (wav2lip = vídeo, sadtalker = imagem)
- [ ] Paths absolutos em todos os comandos
- [ ] Sufixo `-lipsync` em todos os outputs
- [ ] Original nunca sobrescrito
- [ ] Output verificado: existe e > 1MB
- [ ] SadTalker outputs renomeados para `ref-NN-lipsync.mp4`
- [ ] lipsync-report.md salvo em `output/YYYY-MM-DD/`
