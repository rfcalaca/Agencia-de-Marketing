"""
Narrador TTS — edge-tts (Microsoft Antonio Neural, pt-BR)
Squad: dark-mystery-youtube
"""

import asyncio
import json
import os
import subprocess
import sys
import time

SQUAD_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CENAS_JSON = os.path.join(SQUAD_ROOT, "pipeline/data/cenas.json")

VOICE = "pt-BR-AntonioNeural"   # masculina grave, pt-BR
RATE  = "-10%"                  # -10% = ligeiramente mais lento, tom dark
PITCH = "-5Hz"                  # tom ligeiramente mais grave


async def generate_audio(texto: str, arquivo_mp3: str) -> float:
    import edge_tts
    communicate = edge_tts.Communicate(texto, VOICE, rate=RATE, pitch=PITCH)
    await communicate.save(arquivo_mp3)
    return arquivo_mp3


def mp3_to_wav(mp3_path: str, wav_path: str):
    """Converte MP3 para WAV usando ffmpeg."""
    subprocess.run(
        ["ffmpeg", "-y", "-i", mp3_path, "-ar", "24000", "-ac", "1", wav_path],
        check=True, capture_output=True
    )
    os.remove(mp3_path)


async def main_async():
    import edge_tts  # noqa: F401 — valida instalação

    with open(CENAS_JSON, encoding="utf-8") as f:
        data = json.load(f)

    output_dir = os.path.join(SQUAD_ROOT, data["video"]["output_dir"])
    total = data["video"]["total_cenas"]

    audio_dir = os.path.join(output_dir, "audio")
    os.makedirs(audio_dir, exist_ok=True)

    print(f"\n🎙️  Narrador TTS — edge-tts ({VOICE})")
    print(f"   Rate: {RATE} | Pitch: {PITCH}")
    print(f"   Total de cenas: {total}")
    print(f"   Output: {audio_dir}/\n")

    duracao_total = 0.0
    erros = []

    for cena in data["cenas"]:
        cena_id = cena["id"]
        texto = cena["narracao"]["texto_limpo"]
        wav_path = os.path.join(output_dir, cena["narracao"]["arquivo_saida"])
        mp3_path = wav_path.replace(".wav", ".mp3")

        if os.path.exists(wav_path) and os.path.getsize(wav_path) > 1000:
            print(f"[{cena_id}/{total}] ⏭️  Já existe — pulando")
            cena["narracao"]["status"] = "ok"
            continue

        print(f"[{cena_id}/{total}] Gerando cena {cena_id}...", end=" ", flush=True)
        t0 = time.time()

        try:
            os.makedirs(os.path.dirname(wav_path), exist_ok=True)
            await generate_audio(texto, mp3_path)
            mp3_to_wav(mp3_path, wav_path)

            size = os.path.getsize(wav_path)
            # Estimar duração: WAV 24kHz mono 16-bit = 48000 bytes/s
            duracao = size / 48000
            elapsed = time.time() - t0
            duracao_total += duracao

            cena["narracao"]["duracao_real_segundos"] = round(duracao, 2)
            cena["narracao"]["status"] = "ok"
            print(f"✅ ~{duracao:.1f}s | {elapsed:.1f}s")

        except Exception as e:
            print(f"❌ {e}")
            cena["narracao"]["status"] = "erro"
            cena["narracao"]["erro"] = str(e)
            erros.append(cena_id)

    # Calcular durações reais com ffprobe
    print("\nCalculando durações reais com ffprobe...")
    duracao_total = 0.0
    for cena in data["cenas"]:
        if cena["narracao"].get("status") == "ok":
            wav = os.path.join(output_dir, cena["narracao"]["arquivo_saida"])
            try:
                r = subprocess.run(
                    ["ffprobe", "-v", "quiet", "-show_entries", "format=duration",
                     "-of", "default=noprint_wrappers=1:nokey=1", wav],
                    capture_output=True, text=True
                )
                dur = float(r.stdout.strip())
                cena["narracao"]["duracao_real_segundos"] = round(dur, 2)
                duracao_total += dur
            except Exception:
                pass

    with open(CENAS_JSON, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    mins = int(duracao_total // 60)
    segs = int(duracao_total % 60)

    print(f"\n{'='*50}")
    print(f"✅ Narração concluída")
    print(f"   Cenas: {total - len(erros)}/{total} | Duração total: {mins}min {segs}s")
    if erros:
        print(f"   ❌ Falhas: {', '.join(erros)}")
    print(f"   Arquivos em: {audio_dir}/")
    print(f"{'='*50}\n")


def main():
    try:
        import edge_tts  # noqa: F401
    except ImportError:
        print("❌ edge-tts não encontrado. Instale: pip install edge-tts")
        sys.exit(1)
    asyncio.run(main_async())


if __name__ == "__main__":
    main()
