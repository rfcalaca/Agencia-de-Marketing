"""
Gerador de Imagens FLUX.1-schnell GGUF Q4_K_S — ComfyUI API
Squad: dark-mystery-youtube

Usa ComfyUI rodando em localhost:8188 com o nó UnetLoaderGGUF do ComfyUI-GGUF.
Muito mais rápido que diffusers sequential_cpu_offload: modelo fica em memória
entre gerações (~15-30s/imagem vs 8min com diffusers).

Requisitos:
  - ComfyUI rodando: cd ~/ComfyUI && python3.14 main.py --port 8188
  - Modelos em ~/ComfyUI/models/:
      diffusion_models/flux1-schnell-Q4_K_S.gguf
      text_encoders/clip_l.safetensors
      text_encoders/t5xxl_fp8_e4m3fn.safetensors
      vae/ae.safetensors
"""

import json
import os
import sys
import time
import urllib.request
import urllib.error

SQUAD_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CENAS_JSON = os.path.join(SQUAD_ROOT, "pipeline/data/cenas.json")

COMFYUI_URL = "http://127.0.0.1:8188"

WIDTH    = 1024
HEIGHT   = 576    # 16:9 — FFmpeg escala para 1920x1080
STEPS    = 4
GUIDANCE = 1.0
SEED     = 42

# Prompts chegam completos do gerador-cenas — sem sufixo adicional para evitar conflito


FLUX_GGUF_WORKFLOW = {
    "1": {
        "class_type": "UnetLoaderGGUF",
        "inputs": {
            "unet_name": "flux1-schnell-Q4_K_S.gguf"
        }
    },
    "2": {
        "class_type": "DualCLIPLoader",
        "inputs": {
            "clip_name1": "t5xxl_fp8_e4m3fn.safetensors",
            "clip_name2": "clip_l.safetensors",
            "type": "flux",
            "device": "default"
        }
    },
    "3": {
        "class_type": "VAELoader",
        "inputs": {
            "vae_name": "ae.safetensors"
        }
    },
    "4": {
        "class_type": "CLIPTextEncode",
        "inputs": {
            "text": "__PROMPT__",
            "clip": ["2", 0]
        }
    },
    "5": {
        "class_type": "EmptyLatentImage",
        "inputs": {
            "width": WIDTH,
            "height": HEIGHT,
            "batch_size": 1
        }
    },
    "6": {
        "class_type": "KSampler",
        "inputs": {
            "model": ["1", 0],
            "positive": ["4", 0],
            "negative": ["7", 0],
            "latent_image": ["5", 0],
            "seed": SEED,
            "steps": STEPS,
            "cfg": GUIDANCE,
            "sampler_name": "euler",
            "scheduler": "simple",
            "denoise": 1.0
        }
    },
    "7": {
        "class_type": "CLIPTextEncode",
        "inputs": {
            "text": "",
            "clip": ["2", 0]
        }
    },
    "8": {
        "class_type": "VAEDecode",
        "inputs": {
            "samples": ["6", 0],
            "vae": ["3", 0]
        }
    },
    "9": {
        "class_type": "SaveImage",
        "inputs": {
            "images": ["8", 0],
            "filename_prefix": "__FILENAME__"
        }
    }
}


def check_comfyui():
    try:
        with urllib.request.urlopen(f"{COMFYUI_URL}/system_stats", timeout=5) as r:
            return r.status == 200
    except Exception:
        return False


def queue_prompt(workflow: dict) -> str:
    payload = json.dumps({"prompt": workflow, "client_id": "dark-mystery-squad"}).encode()
    req = urllib.request.Request(
        f"{COMFYUI_URL}/prompt",
        data=payload,
        headers={"Content-Type": "application/json"},
        method="POST"
    )
    with urllib.request.urlopen(req, timeout=30) as r:
        result = json.loads(r.read())
        return result["prompt_id"]


def wait_for_prompt(prompt_id: str, timeout: int = 300) -> bool:
    """Aguarda o prompt ser processado pela fila do ComfyUI."""
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            with urllib.request.urlopen(f"{COMFYUI_URL}/history/{prompt_id}", timeout=10) as r:
                history = json.loads(r.read())
                if prompt_id in history:
                    outputs = history[prompt_id].get("outputs", {})
                    if outputs:
                        return True
        except Exception:
            pass
        time.sleep(2)
    return False


def get_output_image(prompt_id: str) -> bytes | None:
    """Recupera a imagem gerada do histórico do ComfyUI."""
    try:
        with urllib.request.urlopen(f"{COMFYUI_URL}/history/{prompt_id}", timeout=10) as r:
            history = json.loads(r.read())
            if prompt_id not in history:
                return None
            outputs = history[prompt_id].get("outputs", {})
            for node_id, node_output in outputs.items():
                images = node_output.get("images", [])
                if images:
                    img_info = images[0]
                    filename = img_info["filename"]
                    subfolder = img_info.get("subfolder", "")
                    params = f"filename={urllib.parse.quote(filename)}&subfolder={urllib.parse.quote(subfolder)}&type=output"
                    with urllib.request.urlopen(f"{COMFYUI_URL}/view?{params}", timeout=30) as img_r:
                        return img_r.read()
    except Exception as e:
        print(f"   Erro ao recuperar imagem: {e}")
    return None


def main():
    import urllib.parse

    if not check_comfyui():
        print("❌ ComfyUI não está rodando em localhost:8188")
        print("   Inicie com: cd ~/ComfyUI && python3.14 main.py --port 8188")
        sys.exit(1)

    print("✅ ComfyUI conectado em localhost:8188")

    with open(CENAS_JSON, encoding="utf-8") as f:
        data = json.load(f)

    output_dir = os.path.join(SQUAD_ROOT, data["video"]["output_dir"])
    total = data["video"]["total_cenas"]
    images_dir = os.path.join(output_dir, "images")
    os.makedirs(images_dir, exist_ok=True)

    print(f"\n🖼️  Gerador FLUX.1-schnell GGUF Q4_K_S — ComfyUI API")
    print(f"   Resolução: {WIDTH}x{HEIGHT} | Steps: {STEPS} | Seed: {SEED}")
    print(f"   Total: {total} cenas\n")

    erros = []
    tempo_total = 0.0

    for cena in data["cenas"]:
        cena_id = cena["id"]
        prompt  = cena["imagem"]["prompt"]
        arquivo = os.path.join(output_dir, cena["imagem"]["arquivo_saida"])

        if os.path.exists(arquivo) and os.path.getsize(arquivo) > 10_000:
            print(f"[{cena_id}/{total}] ⏭️  Já existe — pulando")
            continue

        print(f"[{cena_id}/{total}] Gerando...", end=" ", flush=True)
        t0 = time.time()

        try:
            os.makedirs(os.path.dirname(arquivo), exist_ok=True)

            # Montar workflow com prompt e nome de arquivo únicos
            padded = cena_id if isinstance(cena_id, str) else f"{cena_id:02d}"
            filename_prefix = f"dark_mystery_{padded}"
            full_prompt = prompt

            workflow = json.loads(json.dumps(FLUX_GGUF_WORKFLOW))
            workflow["4"]["inputs"]["text"] = full_prompt
            workflow["6"]["inputs"]["seed"] = SEED + int(str(cena_id).replace("cena-", "").lstrip("0") or "0")
            workflow["9"]["inputs"]["filename_prefix"] = filename_prefix

            prompt_id = queue_prompt(workflow)
            ok = wait_for_prompt(prompt_id, timeout=600)

            if not ok:
                raise TimeoutError("ComfyUI demorou mais de 600s")

            img_bytes = get_output_image(prompt_id)
            if not img_bytes:
                raise RuntimeError("Imagem não encontrada no histórico")

            with open(arquivo, "wb") as f:
                f.write(img_bytes)

            size_kb = os.path.getsize(arquivo) / 1024
            elapsed = time.time() - t0
            tempo_total += elapsed
            print(f"✅ {size_kb:.0f}KB | {elapsed:.0f}s")

        except Exception as e:
            elapsed = time.time() - t0
            tempo_total += elapsed
            print(f"❌ {e}")
            erros.append(cena_id)

    geradas = total - len(erros)
    mins = int(tempo_total // 60)
    segs = int(tempo_total % 60)
    media = tempo_total / max(1, geradas)

    print(f"\n{'='*50}")
    print(f"✅ Geração concluída")
    print(f"   Imagens: {geradas}/{total} | Tempo: {mins}min {segs}s | Média: {media:.0f}s/img")
    if erros:
        print(f"   ❌ Falhas: {', '.join(str(e) for e in erros)}")
    print(f"   Arquivos em: {output_dir}/images/")
    print(f"{'='*50}\n")


if __name__ == "__main__":
    main()
