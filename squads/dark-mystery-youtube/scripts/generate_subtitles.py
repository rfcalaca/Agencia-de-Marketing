"""
Gerador de Legendas SRT — Dark Mystery YouTube
Squad: dark-mystery-youtube

Lê cenas.json com durações reais (duracao_real_segundos) e gera:
  - dark-mystery.srt  — arquivo de legenda sincronizado
  - dark-mystery-subtitled.mp4 — vídeo final com legendas queimadas (burned-in)

Estilo das legendas:
  - Fonte: Arial Bold, tamanho 20
  - Cor: Branco com borda preta espessa
  - Posição: parte inferior, centralizado
  - Máximo 2 linhas por cena, ~42 chars/linha
"""

import json
import os
import subprocess
import sys
import textwrap

SQUAD_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CENAS_JSON = os.path.join(SQUAD_ROOT, "pipeline/data/cenas.json")


def segundos_para_srt(segundos: float) -> str:
    """Converte segundos para formato SRT: HH:MM:SS,mmm"""
    h = int(segundos // 3600)
    m = int((segundos % 3600) // 60)
    s = int(segundos % 60)
    ms = int((segundos - int(segundos)) * 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def quebrar_texto(texto: str, max_chars: int = 42) -> str:
    """Quebra texto em no máximo 2 linhas de max_chars cada."""
    if len(texto) <= max_chars:
        return texto
    linhas = textwrap.wrap(texto, width=max_chars, break_long_words=False)
    # Máximo 2 linhas — truncar com reticências se necessário
    if len(linhas) > 2:
        linhas = linhas[:2]
        if len(linhas[1]) > max_chars - 3:
            linhas[1] = linhas[1][:max_chars - 3] + "..."
    return "\n".join(linhas)


def gerar_srt(data: dict, output_dir: str) -> str:
    """Gera o arquivo .srt e retorna o caminho."""
    srt_path = os.path.join(output_dir, "dark-mystery.srt")
    linhas = []
    tempo_atual = 0.0

    for i, cena in enumerate(data["cenas"], start=1):
        duracao = cena["narracao"].get("duracao_real_segundos")
        if not duracao:
            # Fallback para estimativa se duracao_real não existir
            duracao = float(cena.get("duracao_estimada", 8))

        texto = cena["narracao"]["texto_limpo"].strip()
        if not texto:
            tempo_atual += duracao
            continue

        inicio = tempo_atual
        fim = tempo_atual + duracao
        tempo_atual = fim

        texto_formatado = quebrar_texto(texto)

        linhas.append(str(i))
        linhas.append(f"{segundos_para_srt(inicio)} --> {segundos_para_srt(fim)}")
        linhas.append(texto_formatado)
        linhas.append("")  # linha em branco entre entradas

    srt_content = "\n".join(linhas)
    with open(srt_path, "w", encoding="utf-8") as f:
        f.write(srt_content)

    return srt_path


def queimar_legendas(video_input: str, srt_path: str, video_output: str):
    """
    Queima as legendas no vídeo usando FFmpeg subtitles filter (libass).
    Usa ffmpeg-full (/opt/homebrew/opt/ffmpeg-full/bin/ffmpeg) que inclui libass.
    Copia SRT e vídeo para /tmp sem espaços para evitar problemas de path no macOS.
    """
    import shutil
    import tempfile

    # ffmpeg-full tem libass (subtitles filter); ffmpeg padrão não tem
    FFMPEG_FULL = "/opt/homebrew/opt/ffmpeg-full/bin/ffmpeg"
    ffmpeg_bin = FFMPEG_FULL if os.path.exists(FFMPEG_FULL) else "ffmpeg"

    # Copiar SRT e vídeo para /tmp (sem espaços no path — limitação do subtitles filter)
    tmp_dir = tempfile.mkdtemp(prefix="darkmystery_")
    tmp_srt = os.path.join(tmp_dir, "sub.srt")
    tmp_in  = os.path.join(tmp_dir, "input.mp4")
    tmp_out = os.path.join(tmp_dir, "output.mp4")

    shutil.copy2(srt_path, tmp_srt)
    shutil.copy2(video_input, tmp_in)

    # force_style: vírgulas separadas normalmente (libass as espera assim via filtergraph)
    style = (
        "FontName=Arial,"
        "FontSize=20,"
        "PrimaryColour=&H00FFFFFF,"
        "OutlineColour=&H00000000,"
        "BackColour=&H80000000,"
        "Bold=1,"
        "Outline=2,"
        "Shadow=1,"
        "Alignment=2,"
        "MarginV=60"
    )

    subprocess.run(
        [
            ffmpeg_bin, "-y",
            "-i", tmp_in,
            "-vf", f"subtitles={tmp_srt}:force_style='{style}'",
            "-c:v", "libx264", "-preset", "fast", "-crf", "18",
            "-c:a", "copy",
            "-pix_fmt", "yuv420p",
            tmp_out,
            "-loglevel", "error"
        ],
        check=True
    )

    # Mover resultado para destino final
    shutil.move(tmp_out, video_output)
    shutil.rmtree(tmp_dir, ignore_errors=True)


def main():
    with open(CENAS_JSON, encoding="utf-8") as f:
        data = json.load(f)

    output_dir = os.path.join(SQUAD_ROOT, data["video"]["output_dir"])
    video_final = os.path.join(output_dir, "dark-mystery.mp4")
    video_com_legenda = os.path.join(output_dir, "dark-mystery-subtitled.mp4")

    if not os.path.exists(video_final):
        print(f"❌ Vídeo não encontrado: {video_final}")
        print("   Execute compose_video.sh primeiro.")
        sys.exit(1)

    total = data["video"]["total_cenas"]
    duracao_total = sum(
        c["narracao"].get("duracao_real_segundos", c.get("duracao_estimada", 8))
        for c in data["cenas"]
    )
    mins = int(duracao_total // 60)
    segs = int(duracao_total % 60)

    print(f"\n📝 Gerador de Legendas SRT — Dark Mystery")
    print(f"   Cenas: {total} | Duração total: {mins}min {segs}s")
    print(f"   Output: {output_dir}/\n")

    # Fase 1: Gerar SRT
    print("1/2 Gerando arquivo SRT...", end=" ", flush=True)
    srt_path = gerar_srt(data, output_dir)
    entradas = len([l for l in open(srt_path).readlines() if l.strip().isdigit()])
    print(f"✅ {entradas} entradas → dark-mystery.srt")

    # Fase 2: Queimar legendas no vídeo
    print("2/2 Queimando legendas no vídeo...", end=" ", flush=True)
    queimar_legendas(video_final, srt_path, video_com_legenda)
    size_mb = os.path.getsize(video_com_legenda) / 1024 / 1024
    print(f"✅ {size_mb:.1f}MB → dark-mystery-subtitled.mp4")

    print(f"\n{'='*50}")
    print(f"✅ Legendas concluídas")
    print(f"   SRT:   {output_dir}/dark-mystery.srt")
    print(f"   Vídeo: {output_dir}/dark-mystery-subtitled.mp4")
    print(f"   (Carregue o SRT separado no YouTube para legendas editáveis)")
    print(f"{'='*50}\n")


if __name__ == "__main__":
    main()
