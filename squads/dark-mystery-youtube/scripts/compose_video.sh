#!/bin/bash
# Compositor de Vídeo — FFmpeg Dark
# Squad: dark-mystery-youtube
# Monta o vídeo final: cenas + trilha sutil + efeito fuligem

set -e

SQUAD_DIR="squads/dark-mystery-youtube"
CENAS_JSON="$SQUAD_DIR/pipeline/data/cenas.json"
ASSETS_DIR="$SQUAD_DIR/pipeline/assets"

# Ler output_dir do cenas.json
OUTPUT_DIR=$(python3 -c "import json; d=json.load(open('$CENAS_JSON')); print(d['video']['output_dir'])")
OUTPUT_DIR="$SQUAD_DIR/$OUTPUT_DIR"

echo ""
echo "🎬 Compositor de Vídeo Dark — FFmpeg"
echo "   Output dir: $OUTPUT_DIR"
echo ""

mkdir -p "$OUTPUT_DIR/clips"

# ─────────────────────────────────────────
# FASE 1: Gerar smoke overlay sintético (se não existir)
# ─────────────────────────────────────────
SMOKE="$ASSETS_DIR/smoke-overlay.webm"
if [ ! -f "$SMOKE" ]; then
    echo "🌫️  Gerando smoke overlay sintético..."
    ffmpeg -y -f lavfi \
        -i "nullsrc=size=1920x1080:rate=30,geq=lum='if(gt(random(0),0.85),random(1)*60,0)':cb=128:cr=128" \
        -t 90 \
        -vf "format=yuva420p,colorchannelmixer=aa=0.10,boxblur=6:6" \
        -c:v libvpx-vp9 -auto-alt-ref 0 -b:v 500k \
        "$SMOKE" \
        -loglevel error
    echo "   ✅ Smoke overlay criado em $SMOKE"
fi

# ─────────────────────────────────────────
# FASE 2: Montar clips individuais (imagem + áudio por cena)
# ─────────────────────────────────────────
echo ""
echo "📽️  Montando clips por cena..."
TOTAL=$(python3 -c "import json; d=json.load(open('$CENAS_JSON')); print(d['video']['total_cenas'])")

for i in $(seq 1 $TOTAL); do
    PADDED=$(printf '%02d' $i)
    IMG="$OUTPUT_DIR/images/cena-$PADDED.png"
    AUD="$OUTPUT_DIR/audio/cena-$PADDED.wav"
    CLIP="$OUTPUT_DIR/clips/cena-$PADDED.mp4"

    if [ ! -f "$IMG" ]; then
        echo "  ⚠️  Imagem não encontrada: $IMG — pulando cena $PADDED"
        continue
    fi
    if [ ! -f "$AUD" ]; then
        echo "  ⚠️  Áudio não encontrado: $AUD — pulando cena $PADDED"
        continue
    fi
    if [ -f "$CLIP" ]; then
        echo "  ⏭️  [$PADDED/$TOTAL] Clip já existe — pulando"
        continue
    fi

    echo "  [$PADDED/$TOTAL] Montando cena $PADDED..."
    ffmpeg -y \
        -loop 1 -i "$IMG" \
        -i "$AUD" \
        -c:v libx264 -tune stillimage -preset fast \
        -c:a aac -b:a 192k \
        -pix_fmt yuv420p \
        -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1" \
        -shortest \
        "$CLIP" \
        -loglevel error
done

# ─────────────────────────────────────────
# FASE 3: Gerar lista de concatenação
# ─────────────────────────────────────────
echo ""
echo "📋 Gerando lista de concatenação..."
CONCAT_LIST="$OUTPUT_DIR/concat_list.txt"
> "$CONCAT_LIST"

for i in $(seq 1 $TOTAL); do
    PADDED=$(printf '%02d' $i)
    CLIP="$OUTPUT_DIR/clips/cena-$PADDED.mp4"
    if [ -f "$CLIP" ]; then
        echo "file '$(realpath $CLIP)'" >> "$CONCAT_LIST"
    fi
done

CLIPS_COUNT=$(wc -l < "$CONCAT_LIST")
echo "   ✅ $CLIPS_COUNT clips prontos para concatenação"

# ─────────────────────────────────────────
# FASE 4: Concatenar todas as cenas
# ─────────────────────────────────────────
echo ""
echo "🔗 Concatenando cenas..."
ffmpeg -y \
    -f concat -safe 0 \
    -i "$CONCAT_LIST" \
    -c copy \
    "$OUTPUT_DIR/video-sem-trilha.mp4" \
    -loglevel error
echo "   ✅ Vídeo base criado"

# ─────────────────────────────────────────
# FASE 5: Adicionar trilha sonora de fundo
# ─────────────────────────────────────────
SOUNDTRACK=$(ls "$ASSETS_DIR"/*.mp3 "$ASSETS_DIR"/*.wav 2>/dev/null | head -1)

if [ -n "$SOUNDTRACK" ]; then
    echo ""
    echo "🎵 Adicionando trilha sonora: $(basename $SOUNDTRACK)"
    ffmpeg -y \
        -i "$OUTPUT_DIR/video-sem-trilha.mp4" \
        -stream_loop -1 -i "$SOUNDTRACK" \
        -filter_complex "[1:a]volume=0.08[bg];[0:a][bg]amix=inputs=2:duration=first:dropout_transition=3[aout]" \
        -map 0:v -map "[aout]" \
        -c:v copy -c:a aac -b:a 192k \
        -shortest \
        "$OUTPUT_DIR/video-com-trilha.mp4" \
        -loglevel error
    echo "   ✅ Trilha adicionada (volume 0.08)"
else
    echo ""
    echo "⚠️  Nenhuma trilha encontrada em $ASSETS_DIR — montando sem música"
    cp "$OUTPUT_DIR/video-sem-trilha.mp4" "$OUTPUT_DIR/video-com-trilha.mp4"
fi

# ─────────────────────────────────────────
# FASE 6: Aplicar efeito de fuligem (smoke overlay)
# ─────────────────────────────────────────
echo ""
echo "🌫️  Aplicando efeito de fuligem..."
ffmpeg -y \
    -i "$OUTPUT_DIR/video-com-trilha.mp4" \
    -stream_loop -1 -i "$SMOKE" \
    -filter_complex "
        [1:v]scale=1920:1080,
             format=rgba,
             colorchannelmixer=aa=0.15[smoke];
        [0:v][smoke]blend=all_mode=screen:all_opacity=0.15[vout]
    " \
    -map "[vout]" -map 0:a \
    -c:v libx264 -preset slow -crf 18 \
    -c:a copy \
    -pix_fmt yuv420p \
    -shortest \
    "$OUTPUT_DIR/dark-mystery.mp4" \
    -loglevel error
echo "   ✅ Efeito fuligem aplicado (opacidade 15%, modo screen)"

# ─────────────────────────────────────────
# FASE 7: Validar e reportar
# ─────────────────────────────────────────
echo ""
echo "🔍 Validando vídeo final..."
python3 - <<EOF
import subprocess, json

result = subprocess.run(
    ["ffprobe", "-v", "quiet", "-print_format", "json",
     "-show_format", "-show_streams", "$OUTPUT_DIR/dark-mystery.mp4"],
    capture_output=True, text=True
)
data = json.loads(result.stdout)
fmt = data["format"]
duracao = float(fmt["duration"])
mins = int(duracao // 60)
segs = int(duracao % 60)
size_mb = int(fmt["size"]) / 1024 / 1024

print(f"\n{'='*50}")
print(f"✅ Vídeo dark montado com sucesso!")
print(f"")
print(f"   Arquivo: $OUTPUT_DIR/dark-mystery.mp4")
print(f"   Duração: {mins}min {segs}s")
print(f"   Tamanho: {size_mb:.1f} MB")

for s in data["streams"]:
    if s["codec_type"] == "video":
        print(f"   Vídeo: {s['codec_name']} {s['width']}x{s['height']} @ {s['r_frame_rate']}fps")
    elif s["codec_type"] == "audio":
        print(f"   Áudio: {s['codec_name']} {s['sample_rate']}Hz {s['channels']}ch")

print(f"")
print(f"   🎬 Pronto para upload no YouTube!")
print(f"{'='*50}\n")
EOF
