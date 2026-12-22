# Agent Agency — Configuração Inicial

Este repositório contém o framework **Agent Agency** com squads pré-configurados prontos para uso.

## Pré-requisitos

- [Claude Code](https://claude.ai/code) instalado e configurado
- Conta na Anthropic com acesso à API

## Squads incluídos

| Squad | Descrição |
|-------|-----------|
| `conteudo-ia-wil` | Produção de carrosséis e Reels para Instagram sobre IA |
| `ebook-ia-wil` | Criação de ebooks sobre inteligência artificial |
| `meta-ads-analyst` | Análise de campanhas do Meta Ads via API |
| `video-wil` | Produção de roteiros e conteúdo para YouTube |

## Configuração

### 1. Clonar o repositório

```bash
git clone https://github.com/guedeswilson/Agent_Agency.git
cd Agent_Agency
```

### 2. Atualizar o repositório (se já clonou antes)

```bash
git pull
```

### 3. Instalar o comando `/agency`

```bash
bash install.sh
```

Isso instala o skill globalmente para que o comando `/agency` apareça no autocomplete do Claude Code.

### 3. Configurar chaves de API

Crie um arquivo `.env` na raiz (nunca faça commit deste arquivo):

```bash
# .env
ANTHROPIC_API_KEY=sua_chave_aqui
```

### 4. Abrir no Claude Code

```bash
claude
```

Depois, no chat:

```
/agency
```

Isso abre o menu principal do Agent Agency.

## Primeiro uso

1. Digite `/agency` para abrir o menu
2. Selecione **Company profile** para configurar sua empresa
3. Selecione **Run an existing squad** para rodar um dos squads incluídos
4. Para criar novos squads: **Create a new squad**

## Plataformas que requerem login

Alguns squads publicam em redes sociais (Instagram, YouTube, etc.). Na primeira execução, o Agent Agency abrirá o browser para você fazer login manualmente. Após o primeiro login, a sessão fica salva localmente (nunca é enviada ao repositório).

## Dúvidas

Use `/agency help` dentro do Claude Code para ver todos os comandos disponíveis.
