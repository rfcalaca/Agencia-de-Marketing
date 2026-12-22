---
name: Voice Over
id: 07-voice-over
type: post-production
platform: xtts-v2 + f5-tts + ffmpeg
---

# Voice Over — XTTS v2 + F5-TTS + ffmpeg

## Descrição

Skill de pós-produção que adiciona áudio (narração ou falas de personagens) a um vídeo gerado. Usa clonagem de voz com amostras reais do locutor e ffmpeg para mixar ao vídeo final.

Pode operar em dois modos:
- **narração**: uma voz única narra a cena por cima do vídeo
- **personagens**: cada personagem tem uma voz distinta, com falas intercaladas no tempo

## Stack de TTS

| Idioma | Motor | Motivo |
|--------|-------|--------|
| **pt-BR** | XTTS v2 (Coqui) | Melhor clonagem em português — mantém sotaque nativo |
| **en-US** | F5-TTS (original) | Excelente clonagem em inglês |

> F5-TTS com modelos fine-tunados para pt-BR **não funciona bem** — gera fala aleatória ou sotaque americano. Usar sempre XTTS v2 para português.

## Instalação

### XTTS v2 (pt-BR)
```bash
# Requer Python 3.11 + torch 2.3.0 (não compatível com Python 3.14 ou torch 2.6+)
/opt/homebrew/bin/python3.11 -m venv ~/venvs/xtts
~/venvs/xtts/bin/pip install TTS
~/venvs/xtts/bin/pip install "transformers==4.40.0"
~/venvs/xtts/bin/pip install "torch==2.3.0" "torchaudio==2.3.0"
```

### F5-TTS (en-US)
```bash
pip3 install f5-tts --break-system-packages
# CLI: f5-tts_infer-cli
```

## Preparação da Voz de Referência

1. Obter um vídeo/áudio do locutor (YouTube, gravação, etc.)
2. Extrair o áudio:
```bash
yt-dlp -x --audio-format wav -o "locutor-ref.%(ext)s" "URL_DO_VIDEO"
```
3. Transcrever para obter o texto exato:
```bash
whisper locutor-ref.wav --language pt --model small --output_format srt --output_dir .
```
4. Recortar o melhor trecho (10-12s, fala clara, sem música de fundo):
```bash
ffmpeg -i locutor-ref.wav -ss 0 -t 12 -ar 24000 -ac 1 locutor-clone-ref.wav -y
```

## Geração de Áudio

### pt-BR com XTTS v2

```python
import os
os.environ['COQUI_TOS_AGREED'] = '1'
from TTS.api import TTS

tts = TTS('tts_models/multilingual/multi-dataset/xtts_v2', gpu=False)
tts.tts_to_file(
    text="Texto a ser falado aqui.",
    speaker_wav="locutor-clone-ref.wav",
    language="pt",
    file_path="output.wav"
)
```

**Executar com:**
```bash
COQUI_TOS_AGREED=1 ~/venvs/xtts/bin/python3.11 script_tts.py
```

### en-US com F5-TTS

```bash
f5-tts_infer-cli \
  -m F5TTS_v1_Base \
  -r locutor-ref.wav \
  -s "Texto exato da referência de áudio." \
  -t "Texto a ser gerado em inglês." \
  -o ./output \
  -w output.wav \
  --speed 1.0
```

> **Importante:** sempre passar `-s` com o texto exato do áudio de referência — sem isso o F5-TTS tenta transcrever automaticamente e erra o idioma.

## Mixagem com ffmpeg

### Fala única sobre vídeo
```bash
ffmpeg -i video.mp4 -i fala.wav -c:v copy -c:a aac -shortest video-voiced.mp4
```

### Múltiplas falas com timing
```bash
# Adicionar offset de tempo (ex: fala começa em 3.0s = 3000ms)
ffmpeg -i fala-01.wav -af "adelay=3000|3000" fala-01-delayed.wav

# Mixar todas as falas
ffmpeg \
  -i fala-01-delayed.wav \
  -i fala-02-delayed.wav \
  -filter_complex "[0][1]amix=inputs=2:duration=longest" \
  audio-mix.wav

# Combinar com vídeo
ffmpeg -i video.mp4 -i audio-mix.wav -c:v copy -c:a aac -shortest video-voiced.mp4
```

## Workflow Completo

### Etapa 1 — Roteiro de falas
Gerar com base no briefing:

| # | Tempo (s) | Personagem | Idioma | Fala |
|---|-----------|------------|--------|------|
| 1 | 0.0 | Narrador | pt | "Era mais um domingo de Wilson..." |
| 2 | 3.5 | Samambaia | pt | "Acorda, preguiçoso!" |
| 3 | 7.0 | Wilson | pt | "Quê?! Minha planta?!" |

### Etapa 2 — Gerar áudios
- pt-BR: XTTS v2 com `~/venvs/xtts/bin/python3.11`
- en-US: F5-TTS com `f5-tts_infer-cli`

### Etapa 3 — Mixar com ffmpeg
Aplicar delays e combinar com vídeo.

### Etapa 4 — Output
- `output/{run_id}/audio/fala-{N}.wav` — falas individuais
- `output/{run_id}/audio/audio-mix.wav` — trilha mixada
- `output/{run_id}/videos/{keyword}-voiced.mp4` — vídeo final

## Vozes de Referência Salvas

| Locutor | Arquivo | Trecho | Texto de referência |
|---------|---------|--------|---------------------|
| Wil (Erick) | `wil-clone-ref.wav` | YouTube 6KNET_PJRfg, 0–12s | "fala pessoal e aí como é que vocês estão beleza eu tô gravando aqui pra vocês eu tava criando um negócio aqui eu quero mostrar pra vocês" |

> Guardar referências em `squads/{squad}/_voices/` para reutilização.

## Notas Técnicas

- XTTS v2 demora ~8s para gerar 10s de áudio no M4 16GB (CPU) — aceitável
- F5-TTS demora ~60s para gerar 10s no M4 — mais lento mas qualidade boa em inglês
- Modelos XTTS ficam em `~/.local/share/tts/` após primeiro download
- Não usar F5-TTS com modelos pt-BR fine-tunados (viperdf, traderpedroso) — geram fala incorreta
