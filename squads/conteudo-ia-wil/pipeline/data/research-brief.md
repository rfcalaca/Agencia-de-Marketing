# Research Brief — Múltiplos Agentes no Claude Code (Work Trees + Subagentes)
Data: 2026-05-01

## Dados e Estatísticas

| Dado | Valor | Fonte | Data |
|---|---|---|---|
| Máximo de agentes paralelos | 7 agentes simultâneos | Documentação Anthropic / MindStudio | 2026 |
| Ganho de produtividade teórico | Até 7x mais throughput vs desenvolvimento serial | Claude Lab / MindStudio | 2026 |
| Receita anualizada Claude Code | $2,5 bilhões (fev/2026) | SemiAnalysis | Fev 2026 |
| Projeção de commits GitHub gerados por Claude Code | 20%+ de todos os commits diários até fim de 2026 | SemiAnalysis | 2026 |
| Prática recomendada de sessões paralelas | 2–4 sessões simultâneas (mais disso bate rate limit e dificulta revisão) | Towards Data Science | 2026 |
| Redução de custo com roteamento de modelos (3 tiers) | 51% menos custo por sessão ($0,98 vs $2,02) | systemprompt.io | 2026 |
| Haiku 4.5 SWE-bench | 73,3% | tech-insider.org | 2026 |
| Opus 4.6 custo output | $25 por milhão de tokens | tech-insider.org | 2026 |
| Haiku 4.5 custo output | $5 por milhão de tokens (5x mais barato que Opus) | tech-insider.org | 2026 |

## Exemplos Reais

- **Anthropic Engineering Team:** Construiu um compilador C completo usando equipe de Claudes paralelos — cada agente responsável por um módulo específico. (Fonte: anthropic.com/engineering/building-c-compiler)
- **incident.io:** Equipe de engenharia adotou worktrees + Claude Code para acelerar entregas — publicaram case detalhado. (Fonte: incident.io/blog)
- **Matheus Fideles (Brasil):** Developer brasileiro publicou no Medium como transformou Claude Code em "equipe de especialistas IA" — exemplo real de uso por desenvolvedor BR. (Fonte: Medium/@matheusfideles)
- **Worktree use case clássico:** Frontend + Backend + Documentação + Testes em 4 worktrees simultâneas → PRs separadas, zero conflito, tudo rodando ao mesmo tempo

## Como Funciona na Prática

### Work Trees — Paralelismo de File System
- Comando: `claude --worktree nome-da-feature` (ou `-w`)
- Cria pasta `.claude/worktrees/nome-da-feature/` com cópia isolada do repositório
- Cada worktree tem seu próprio branch Git
- Múltiplos terminais = múltiplos Claudes no mesmo projeto, sem conflito
- Ideal para: tarefas independentes que viram PRs separadas
- Máximo prático: 3–4 worktrees simultâneas

### Subagentes — Paralelismo de Contexto
- Claude pai delega tarefas para subagentes via ferramenta `Task`
- Cada subagente tem janela de contexto própria — não entope o contexto principal
- Resultados convergem no agente pai → vira UMA coisa só (1 PR, 1 resposta)
- Pode definir modelo diferente por subagente (Opus para estratégia, Sonnet para código, Haiku para docs)
- Pode limitar tools disponíveis por agente (economiza tokens)
- Como criar: pasta `.claude/agents/` + arquivo `.md` com nome, descrição, modelo e instruções

### Agent Teams (Experimental — Opus 4.6+)
- Agentes se comunicam diretamente entre si (não só com o pai)
- Compartilham lista de tarefas
- Feature experimental — disponível com Opus 4.6

## Tabela de Decisão: Quando Usar Cada Um

| Situação | Usar |
|---|---|
| Duas features independentes ao mesmo tempo | Work Trees |
| Uma tarefa gigante (front + back + docs + testes) | Subagentes |
| Quero 3 implementações diferentes de uma feature | Work Trees |
| Pesquisar várias fontes e consolidar em uma resposta | Subagentes |
| Tarefas que vão virar PRs separadas | Work Trees |
| Tarefa que deve virar 1 única PR/resultado | Subagentes |

## Vocabulário de Bridge (Termos Técnicos → Linguagem de Empreendedor)

| Termo Técnico | Como Explicar para o Empreendedor |
|---|---|
| Work Tree | "Cópia do projeto onde o Claude trabalha sem bagunçar o original" |
| Subagente | "Funcionário virtual especializado que o Claude chama para uma tarefa específica" |
| Janela de contexto | "A memória do Claude — quando enche, ele 'esquece' as primeiras informações" |
| PR (Pull Request) | "A proposta de mudança que o Claude entrega para você revisar antes de aplicar" |
| Paralelismo | "Fazer 2 coisas ao mesmo tempo em vez de esperar uma acabar para começar a outra" |
| Rate limit | "O limite de uso da API — motivo para não passar de 4 agentes simultâneos" |
| Model routing | "Escolher qual Claude usa em cada tarefa — o mais caro para pensar, o mais barato para executar" |

## Tendências e Contexto

- Claude Code atingiu $2,5B em receita anualizada em fev/2026 — adoção acelerada
- Funcionalidade de worktrees era manual (Git puro) antes do Claude Code tornar nativa com --worktree
- Agent Teams (comunicação direta entre agentes) lançado como experimental com Opus 4.6 — tendência do mercado
- Desktop redesign do Claude Code em 2026 adicionou suporte nativo a multi-sessão (interface visual)
- Projeção SemiAnalysis: 20%+ dos commits GitHub serão gerados por IA até fim de 2026

## Contra-Argumentos e Limitações

- Mais de 4 agentes simultâneos bate rate limits da API e dificulta revisão de código
- Custo aumenta linearmente com o número de agentes — planejar o uso
- Agent Teams ainda é experimental — pode ter bugs
- Se você tem muitas skills/agentes/rules, o Claude pode confundir quando usar cada um (problema de overlap de contexto)
- Work Trees exigem Git — empreendedores sem familiaridade com versionamento podem se perder

## Ângulo Diferencial do Wil

**O que a concorrência está fazendo:** Tutoriais técnicos focados em devs (comandos, Git, terminal).

**O que o Wil pode fazer diferente:** Ângulo do empreendedor não-técnico — "imagine nunca mais ficar esperando seu assistente de IA terminar uma tarefa para pedir outra. É como ter dois funcionários trabalhando ao mesmo tempo." Usar a analogia de equipe, delegar, e resultado consolidado. Focar no RESULTADO (economizar tempo, produzir mais) não na mecânica.

## Fontes Verificadas

1. https://code.claude.com/docs/en/sub-agents — Documentação oficial subagentes
2. https://code.claude.com/docs/en/common-workflows — Workflows comuns Claude Code
3. https://www.mindstudio.ai/blog/parallel-agentic-development-claude-code-worktrees — MindStudio
4. https://x.com/bcherny/status/2025007394967957720 — Boris Cherny (eng Anthropic) sobre --worktree
5. https://systemprompt.io/guides/claude-code-cost-optimisation — Otimização de custo 51%
6. https://tech-insider.org/claude-opus-vs-sonnet-vs-haiku-2026/ — Comparação de modelos 2026
7. https://www.anthropic.com/engineering/building-c-compiler — Case real Anthropic
8. https://claudelab.net/en/articles/claude-code/claude-code-parallel-development-mastery — 10x produtividade
9. https://medium.com/@matheusfideles/como-transformei-o-claude-code-numa-equipe-de-especialistas-ia — Case BR
10. https://www.eesel.ai/pt/blog/claude-code-multiple-agent-systems-complete-2026-guide — Guia PT-BR
