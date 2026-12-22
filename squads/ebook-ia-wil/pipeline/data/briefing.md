# Briefing do Ebook
Data: 2026-04-28
Fonte: Tema livre / briefing direto do Wil + análise completa do sistema Squads100

## Tema
Guia completo de instalação e configuração do **Squads100** — o sistema de agentes de IA que automatiza a produção de conteúdo, ebooks, anúncios, vídeos e muito mais. Um manual prático que leva o comprador do zero ao primeiro squad rodando.

## Título Provisório
**"Squads100: Guia de Início Rápido — Do Download ao Primeiro Squad Rodando"**

## Público-Alvo
Compradores do sistema Squads100 que:
- São empreendedores, criadores de conteúdo ou profissionais de marketing
- Podem ter pouca ou nenhuma experiência técnica com terminais ou APIs
- Querem usar agentes de IA para automatizar seu trabalho mas não sabem por onde começar
- Precisam de um passo a passo claro, sem jargão técnico desnecessário

## Objetivo
Ao terminar o ebook, o leitor será capaz de:
- Ter o sistema Squads100 instalado e funcionando no seu computador
- Configurar todas as APIs necessárias para os squads que vai usar
- Rodar o seu primeiro squad com sucesso
- Entender a estrutura do sistema para criar novos squads no futuro

## Profundidade
**Completo (10–12 capítulos)**
→ Justificativa: O guia cobre instalação de múltiplas ferramentas (IDE, Node.js, Claude Code/Codex, APIs), configuração por squad, e primeiros passos de uso — cada etapa precisa de instruções claras com screenshots ou exemplos.

## Ângulo Único do Wil
Wil explica como um fundador que construiu o próprio sistema — não como um técnico que documenta código. O tom é de mentor que já fez o caminho e quer que o comprador chegue lá rápido. "Eu criei o Squads100 para mim. Agora você vai usar o mesmo sistema que uso todo dia."

## Material de Referência — Análise do Sistema

### IDEs Suportadas (escopo do guia)
- **Antigravity** — disponível no Google / disponível como extensão no VS Code (PRIMÁRIA para o guia)
- **VS Code** com extensão Antigravity ou Claude (alternativa suportada)
- Claude Code e Codex são suportados tecnicamente mas NÃO são cobertos no guia para compradores

### Estrutura do Sistema
- Pasta raiz: `Agent_Agency/`
- `_opensquad/` — core do sistema (não editar)
- `_opensquad/_memory/` — perfil da empresa, preferências
- `squads/` — squads do usuário
- `squads/{nome}/output/` — conteúdo gerado
- `dashboard-static/` — escritório virtual visual
- `install.sh` — script de instalação do comando `/agency`

### Squads incluídos no Squads100
1. **conteudo-ia-wil** — Carrosséis e Reels para Instagram sobre IA
   - Skills: telegram-notify
   - APIs necessárias: Anthropic API, Telegram Bot
2. **ebook-ia-wil** — Criação de ebooks educativos
   - Dependências: yt-dlp, Whisper (para YouTube), Puppeteer (para PDF)
   - APIs necessárias: Anthropic API
3. **meta-ads-analyst** — Análise de campanhas Meta Ads
   - APIs necessárias: Anthropic API, Meta Ads API (token de acesso)
4. **video-wil** — Roteiros e vídeos para YouTube/Reels/TikTok
   - APIs necessárias: Anthropic API
5. **dark-mystery-youtube** — Vídeos dark/mistério para YouTube
   - Dependências: Kokoro TTS (local), FLUX.1-schnell (GPU local), FFmpeg
   - APIs necessárias: Anthropic API (processamento local de mídia)
6. **estrategia-ads** — Estratégia completa de publicidade paga
   - APIs necessárias: Anthropic API
7. **videos-animados-2** — Vídeos animados via Higgsfield Seedance 2.0
   - Dependências: Playwright (browser automação)
   - APIs necessárias: Anthropic API, conta Higgsfield
8. **webdesigner** — Landing pages de alta conversão
   - Skills: image-creator, image-generator, web_search, web_fetch
   - APIs necessárias: Anthropic API, Google Stitch MCP

### Dependências Globais do Sistema
- **Node.js** (v18+) — runtime para dashboard e scripts
- **npm** — gerenciador de pacotes (vem com Node)
- **Anthropic API Key** — obrigatória para TODOS os squads
- **Git** — para clonar e atualizar o repositório

### Dependências de Squads Específicos
- **yt-dlp** — download de áudio do YouTube (squad ebook, video-wil)
- **Whisper** (OpenAI) — transcrição de áudio (squad ebook, video-wil)
- **Puppeteer** — geração de PDF (squad ebook) — já incluso no package.json
- **Playwright** — automação de browser (squad videos-animados-2) — incluso no package.json
- **FFmpeg** — montagem de vídeo (squad dark-mystery-youtube)
- **Kokoro TTS** — narração local (squad dark-mystery-youtube)
- **FLUX.1-schnell** — geração de imagens local com GPU (squad dark-mystery-youtube)

### MCPs Configurados no Sistema
- **Telegram** — notificações (via Bun)
- **Playwright** — browser automação
- **GitHub** — integração Git
- **Stitch (Anthropic)** — design de landing pages

### APIs por Squad (Tabela)
| Squad | Anthropic | Meta Ads | Telegram | Higgsfield | Stitch |
|-------|-----------|----------|----------|------------|--------|
| conteudo-ia-wil | ✅ obrigatória | ❌ | ✅ opcional | ❌ | ❌ |
| ebook-ia-wil | ✅ obrigatória | ❌ | ❌ | ❌ | ❌ |
| meta-ads-analyst | ✅ obrigatória | ✅ obrigatória | ❌ | ❌ | ❌ |
| video-wil | ✅ obrigatória | ❌ | ❌ | ❌ | ❌ |
| dark-mystery-youtube | ✅ obrigatória | ❌ | ❌ | ❌ | ❌ |
| estrategia-ads | ✅ obrigatória | ❌ | ❌ | ❌ | ❌ |
| videos-animados-2 | ✅ obrigatória | ❌ | ❌ | ✅ obrigatória | ❌ |
| webdesigner | ✅ obrigatória | ❌ | ❌ | ❌ | ✅ opcional |

## Pontos Essenciais a Cobrir
- **Passo 0 (PRÉ-REQUISITO):** Criar conta no GitHub e enviar o e-mail utilizado para info@squad100.com para receber acesso ao repositório
- Escolha da IDE: Antigravity (Google) ou VS Code — qual usar e como instalar
- Login no Antigravity/Claude via conta do browser (não é via API Key da Anthropic — é login padrão com conta existente)
- Instalação do Node.js e npm
- Como clonar/baixar o repositório do Squads100 (após receber acesso no GitHub)
- Como rodar o install.sh para ativar o comando /agency
- Como configurar o perfil da empresa (onboarding)
- Como rodar o primeiro squad (conteudo-ia-wil como exemplo)
- Dependências por squad — o que instalar só se for usar
- APIs específicas por squad (para quem for usar Meta Ads, Telegram, Higgsfield)
- Como abrir a dashboard (http://localhost:3737)
- Solução dos problemas mais comuns (troubleshooting)

## Notas para o Pesquisador
- Buscar links oficiais de download: Claude Code, Node.js, Git, yt-dlp, Whisper, FFmpeg
- Verificar requisitos de sistema para cada ferramenta (Mac/Windows/Linux)
- Pesquisar como obter uma Anthropic API Key (passo a passo no site)
- Verificar como obter token da Meta Ads API
- Pesquisar como criar um bot Telegram e obter o token
- Verificar requisitos de GPU para FLUX.1-schnell e Kokoro TTS
