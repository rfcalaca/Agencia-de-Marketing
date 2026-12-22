---
name: espionar-concorrente-full
description: Espiona anúncios ativos de concorrentes na Facebook Ads Library. Faz scraping com Playwright, baixa vídeos e imagens, transcreve com Gemini e gera HTML report navegável com insights estratégicos.
type: script
version: "1.0.0"
script:
  path: scripts/main.py
  runtime: python
  dependencies:
    - playwright
    - google-genai
    - httpx
    - jinja2
    - python-dotenv
env:
  - GEMINI_API_KEY
  - ESPIONAR_OUTPUT_PATH
categories:
  - scraping
  - ads
  - intelligence
  - meta
---

# Espionar Concorrente Full

Você tem acesso à skill **espionar-concorrente-full**. A skill **JÁ ESTÁ IMPLEMENTADA** em Python — você invoca via Bash, não precisa escrever código.

## Como invocar

Quando precisar espionar um concorrente no Meta Ads:

1. **Confirma 2 inputs** com o usuário se faltarem:
   - **Nome** (display label, ex: `Hyeser`, `Pedro Sobral`)
   - **URL da Facebook Ads Library** (precisa começar com `https://www.facebook.com/ads/library/...`)

2. **Determina o output path**:
   - Usa `ESPIONAR_OUTPUT_PATH` do ambiente (configurado como `squads/espiao-meta-ads/output/reports`)
   - Passa via `--output-base` ao script

3. **Roda este comando único** (Bash tool, em uma linha):
   ```bash
   cd "/Users/erick/Documents/Software/Agencia 100% AI/Agent_Agency/skills/espionar-concorrente-full" && source .venv/bin/activate && python scripts/main.py --name "<NOME>" --no-headless --max-ads 10 --output-base "<OUTPUT_PATH>" '<URL>'
   ```

   Substitui `<NOME>`, `<OUTPUT_PATH>` e `<URL>`. Aspas **simples** na URL (não duplas — `[ ]` quebram em zsh).
   Use `--max-ads 5` pra teste rápido, `--max-ads 10` default, `--max-ads 20` pra varredura completa.

4. **Aguarda o output** — o script imprime "✓ pronto em Xs" e o caminho do report.html. Pode demorar de 2 a 8 minutos. Use `run_in_background=true` e Monitor pra detectar "✓ pronto" ou "✗" / "Traceback".

5. **Mostra ao usuário** o caminho final. O report.html fica em:
   ```
   <OUTPUT_PATH>/<slug>/<YYYY-MM-DD>/report.html
   ```

## Modos de re-execução

```bash
# Reaproveita transcrições já feitas, só refaz agregação Gemini + render. (~30s)
python scripts/main.py --name "<NOME>" --rerun-only-aggregate --output-base "<OUTPUT_PATH>" '<URL>'

# Reaproveita assets baixados, refaz transcrição + descrição + agregação.
python scripts/main.py --name "<NOME>" --rerun-only-analyze --output-base "<OUTPUT_PATH>" '<URL>'
```

## O que a skill produz

```
<OUTPUT_PATH>/<slug>/<YYYY-MM-DD>/
├── report.html       ← HTML self-contained, abre no browser
├── insights.md       ← resumo executivo markdown
├── index.json        ← metadata estruturada de todos os ads
├── ad-001/
│   ├── meta.json     ← hook, copy, cta, library_id
│   ├── image-1.jpg
│   ├── video-1.mp4
│   ├── transcription.txt
│   └── description.txt
└── ad-NNN/...
```

## Stack de análise

| Tarefa | Ferramenta | Custo |
|--------|-----------|-------|
| Transcrição de vídeos | **Whisper** local (`/opt/homebrew/bin/whisper`) | Zero |
| Descrição de imagens | **Gemini 2.5 Flash** via API | ~US$0,01/imagem |
| Agregação + insights | **Gemini 2.5 Flash** via API | ~US$0,01-0,05/run |

Pré-requisito: `ffmpeg` instalado (`brew install ffmpeg`) — necessário para extrair áudio antes do Whisper.

## Setup do ambiente virtual

Se o `.venv` não existir na pasta da skill:
```bash
cd "/Users/erick/Documents/Software/Agencia 100% AI/Agent_Agency/skills/espionar-concorrente-full"
python3 -m venv .venv
source .venv/bin/activate
pip install -r scripts/requirements.txt
playwright install chromium
```

## Variáveis de ambiente necessárias

- `GEMINI_API_KEY` — Google AI Studio (obrigatório para imagens + agregação)
- `ESPIONAR_OUTPUT_PATH` — pasta base de output (obrigatório)

## Limitações

- **Selectors mudam:** se o scrape vier vazio, atualize `FIND_AD_CARDS_JS` em `scripts/scrape.py`.
- **Login wall:** em algumas regiões, use `--no-headless` e logue manualmente.
- **Custo:** ~US$ 0,10–0,50 por 20 anúncios com Gemini Flash.
- **Padrões com 10+ anúncios:** menos que isso, os patterns detectados são ruído.
