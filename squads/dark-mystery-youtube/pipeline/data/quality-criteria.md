# Critérios de Qualidade — Dark Mystery YouTube

## Roteiro

| Critério | Threshold Mínimo | Threshold Ótimo |
|----------|-----------------|----------------|
| Palavras por cena (narração) | ≤ 20 | ≤ 15 |
| Total de cenas | 40–80 | 50–70 |
| Duração estimada | 6–12 min | 8–10 min |
| Score do revisor | ≥ 6.5 | ≥ 8.0 |
| Hook score | ≥ 7 | ≥ 9 |
| Descritores por prompt FLUX | ≥ 4 | ≥ 6 |
| Prompts em inglês | 100% | 100% |

## Áudio (Kokoro TTS)

| Critério | Threshold |
|----------|-----------|
| Duração real vs estimada | ±20% por cena |
| Sample rate | 24.000 Hz |
| Formato | WAV 16-bit |
| Arquivos corrompidos | 0 |
| Voz usada | am_adam ou am_michael |
| Speed | 0.80–0.90 |

## Imagens (FLUX.1-schnell)

| Critério | Threshold |
|----------|-----------|
| Resolução | 1920×1080 px |
| Formato | PNG |
| Tamanho mínimo | 100 KB |
| Cobertura (imagens/cenas) | 100% |
| Steps de inferência | 4 |
| Guidance scale | 0.0 |

## Vídeo Final (FFmpeg)

| Critério | Threshold |
|----------|-----------|
| Resolução | 1920×1080 |
| Frame rate | 30 fps |
| Codec vídeo | H.264 (libx264) |
| Codec áudio | AAC 192 kbps estéreo |
| Volume trilha de fundo | 0.06–0.10 |
| Opacidade do smoke overlay | 10–20% |
| Sync áudio/imagem | ±0.1s por cena |
| Duração final vs soma de cenas | ±5% |

## Checklist de Entrega

Antes de marcar o pipeline como concluído, verificar:

### Roteiro
- [ ] Aprovado pelo usuário (checkpoint 3)
- [ ] Score revisor ≥ 6.5
- [ ] Hook score ≥ 7
- [ ] Todos os campos preenchidos por cena

### Cenas (JSON)
- [ ] `cenas.json` válido e completo
- [ ] `texto_limpo` sem marcações `[PAUSA]`
- [ ] `output_dir` definido corretamente
- [ ] Nomenclatura de arquivos zero-padded

### Áudio
- [ ] N arquivos WAV == N cenas
- [ ] Nenhum arquivo < 100 bytes
- [ ] Durações reais registradas em `cenas.json`

### Imagens
- [ ] N arquivos PNG == N cenas
- [ ] Resolução 1920×1080 verificada
- [ ] Nenhum arquivo < 100 KB

### Vídeo
- [ ] `dark-mystery.mp4` existe em output_dir
- [ ] Duração verificada com ffprobe
- [ ] Resolução 1920×1080 confirmada
- [ ] Smoke overlay visível mas sutil
- [ ] Trilha sonora audível mas discreta
