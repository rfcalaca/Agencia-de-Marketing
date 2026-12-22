# Brief do Cliente — Agência 100% AI

## Credenciais
- **Google Stitch API Key:** SUA_API_KEY

## Cliente
- **Nome:** Agência 100% AI
- **Tipo de produto:** Framework de orquestração de múltiplos agentes IA que roda dentro do Claude Code CLI

## O que é

Agência 100% AI é um framework que permite ao usuário criar "squads" — equipes de agentes IA especializados que colaboram automaticamente, cada um com papel definido, executando um pipeline estruturado para entregar um output finalizado.

### Como funciona (simplificado)
1. O usuário digita um único comando como `/agency run conteudo`
2. Um squad de agentes IA é montado (Pesquisador, Estrategista, Copywriter, Designer, Revisor, Publisher)
3. Cada agente lê seu papel, melhores práticas e instruções de arquivos `.agent.md`
4. Agentes executam um pipeline multi-etapa, passando outputs de um para o próximo
5. Em checkpoints-chave, o usuário aprova ou dá input (via CLI ou dashboard visual)
6. O output final é entregue automaticamente — carrosséis, vídeos, ebooks, relatórios de ads, posts sociais

### Criando um novo squad
O usuário descreve o que quer em linguagem natural. O Architect agent automaticamente define todos os agentes, constrói os pipeline steps, atribui skills (web search, Playwright, exportação de imagem, APIs de redes sociais, etc.) e cria todos os arquivos de configuração prontos para rodar. **Sem código. Sem YAML. Só descrever.**

### Squads já construídos
- **conteudo-ia-wil**: pipeline completo de produção de conteúdo — pesquisa YouTube, transcrição (Whisper), escrita de carrossel com tom de voz customizado, design HTML, export PNG, composição Reels MP4, publicação Instagram
- **ebook-ia-wil**: produção de ebook do início ao fim — pesquisa, arquitetura, escrita, design HTML, export PDF
- **meta-ads-analyst**: puxa dados da Meta Ads API, analisa métricas e criativos, benchmarks de indústria, gera relatório de recomendações, entrega via Telegram
- **video-wil**: roteiro, geração de imagens IA, composição de vídeo, geração de legendas, publicação YouTube
- **estrategia-ads**: estratégia completa de ads com 5 subagentes paralelos — personas, keywords, inteligência competitiva, briefings criativos, alocação de orçamento

### Dashboard visual
Sistema inclui dashboard React + Phaser em tempo real (localhost:3737) mostrando:
- Mesas dos agentes com metáfora visual de "escritório"
- Status de cada agente (idle → working → delivering → done)
- Animações de envelope de handoff entre agentes
- Painel de artefatos mostrando outputs gerados por run
- Histórico de runs com todos os arquivos produzidos

---

## Requisitos da Landing Page

### Idiomas
Uma única landing page HTML com 3 versões de idioma completas:
- **PT (Português do Brasil)** — padrão, exibido ao carregar
- **EN (English)** — alternado via language switcher
- **ES (Español)** — alternado via language switcher

Troca de idioma instantânea (sem reload), via JS com data attributes.

### Preços
- **PT**: R$ 197,00 / mês (assinatura mensal)
- **EN**: U$ 49.90 / month (monthly subscription)
- **ES**: U$ 49.90 / mes (suscripción mensual)

Cada seção de preço: preço em destaque, lista do que está incluído, CTA button, linha de confiança ("Cancele quando quiser").

### Seções da página (em ordem)
1. Hero — headline com proposta de valor central, subheadline, CTA primário, hint visual do dashboard
2. The Problem — 3-4 pain points do público-alvo (solopreneurs, criadores de conteúdo, marketers)
3. How It Works — 3 passos simples
4. What Squads Can Do — cards/grid com capacidades reais (conteúdo social, vídeo, ebook, análise de ads, estratégia de ads, squads customizados)
5. The Dashboard — destaque da experiência visual do escritório/dashboard
6. Why Claude Code — breve explicação de por que roda dentro do Claude Code CLI
7. Social Proof / Trust — 3 depoimentos placeholder + métricas de capacidade
8. Pricing — seção completa conforme especificado
9. FAQ — 5-6 perguntas cobrindo: precisa saber programar?, o que é Claude Code?, pode criar squads próprios?, quais plataformas?, diferença do ChatGPT?, pode cancelar?
10. Final CTA — repete proposta de valor + CTA
11. Footer — nome do produto, language switcher, links (Terms, Privacy)

### Design
- **Estilo**: moderno, tema escuro. Developer tool meets creative agency. Inspirado em Linear, Vercel, Raycast.
- **Cores**: fundo escuro profundo (#0a0a0a), accent em azul elétrico ou gradiente roxo, texto branco/cinza claro, destaques em accent em números/palavras-chave
- **Tipografia**: sans-serif limpa, headings grandes, boa entrelinha
- **Layout**: seções full-width, conteúdo centralizado max ~1100px, mobile responsive
- **Animações**: CSS sutis no scroll (fade-in, slide-up), hero pode ter gradiente animado ou efeito partícula sutil
- **Ícones**: emoji ou SVG inline — sem biblioteca externa de ícones
- **Sem dependências externas**: HTML + CSS + vanilla JS puro. Um único arquivo .html auto-contido.

### Tom de voz
- Confiante e direto. Para pessoas inteligentes e ocupadas.
- Não hype, não vendedor. Mais "é isso que faz, aqui está a prova."
- Técnico o suficiente para ser crível, acessível o suficiente para não-programadores
- PT: Português do Brasil conversacional (não formal de Portugal)
- EN: Inglês americano, tom startup-friendly
- ES: Espanhol latino-americano neutro

### CTAs por idioma
- PT: "Começar Agora" ou "Quero Minha Agência IA"
- EN: "Get Started" ou "Start Building My AI Agency"
- ES: "Empezar Ahora" ou "Crear Mi Agencia IA"

### Output esperado
Um único arquivo `index.html` completo. Todo CSS em `<style>`. Todo JS em `<script>`. Sem arquivos externos (exceto opcionalmente Google Fonts via @import). Deve funcionar aberto diretamente no browser (file://). Copy real em cada seção para os 3 idiomas.

## Objetivo de conversão
Capturar leads / assinantes (CTA → formulário ou link de contato)

## Prazo
Imediato

## Concorrentes / referências de design
- Linear.app
- Vercel.com
- Raycast.com
