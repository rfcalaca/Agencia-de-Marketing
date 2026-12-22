# Estrutura do Ebook — Squads100: Guia de Início Rápido

**Título:** Squads100: Guia de Início Rápido
**Subtítulo:** Do Download ao Primeiro Squad Rodando — Passo a Passo Completo
**Público-alvo:** Compradores do Squads100 — empreendedores, criadores de conteúdo e profissionais de marketing que querem usar agentes de IA para automatizar seu trabalho, com ou sem experiência técnica
**Objetivo:** Ao terminar o guia, o leitor terá o Squads100 instalado, as APIs configuradas e o primeiro squad rodando com sucesso
**Profundidade:** 10 capítulos + Introdução + Apêndice / ~60–80 páginas estimadas

---

## Sumário

**Introdução** — Bem-vindo ao Squads100: O Sistema que Trabalha Por Você

**Passo 0 — Antes de Começar:** Criar sua Conta no GitHub e Solicitar Acesso

1. Escolhendo Sua IDE: Antigravity ou VS Code?
2. Instalando o VS Code (Base para Ambas as Opções)
3. Instalando e Configurando o Antigravity
4. Instalando Node.js e Git — Os Motores do Sistema
5. Baixando o Squads100: Clonando o Repositório
6. Ativando o Sistema: Rodando o install.sh e o Onboarding
7. Seu Primeiro Squad: Rodando o Conteúdo-IA do Zero
8. O Escritório Virtual: Monitorando Seus Agentes em Tempo Real
9. Squads Avançados: Dependências e APIs por Squad
10. Quando Algo Não Funciona: Guia de Troubleshooting

**Apêndice A** — Tabela Completa de Dependências por Squad
**Apêndice B** — Configuração de APIs (Meta Ads, Telegram, Higgsfield)

---

## Detalhamento por Capítulo

### Introdução — Bem-vindo ao Squads100

**Promessa:** O leitor entende o que é o Squads100, o que ele vai conseguir fazer com ele e como esse guia vai levá-lo do zero ao primeiro squad rodando
**Pontos-chave:**
- O que é o Squads100: um sistema de agentes de IA que produz conteúdo, ebooks, anúncios e vídeos no piloto automático
- O que você vai ter ao final desse guia: o sistema instalado e o primeiro squad rodando
- Como usar esse guia: cada capítulo é um passo — siga na ordem e não pule etapas
- Estimativa de tempo: ~1 hora para configuração completa
**Tom:** Acolhedor e direto — "você não precisa saber programar para usar o Squads100"
**Referência do research:** Requisistos de sistema mínimos (8 GB RAM, Mac M1+ ou Windows 10 64-bit)

---

### Passo 0 — Antes de Começar: GitHub e Acesso ao Sistema

**Promessa:** Leitor cria sua conta GitHub e solicita acesso ao repositório do Squads100 antes de qualquer instalação
**Pontos-chave:**
- Por que você precisa do GitHub: é onde o Squads100 está hospedado — é o "endereço" do sistema
- Passo a passo para criar conta gratuita em github.com/signup
- Como enviar seu e-mail do GitHub para info@squad100.com para receber acesso
- O que acontece depois: você receberá um e-mail de convite para o repositório
- Como aceitar o convite no GitHub (verificar e-mail e clicar em "Accept invitation")
- Tempo estimado: 5 minutos
**Tom:** Simples e sem jargão — "é como criar uma conta em qualquer outro site"
**Referência do research:** https://github.com/signup, passo a passo de criação de conta documentado

---

### Capítulo 1 — Escolhendo Sua IDE: Antigravity ou VS Code?

**Promessa:** Leitor entende a diferença entre as duas opções e escolhe a que é certa para ele
**Pontos-chave:**
- O que é uma IDE: o "escritório" onde você vai conversar com os agentes do Squads100
- **Antigravity (Google):** mais fácil de instalar, login via Gmail, inclui Gemini 3 Pro — **recomendado para iniciantes**
  - Limitação importante: só funciona em Mac Apple Silicon (M1/M2/M3/M4) — Macs Intel não são suportados
- **VS Code:** mais versátil, funciona em qualquer computador, requer extensão Antigravity do marketplace
- Tabela de decisão rápida: "Qual escolher?"
- O guia cobre os dois — você pode usar o capítulo da sua opção e pular o outro
**Tom:** Orientador — "sem julgamento, as duas opções funcionam"
**Referência do research:** Links de download de ambas, compatibilidade Mac/Windows/Linux

---

### Capítulo 2 — Instalando o VS Code (Base para Ambas as Opções)

**Promessa:** Leitor instala o VS Code — necessário para quem escolheu VS Code, e opcional para quem escolheu Antigravity standalone
**Pontos-chave:**
- Download em https://code.visualstudio.com/download
- Passo a passo de instalação: Mac (arrastar para Applications) e Windows (seguir o instalador)
- Como abrir o VS Code pela primeira vez
- Verificando que a instalação funcionou: abrir o terminal integrado (`Ctrl+\`\`` ou `Cmd+\`\``)
- Para usuários Antigravity no VS Code: instalar a extensão "Antigravity Panel" no Marketplace (link: marketplace.visualstudio.com/items?itemName=n2ns.antigravity-panel)
**Tom:** Tutorial passo a passo — com dicas de "se der errado, tente isso"
**Referência do research:** https://code.visualstudio.com/download, extensão Antigravity no VS Code Marketplace

---

### Capítulo 3 — Instalando e Configurando o Antigravity

**Promessa:** Leitor instala o Antigravity e faz o login via Gmail em menos de 10 minutos
**Pontos-chave:**
- Download em https://antigravity.google/download (escolher o instalador do seu sistema)
- Atenção: Mac exige Apple Silicon (M1/M2/M3/M4) — como verificar o chip do seu Mac (ícone Apple → "Sobre este Mac")
- Passo a passo de instalação no Mac (arrastar para Applications) e Windows (seguir o instalador)
- Login via Gmail pessoal: abrir o Antigravity → clicar "Sign in with Google" → autorizar no browser
- **Importante:** usar conta Google pessoal (gmail.com) — contas corporativas não são suportadas
- Verificando que o login funcionou: o Antigravity abre com a interface de chat
- Como abrir uma pasta de projeto no Antigravity
**Tom:** Tutorial com screenshots descritivos e avisos claros para os pontos de atenção
**Referência do research:** https://antigravity.google/download, nota sobre Apple Silicon, processo de login via browser documentado

---

### Capítulo 4 — Instalando Node.js e Git

**Promessa:** Leitor instala os dois motores que o Squads100 precisa para rodar: Node.js (para a dashboard e scripts) e Git (para baixar o sistema)
**Pontos-chave:**
- **Node.js:** download em https://nodejs.org/en/download — clicar no botão "LTS" (versão estável)
  - Mac: seguir o instalador .pkg / Windows: seguir o instalador .msi
  - Verificar instalação: abrir terminal e digitar `node --version` (deve aparecer v18 ou superior)
- **Git:** download em https://git-scm.com/downloads
  - Mac: instalar via Homebrew (`brew install git`) ou baixar o instalador
  - Windows: baixar o instalador .exe no site oficial — aceitar todas as opções padrão
  - Verificar instalação: `git --version`
- Como abrir o terminal no Mac (Spotlight: "Terminal") e Windows (Iniciar: "PowerShell" ou "Git Bash")
- Configuração rápida do Git: `git config --global user.name "Seu Nome"` e `git config --global user.email "seuemail@gmail.com"`
**Tom:** Tutorial sem jargão — "o terminal não é assustador, você vai usar apenas 3 comandos"
**Referência do research:** https://nodejs.org/en/download (v24 LTS), https://git-scm.com/downloads (v2.54)

---

### Capítulo 5 — Baixando o Squads100

**Promessa:** Leitor clona o repositório do Squads100 para seu computador e entende a estrutura de pastas do sistema
**Pontos-chave:**
- Pré-requisito: ter recebido e aceito o convite do GitHub (Passo 0)
- Abrindo o terminal na pasta onde você quer instalar o sistema (ex: Documentos)
- O comando de clone: `git clone https://github.com/[usuario]/Squads100.git`
- O que acontece: o Git baixa todos os arquivos do sistema para a pasta Squads100
- Abrindo a pasta no VS Code ou Antigravity: `File → Open Folder`
- Tour pela estrutura de pastas:
  - `squads/` — os agentes pré-configurados
  - `_opensquad/` — o coração do sistema (não editar)
  - `dashboard-static/` — o Escritório Virtual
  - `install.sh` — o script que ativa o comando /agency
- Como atualizar o sistema no futuro: `git pull` (sempre que receber aviso de atualização)
**Tom:** Passo a passo com explicações simples — "você está baixando o sistema como baixaria qualquer arquivo"
**Referência do research:** GitHub como repositório, estrutura de pastas do projeto

---

### Capítulo 6 — Ativando o Sistema e Configurando seu Perfil

**Promessa:** Leitor ativa o comando /agency e configura o perfil da empresa — o coração do Squads100
**Pontos-chave:**
- Rodando o install.sh: abrir o terminal na pasta do Squads100 e digitar `bash install.sh`
- O que o install.sh faz: instala o comando `/agency` globalmente no IDE
- Reiniciando o VS Code/Antigravity para o comando aparecer
- Abrindo o Squads100 com o primeiro `/agency` — a tela de onboarding aparece
- Configurando o perfil da empresa/criador:
  - Nome e descrição do seu negócio
  - Tom de voz e público-alvo
  - Plataformas de conteúdo (Instagram, YouTube, etc.)
- Salvando o perfil: o sistema usa essas informações em todos os squads automaticamente
- Verificando que tudo está funcionando: menu principal do Squads100 aparece
**Tom:** Empoderador — "esse é o momento em que o sistema começa a trabalhar por você"
**Referência do research:** install.sh do projeto, estrutura _opensquad/_memory/company.md

---

### Capítulo 7 — Seu Primeiro Squad: Conteúdo-IA Rodando

**Promessa:** Leitor roda o squad de conteúdo para Instagram do zero e vê o sistema produzindo conteúdo automaticamente
**Pontos-chave:**
- Escolhendo o squad para começar: `conteudo-ia-wil` (produz carrosséis e Reels sobre IA)
- Rodando via menu: `/agency` → "Rodar squad existente" → "conteudo-ia-wil"
- O que acontece: os agentes entram em ação — Pesquisador, Roteirista, Designer
- Os checkpoints: momentos em que o sistema pede sua aprovação antes de continuar
- Como aprovar ou ajustar o conteúdo nos checkpoints
- Onde encontrar o resultado: pasta `squads/conteudo-ia-wil/output/[data]/`
- O que fazer com o resultado: copiar para o Canva, postar manualmente ou usar a skill de publicação
- Próximos passos: personalizar o tema, ajustar o tom, rodar novamente
**Tom:** Empolgante e prático — "em 20 minutos você tem conteúdo para a semana"
**Referência do research:** squad conteudo-ia-wil, estrutura de output do sistema

---

### Capítulo 8 — O Escritório Virtual: Monitorando Seus Agentes

**Promessa:** Leitor abre o Escritório Virtual (dashboard) e entende como monitorar os squads em tempo real
**Pontos-chave:**
- O que é o Escritório Virtual: uma interface visual que mostra os agentes trabalhando
- Como abrir: digitar `/agency dashboard` no IDE — a dashboard inicia em http://localhost:3737
- Abrindo no navegador: `http://localhost:3737`
- O que você vê: mesa com os agentes, status de cada um (trabalhando, entregando, concluído)
- Histórico de runs: todos os conteúdos produzidos, organizados por data
- Como usar a dashboard para acompanhar squads longos sem ficar olhando o terminal
- Como parar a dashboard quando não precisar mais
**Tom:** Deslumbrante mas simples — "é como ter um escritório real, só que os funcionários são IAs"
**Referência do research:** dashboard-static/, http://localhost:3737, state.json

---

### Capítulo 9 — Squads Avançados: Dependências e APIs por Squad

**Promessa:** Leitor sabe exatamente o que precisa instalar e configurar para cada squad que quiser usar
**Pontos-chave:**
- Tabela rápida: qual squad precisa do quê
- **Squads que funcionam do zero** (só precisam do Squads100 instalado):
  - conteudo-ia-wil, ebook-ia-wil, video-wil, estrategia-ads
- **Squads com dependências extras:**
  - `ebook-ia-wil` com YouTube: instalar yt-dlp e Whisper (passo a passo)
  - `dark-mystery-youtube`: requer FFmpeg, Kokoro TTS e GPU (squad avançado)
  - `videos-animados-2`: requer conta Higgsfield (gratuita em higgsfield.ai)
  - `meta-ads-analyst`: requer token da Meta Ads API
  - `conteudo-ia-wil` com notificações: requer Bot Telegram
- Links para os guias completos de cada configuração no Apêndice B
**Tom:** Claro e modular — "só instale o que vai usar, comece pelo simples"
**Referência do research:** Tabela de dependências do briefing, links de instalação do research brief

---

### Capítulo 10 — Quando Algo Não Funciona: Guia de Troubleshooting

**Promessa:** Leitor resolve sozinho os problemas mais comuns sem precisar de suporte técnico
**Pontos-chave:**
- "O comando /agency não aparece" → reiniciar o IDE após o install.sh
- "Erro ao clonar o repositório" → verificar se aceitou o convite do GitHub
- "O Antigravity não abre no meu Mac" → verificar se é Apple Silicon (não suporta Intel)
- "O squad para no meio" → verificar conexão com a internet e tentar novamente
- "Não encontro os arquivos gerados" → verificar pasta `squads/[nome]/output/`
- "A dashboard não abre" → verificar se o Node.js está instalado (`node --version`)
- "O squad de ebook não consegue transcrever o YouTube" → verificar instalação do yt-dlp e Whisper
- Onde pedir ajuda: contato de suporte, comunidade, canais do Wil
**Tom:** Empático e prático — "todo mundo trava em algum passo, aqui estão as soluções"
**Referência do research:** Requisitos de sistema, mensagens de erro comuns

---

### Apêndice A — Tabela Completa de Dependências por Squad

**Conteúdo:** Tabela completa com todos os squads × todas as dependências (marcados com ✅ obrigatório / ⚡ opcional / ❌ não usa)

---

### Apêndice B — Configuração de APIs (Meta Ads, Telegram, Higgsfield)

**Conteúdo:**
- Passo a passo completo para obter o token da Meta Ads API
- Passo a passo completo para criar um Bot Telegram e obter o token
- Passo a passo para criar conta Higgsfield e conectar ao squad videos-animados-2

---

## Notas Editoriais

- **Ritmo:** O guia é linear — cada capítulo é um passo concreto. O leitor não deve sentir que está lendo um manual; deve sentir que está sendo guiado por alguém que já fez o caminho.
- **Tom geral:** Wil como mentor que criou o sistema e quer que o comprador chegue lá rápido. Direto, sem jargão desnecessário, com avisos claros nos pontos de atenção.
- **Elementos visuais sugeridos:** Caixas de "Atenção" para os pontos críticos (ex: Apple Silicon), caixas de "Dica" para atalhos, diagrama visual da estrutura de pastas, tabela de dependências colorida.
- **Extensão por capítulo:** Introdução e Passo 0: 2–3 páginas. Capítulos de instalação (1–6): 4–6 páginas cada. Capítulos de uso (7–10): 5–7 páginas cada. Apêndices: 3–5 páginas cada.
