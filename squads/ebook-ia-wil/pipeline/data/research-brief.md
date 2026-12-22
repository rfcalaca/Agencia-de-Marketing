# Research Brief — Squads100: Guia de Instalação
Data: 2026-04-28

---

## Links Oficiais de Download

| Ferramenta | Link Oficial | Mac | Windows | Linux | Versão Mínima | Notas |
|---|---|---|---|---|---|---|
| **Antigravity** (IDE do Google) | https://antigravity.google/download | Sim (Apple Silicon M1+) | Sim (64-bit) | Sim (Ubuntu 20+) | macOS 12+ / Win 10+ | Login via conta Google pessoal (Gmail). Contas Google Workspace não são suportadas na preview pública. |
| **VS Code** | https://code.visualstudio.com/download | Sim | Sim | Sim | v1.80+ (recomendado: v1.114) | Gratuito. Alternativa ao Antigravity para quem preferir. |
| **Node.js** | https://nodejs.org/en/download | Sim | Sim | Sim | v18 LTS (atual: v24 LTS "Krypton") | Instalar versão LTS. O botão "LTS" na página baixa a versão estável recomendada. |
| **Git** | https://git-scm.com/downloads | Sim (via Homebrew) | Sim | Sim | v2.40+ (atual: v2.54) | Mac: `brew install git`. Windows: baixar instalador .exe em git-scm.com. |
| **GitHub** (conta) | https://github.com/signup | — | — | — | — | Gratuito. Necessário para clonar o repositório do Squads100. |
| **yt-dlp** | https://github.com/yt-dlp/yt-dlp/releases | Sim | Sim | Sim | Versão 2026.01.29+ | Requer Python 3.8+. Instalar via: `pip install yt-dlp` |
| **Whisper (OpenAI)** | https://github.com/openai/whisper | Sim | Sim | Sim | Python 3.8–3.11 | Instalar via: `pip install openai-whisper`. Requer FFmpeg instalado. GPU opcional (melhora velocidade). |
| **FFmpeg** | https://www.ffmpeg.org/download.html | Sim | Sim | Sim | v6.0+ (atual: v8.1 "Hoare") | Mac: `brew install ffmpeg`. Windows: baixar via gyan.dev (link na página oficial). Linux: `apt install ffmpeg`. |
| **Higgsfield** | https://higgsfield.ai/ | — | — | — | — | Plataforma web (sem instalação). Criar conta gratuita em higgsfield.ai/auth. Plano gratuito: 10 créditos/dia. |
| **Meta Ads API** (token) | https://developers.facebook.com/docs/marketing-api/ | — | — | — | — | Não é software para baixar — é um token de acesso. Ver seção dedicada abaixo. |
| **Telegram Bot** | https://t.me/BotFather | — | — | — | — | Criado pelo @BotFather no Telegram. Ver passo a passo abaixo. |

---

## Passo a Passo: Criar Conta GitHub

1. Acesse https://github.com/signup
2. Digite seu e-mail e clique em "Continue"
3. Crie uma senha forte e clique em "Continue"
4. Escolha um nome de usuário (ex: `wilsonsquads`) e clique em "Continue"
5. Verifique seu e-mail: um código de 8 dígitos será enviado — cole-o na tela do GitHub
6. Responda as perguntas de perfil (pode clicar em "Skip personalization")
7. Selecione o plano **Free** (gratuito)
8. Pronto — sua conta está criada em https://github.com/seu-usuario

**Dica:** Guarde seu nome de usuário e senha. Você vai precisar deles para clonar o repositório do Squads100.

---

## Login no Antigravity/Claude (via browser — sem API Key)

O Antigravity **não exige API Key** do Google ou da Anthropic. O login funciona via sua conta Google pessoal (Gmail):

1. Baixe e instale o Antigravity em https://antigravity.google/download
2. Abra o aplicativo — ele vai exibir um botão **"Sign in with Google"**
3. Ao clicar, uma janela do seu navegador padrão (Chrome ou Edge) vai abrir
4. Faça login com sua conta Gmail pessoal (ex: seuemail@gmail.com)
5. Autorize o acesso — você será redirecionado de volta ao Antigravity automaticamente
6. Pronto — o Antigravity está autenticado e pronto para usar com Gemini 3 Pro

**Importante:**
- Use uma conta Google **pessoal** (Gmail) — contas Google Workspace (corporativas) não são suportadas na preview pública
- Não é necessário cartão de crédito — é gratuito durante a preview
- O Antigravity já inclui acesso ao Gemini 3 Pro com rate limits generosos

---

## Como Criar Bot Telegram

O bot do Telegram é necessário para a skill `telegram-notify` do Squads100. O processo leva menos de 5 minutos:

1. Abra o Telegram no celular ou desktop
2. Na barra de busca, procure por **@BotFather** (com o ícone de verificação azul)
3. Clique em **"Start"** (ou envie `/start`)
4. Envie o comando `/newbot`
5. O BotFather vai pedir o **nome do bot** (ex: `Wil Squads Notify`) — pode ter espaços
6. Em seguida, vai pedir o **username do bot** — deve ser único e terminar com "bot" (ex: `wilsquadsnotify_bot`)
7. Se o username estiver disponível, o BotFather vai responder com o **API Token** — uma string longa como:
   ```
   7412345678:AAHxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```
8. **Copie e guarde esse token** — ele é a senha do seu bot. Nunca compartilhe publicamente.

**Para a skill do Squads100:** Cole esse token no arquivo de configuração da skill `telegram-notify` quando solicitado.

---

## Como Obter Token Meta Ads API

Necessário para o squad `meta-ads-analyst`. Siga estas etapas:

### Pré-requisitos
- Conta no Facebook/Meta
- Acesso a uma conta de anúncios no Meta Business Suite

### Passo a Passo

1. **Criar conta de desenvolvedor Meta:**
   - Acesse https://developers.facebook.com/
   - Faça login com sua conta Facebook pessoal
   - Aceite os termos de desenvolvedor

2. **Criar um App:**
   - Clique em **"My Apps" → "Create App"**
   - Escolha o tipo **"Business"**
   - Dê um nome ao app (ex: `Squads100 Ads Reader`)

3. **Adicionar o produto Marketing API:**
   - No dashboard do app, clique em **"Add Products"**
   - Selecione **"Marketing API"**

4. **Gerar o Access Token:**
   - Acesse https://developers.facebook.com/tools/explorer
   - Selecione seu app no dropdown
   - Clique em **"Generate Access Token"**
   - Marque as permissões necessárias: `ads_read`, `ads_management`, `business_management`
   - Copie o token gerado

5. **Token de longa duração (60 dias):**
   - O token padrão expira em 1 hora
   - Para obter um token de 60 dias, acesse:
     `https://graph.facebook.com/oauth/access_token?grant_type=fb_exchange_token&client_id={APP_ID}&client_secret={APP_SECRET}&fb_exchange_token={SHORT_TOKEN}`
   - Substitua os valores pelos dados do seu app

6. **Conectar sua conta de anúncios:**
   - Acesse https://business.facebook.com → Business Settings → Accounts → Ad Accounts
   - Adicione a conta de anúncios ao seu app

**Documentação oficial:** https://developers.facebook.com/docs/marketing-api/get-started/authorization

---

## Higgsfield — Acesso

Higgsfield é uma plataforma **web** (não precisa instalar nada no computador):

- **Site oficial:** https://higgsfield.ai/
- **Cadastro:** https://higgsfield.ai/auth
- **Plano gratuito:** 10 créditos/dia, vídeos em 1080p HD sem marca d'água, 1 job simultâneo
- **Planos pagos:** a partir de $9/mês (Basic), $17.40/mês (Pro com 600 créditos), $49.80/mês (Creator com 6.000 créditos)
- **Modelos disponíveis:** Seedance 2.0, Kling 3.0, Veo 3.1, Wan 2.7, Sora 2 e outros

**Como criar conta:**
1. Acesse https://higgsfield.ai/auth
2. Clique em "Sign Up" (ou "Continue with Google")
3. Use seu e-mail ou conta Google
4. Não é necessário cartão de crédito para o plano gratuito
5. Acesso imediato ao gerador de vídeo

---

## Requisitos de Sistema

Hardware mínimo recomendado para rodar o sistema Squads100 completo:

| Componente | Mínimo | Recomendado |
|---|---|---|
| **RAM** | 8 GB | 16 GB |
| **Processador** | Intel Core i5 / Apple M1 | Intel Core i7 / Apple M2+ |
| **Armazenamento** | 20 GB livres | 50 GB livres |
| **GPU** | Não obrigatória | Recomendada para Whisper (modelos large) |
| **VRAM (GPU)** | — | 6 GB (Whisper Turbo) / 10 GB (Whisper Large) |
| **Sistema Operacional** | macOS 12+, Windows 10 64-bit, Ubuntu 20+ | macOS 13+, Windows 11, Ubuntu 22+ |
| **Conexão de internet** | Sim (para APIs e download de modelos) | Banda larga estável |

**Notas específicas por ferramenta:**
- **Whisper:** GPU acelera muito a transcrição — sem GPU, o modelo `base` ou `small` é recomendado para máquinas lentas
- **Antigravity:** macOS exige Apple Silicon (M1/M2/M3/M4) — Macs Intel não são suportados
- **FFmpeg:** leve, roda em qualquer hardware moderno
- **yt-dlp:** leve, requer Python instalado
- **Higgsfield:** processamento na nuvem — hardware local não importa (só navegador)

---

## Fontes Consultadas

1. https://antigravity.google/download — Página oficial de download do Google Antigravity IDE
2. https://www.secondtalent.com/resources/how-to-download-and-install-googles-antigravity-ide/ — Guia de instalação Antigravity com requisitos de sistema detalhados (2026)
3. https://discuss.ai.google.dev/t/antigravity-not-allowing-to-login-with-other-gmail-account-available-in-browser/132186 — Fórum oficial Google: como funciona o login no Antigravity
4. https://code.visualstudio.com/download — Página oficial de download do VS Code
5. https://nodejs.org/en/download — Página oficial de download do Node.js (LTS)
6. https://git-scm.com/downloads — Página oficial de download do Git
7. https://github.com/signup — Página de criação de conta GitHub
8. https://docs.github.com/en/get-started/start-your-journey/creating-an-account-on-github — Documentação oficial GitHub: criar conta
9. https://github.com/yt-dlp/yt-dlp — Repositório oficial do yt-dlp no GitHub
10. https://github.com/yt-dlp/yt-dlp/releases — Releases oficiais do yt-dlp
11. https://github.com/openai/whisper — Repositório oficial OpenAI Whisper (requisitos e instalação)
12. https://pypi.org/project/openai-whisper/ — Pacote oficial Whisper no PyPI
13. https://www.ffmpeg.org/download.html — Página oficial de download do FFmpeg
14. https://higgsfield.ai/ — Site oficial da Higgsfield AI
15. https://higgsfield.ai/pricing — Planos e preços da Higgsfield AI
16. https://developers.facebook.com/docs/marketing-api/ — Documentação oficial Meta Marketing API
17. https://developers.facebook.com/docs/marketing-api/get-started/authorization — Guia oficial de autorização/token da Meta Marketing API
18. https://core.telegram.org/bots/tutorial — Tutorial oficial Telegram: criando bots com BotFather
19. https://adtarget.io/en/docs/telegram-setup/create-bot — Guia passo a passo criação de bot Telegram (2026)
20. https://marketplace.visualstudio.com/items?itemName=n2ns.antigravity-panel — Toolkit for Antigravity no VS Code Marketplace
