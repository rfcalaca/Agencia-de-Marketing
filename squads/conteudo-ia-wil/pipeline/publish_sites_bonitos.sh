#!/bin/zsh
set -euo pipefail

ROOT="/Users/macbook/Documents/Software/Opensquad"
BASE="$ROOT/squads/conteudo-ia-wil/pipeline/output"
IG_DIR="$BASE/instagram"
YT_DIR="$BASE/youtube"
API_KEY="$(<"$ROOT/_opensquad/_memory/upload-post-api-key.txt")"
USER_NAME="Instagram"
FACEBOOK_USER="Instagram"
THEME="Sites bonitos com Stitch + Claude Code"
REPORT="$IG_DIR/publish-report.md"
TMPDIR_PUB="$(mktemp -d)"
trap 'rm -rf "$TMPDIR_PUB"' EXIT

CAPTION=$'Criar um site e dificil, demorado ou caro demais?\n\nHoje da para fazer diferente.\n\nVoce passa 1 prompt.\nO Stitch cuida do design.\nO Claude Code constroi o site.\n\nResultado: pagina bonita, com cara moderna, feita em minutos usando IA.\n\nSem ter que fazer tudo na mao.\n\nUsei a NovaSpark como referencia visual do nivel de acabamento que da para buscar com esse fluxo.\n\nSe voce quiser, eu posso mostrar o processo inteiro em outro post.\n\nComenta SITE que eu continuo essa série 👇'
HASHTAGS='#stitch #claudecode #sitecomia #webdesigncomia #empreendedorismo #iaparanegocios #landingpage #marketingdigital #founderbr #negociosdigitais #designmoderno #inteligenciaartificial'
CAPTION_IG_FB="${CAPTION}\n\n${HASHTAGS}"
CAPTION_LINKEDIN="$CAPTION"
CAPTION_X='Criar um site e dificil, demorado ou caro demais? Voce passa 1 prompt. O Stitch cuida do design. O Claude Code constroi o site. Resultado: pagina bonita, com cara moderna, feita em minutos usando IA.'
YT_TITLE='Stitch cria. Claude Code entrega.'

typeset -a SLIDES
typeset -a XSLIDES
SLIDES=($IG_DIR/images/slide-<1-9>.png)
XSLIDES=($IG_DIR/images/slide-x-<1-4>.png)
VIDEO="$YT_DIR/short-sites-bonitos-stitch-claude-code.mp4"

if [[ ! -f "$VIDEO" ]]; then
  echo "Missing video: $VIDEO" >&2
  exit 1
fi

call_api() {
  local name="$1"; shift
  local body="$TMPDIR_PUB/${name}.json"
  local http_code
  http_code=$(curl --connect-timeout 20 --max-time 180 -sS -o "$body" -w "%{http_code}" "$@")
  echo "$http_code"
}

join_files_args() {
  local -a arr=("$@")
  local -a out=()
  for f in "${arr[@]}"; do
    out+=(-F "photos[]=@${f}")
  done
  printf '%s\n' "${out[@]}"
}

typeset -A STATUS_MAP BODY_MAP

# Instagram + Facebook
typeset -a IGFB_ARGS
IGFB_ARGS=(
  -X POST https://api.upload-post.com/api/upload_photos
  -H "Authorization: Apikey ${API_KEY}"
  -F "user=${USER_NAME}"
  -F "platform[]=instagram"
  -F "platform[]=facebook"
  -F "facebook_user=${FACEBOOK_USER}"
  -F "instagram_title=${CAPTION_IG_FB}"
  -F "title=${CAPTION_IG_FB}"
)
for f in "${SLIDES[@]}"; do IGFB_ARGS+=(-F "photos[]=@${f}"); done
STATUS_MAP[igfb]="$(call_api igfb "${IGFB_ARGS[@]}")"
BODY_MAP[igfb]="$(cat "$TMPDIR_PUB/igfb.json")"
if [[ "${STATUS_MAP[igfb]}" != "200" && "${STATUS_MAP[igfb]}" != "202" ]]; then
  echo "IG+FB publish failed: ${STATUS_MAP[igfb]}" >&2
  exit 1
fi

# YouTube
typeset -a YT_ARGS
YT_ARGS=(
  -X POST https://api.upload-post.com/api/upload
  -H "Authorization: Apikey ${API_KEY}"
  -F "user=${USER_NAME}"
  -F "platform[]=youtube"
  -F "title=${YT_TITLE}"
  -F "description=${CAPTION_IG_FB}"
  -F "youtube_shorts=true"
  -F "video=@${VIDEO}"
)
STATUS_MAP[youtube]="$(call_api youtube "${YT_ARGS[@]}")"
BODY_MAP[youtube]="$(cat "$TMPDIR_PUB/youtube.json")"
if [[ "${STATUS_MAP[youtube]}" != "200" && "${STATUS_MAP[youtube]}" != "202" ]]; then
  echo "YouTube publish failed: ${STATUS_MAP[youtube]}" >&2
  exit 1
fi

# LinkedIn
typeset -a LI_ARGS
LI_ARGS=(
  -X POST https://api.upload-post.com/api/upload_photos
  -H "Authorization: Apikey ${API_KEY}"
  -F "user=${USER_NAME}"
  -F "platform[]=linkedin"
  -F "linkedin_title=${CAPTION_LINKEDIN}"
  -F "title=${CAPTION_LINKEDIN}"
  -F "visibility=PUBLIC"
  -F "first_comment=${HASHTAGS}"
)
for f in "${SLIDES[@]}"; do LI_ARGS+=(-F "photos[]=@${f}"); done
STATUS_MAP[linkedin]="$(call_api linkedin "${LI_ARGS[@]}")"
BODY_MAP[linkedin]="$(cat "$TMPDIR_PUB/linkedin.json")"
if [[ "${STATUS_MAP[linkedin]}" != "200" && "${STATUS_MAP[linkedin]}" != "202" ]]; then
  echo "LinkedIn publish failed: ${STATUS_MAP[linkedin]}" >&2
  exit 1
fi

# X
typeset -a X_ARGS
X_ARGS=(
  -X POST https://api.upload-post.com/api/upload_photos
  -H "Authorization: Apikey ${API_KEY}"
  -F "user=${USER_NAME}"
  -F "platform[]=x"
  -F "x_title=${CAPTION_X}"
  -F "title=${CAPTION_X}"
  -F "x_long_text_as_post=true"
  -F "first_comment=${HASHTAGS}"
)
for f in "${XSLIDES[@]}"; do X_ARGS+=(-F "photos[]=@${f}"); done
STATUS_MAP[x]="$(call_api x "${X_ARGS[@]}")"
BODY_MAP[x]="$(cat "$TMPDIR_PUB/x.json")"
if [[ "${STATUS_MAP[x]}" != "200" && "${STATUS_MAP[x]}" != "202" ]]; then
  echo "X publish failed: ${STATUS_MAP[x]}" >&2
  exit 1
fi

# TikTok
typeset -a TT_ARGS
TT_ARGS=(
  -X POST https://api.upload-post.com/api/upload_photos
  -H "Authorization: Apikey ${API_KEY}"
  -F "user=${USER_NAME}"
  -F "platform[]=tiktok"
  -F "tiktok_title=${CAPTION_IG_FB}"
  -F "title=${CAPTION_IG_FB}"
)
for f in "${SLIDES[@]}"; do TT_ARGS+=(-F "photos[]=@${f}"); done
STATUS_MAP[tiktok]="$(call_api tiktok "${TT_ARGS[@]}")"
BODY_MAP[tiktok]="$(cat "$TMPDIR_PUB/tiktok.json")"
if [[ "${STATUS_MAP[tiktok]}" != "200" && "${STATUS_MAP[tiktok]}" != "202" ]]; then
  echo "TikTok publish failed: ${STATUS_MAP[tiktok]}" >&2
  exit 1
fi

cat > "$REPORT" <<EOF
# Relatório de Publicação — ${THEME}
Data: 2026-04-02

## Instagram + Facebook — Carrossel
- Status HTTP: ${STATUS_MAP[igfb]}
- Resposta: ${BODY_MAP[igfb]}
- Agendado para: imediato
- Slides: ${#SLIDES[@]}

## YouTube — Short
- Status HTTP: ${STATUS_MAP[youtube]}
- Resposta: ${BODY_MAP[youtube]}
- Título: ${YT_TITLE}

## LinkedIn — Carrossel
- Status HTTP: ${STATUS_MAP[linkedin]}
- Resposta: ${BODY_MAP[linkedin]}
- Agendado para: imediato

## X (Twitter) — 4 Slides
- Status HTTP: ${STATUS_MAP[x]}
- Resposta: ${BODY_MAP[x]}
- Agendado para: imediato

## TikTok — Carrossel
- Status HTTP: ${STATUS_MAP[tiktok]}
- Resposta: ${BODY_MAP[tiktok]}
- Agendado para: imediato
- Slides: ${#SLIDES[@]}

## Observações
- Publicação imediata solicitada pelo Wil
- Username aplicado conforme instrução do agente: Instagram
EOF

echo "publish-complete"
