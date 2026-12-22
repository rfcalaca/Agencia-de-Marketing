---
execution: inline
condition: "audio-config != C"
inputFile: squads/videos-animados-2/pipeline/data/audio-config.md
outputFile: squads/videos-animados-2/output/YYYY-MM-DD/audio/
---

# Step 10: Geração de Áudio e Voice Over

## Context Loading

- `squads/videos-animados-2/pipeline/data/audio-config.md` — modo de áudio (A, B ou C)
- `squads/videos-animados-2/pipeline/data/batch-config.md` — número de vídeos e briefing
- `squads/videos-animados-2/pipeline/data/prompts.md` — prompts aprovados (referência para o conteúdo das falas)

## Condição de Execução

Se `audio-config.md` indicar **Modo C (sem áudio)**: pular este step inteiramente e ir para Step 11.

## Instructions

### Modo A — Diálogo entre personagens

1. Ler o briefing em `batch-config.md` e os prompts em `prompts.md` para entender as cenas.
2. Escrever o roteiro de falas para cada vídeo do lote (quem fala, o quê, em qual momento).
3. Gerar voz para cada personagem:
   - **pt-BR**: XTTS v2
     ```bash
     python -c "
     from TTS.api import TTS
     tts = TTS('tts_models/multilingual/multi-dataset/xtts_v2')
     tts.tts_to_file(text='{fala}', speaker_wav='squads/videos-animados-2/_voices/wil-clone-ref.wav', language='pt', file_path='{output_path}')
     "
     ```
   - **en-US**: F5-TTS
     ```bash
     f5-tts_infer-cli \
       --model F5TTS_v1_Base \
       --ref_audio squads/videos-animados-2/_voices/wil-clone-ref.wav \
       --ref_text "{texto_ref}" \
       --gen_text "{fala_em_ingles}" \
       --output_dir output/YYYY-MM-DD/audio/
     ```
   - Personagens secundários: edge-tts
     ```bash
     edge-tts --voice pt-BR-FranciscaNeural --text "{fala}" --write-media output/YYYY-MM-DD/audio/personagem-NN.mp3
     ```
4. Mixar todas as falas com delays conforme timing do roteiro usando ffmpeg:
   ```bash
   ffmpeg -i {video.mp4} -i {voz1.wav} -i {voz2.wav} \
     -filter_complex "[1:a]adelay={delay1}|{delay1}[a1];[2:a]adelay={delay2}|{delay2}[a2];[a1][a2]amix=inputs=2[aout]" \
     -map 0:v -map "[aout]" -c:v copy output/YYYY-MM-DD/audio/video-NN-audio.mp4
   ```
5. Salvar cada faixa individual em `output/YYYY-MM-DD/audio/voz-NN-personagem.wav`.

### Modo B — Sons da cena

1. Identificar os sons necessários por vídeo a partir dos prompts (onomatopeias, ambiente, efeitos).
2. Gerar ou localizar efeitos sonoros apropriados.
3. Mixar com ffmpeg sobre o vídeo correspondente.
4. Salvar em `output/YYYY-MM-DD/audio/sfx-NN.wav`.

## Output Format

```
[1/3] ✅ Áudio gerado: voz-01-personagem-a.wav (4.2s) + voz-01-personagem-b.wav (3.8s)
[2/3] ✅ Áudio gerado: voz-02-main.wav (6.1s)
[3/3] ❌ Falha na geração de áudio para vídeo 3 — {motivo}
```

## Checkpoint de Lipsync (ao final deste step)

Após concluir a geração de áudio, **perguntar ao usuário**:

---
**Deseja aplicar lipsync nos vídeos com diálogo?**

- **(S) Sim** — continuar para Step 10b (Lipsync)
  - Qual ferramenta para cada vídeo?
    - **Wav2Lip** — vídeo já gerado no Higgsfield (rosto visível e frontal)
    - **SadTalker** — imagem estática a ser animada (substitui o vídeo do Higgsfield para essa cena)
- **(N) Não** — pular Step 10b e ir direto para Step 11 (Revisão)

Se sim, salvar decisão em `pipeline/data/lipsync-config.md` antes de continuar.

---

## Output de lipsync-config.md (se usuário confirmar)

```markdown
# Lipsync Config
**Run ID:** YYYY-MM-DD
**Data:** YYYY-MM-DD

## Itens

| # | Ferramenta  | Input Principal                        | Áudio                              |
|---|-------------|----------------------------------------|------------------------------------|
| 1 | wav2lip     | output/YYYY-MM-DD/keyword-01.mp4       | output/YYYY-MM-DD/audio/voz-01.wav |
| 2 | sadtalker   | output/YYYY-MM-DD/images/ref-02.png    | output/YYYY-MM-DD/audio/voz-02.wav |
| 3 | wav2lip     | output/YYYY-MM-DD/keyword-03.mp4       | output/YYYY-MM-DD/audio/voz-03.wav |
```

## Quality Criteria

- [ ] Modo lido de audio-config.md (não assumido)
- [ ] Vozes geradas com ferramenta correta por idioma (XTTS v2 pt-BR / F5-TTS en-US)
- [ ] Cada arquivo de áudio verificado: existe e > 10KB
- [ ] Mixagem com ffmpeg executada para cada vídeo do lote
- [ ] Checkpoint de lipsync apresentado ao usuário ao final
- [ ] lipsync-config.md salvo se usuário confirmar lipsync
