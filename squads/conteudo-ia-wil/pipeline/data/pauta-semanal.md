# Pauta Semanal — 2026-05-01

## Tema Escolhido
Como fazer 2 coisas ao mesmo tempo com IA — o segredo dos múltiplos agentes no Claude Code

## Ângulo / Ponto de Vista do Wil
Wil explica como o Claude Code consegue fazer duas (ou mais) tarefas em paralelo, como se você tivesse contratado dois assistentes independentes ao mesmo tempo. O ângulo é a economia de tempo e a inteligência de uso — não é só "dá pra paralelizar", é "imagine nunca mais ficar esperando o Claude terminar uma coisa para pedir outra." Para o empreendedor: isso é como ter mais de um funcionário de IA trabalhando ao mesmo tempo no seu negócio.

## Pilar
"Tendências" + "Eu testei"

## Formatos

### Instagram
- Carrossel: "Você sabia que dá pra rodar 2 Claudes ao mesmo tempo? (e como isso muda tudo)"
- Reel: ângulo "Enquanto o Claude faz X, ele pode fazer Y ao mesmo tempo — veja como"

## Pontos-Chave a Cobrir
- O problema: Claude Code trava numa tarefa enquanto você espera — aí você fica parado
- A solução: múltiplos agentes — 2 formas (Work Trees + Subagentes)
- Work Trees = dois Claudes no mesmo projeto, sem conflito (cada um no seu espaço)
- Subagentes = um Claude pai que delega tarefas a especialistas e consolida no final
- Diferença prática: Work Tree → PRs separadas (tarefas independentes) | Subagente → tudo vira uma coisa só
- Bônus: dá pra definir qual modelo cada subagente usa (Opus para estratégia, Sonnet para código, Haiku para docs)
- CTA: "isso é como ter uma equipe de IA no seu negócio"

## Dados/Exemplos a Pesquisar
- Benchmarks de ganho de tempo com paralelismo em Claude Code (documentação Anthropic)
- Casos práticos: frontend + backend + testes em paralelo — qual o ganho real
- Quantos tokens/contexto se economiza com subagentes vs tudo inline
- Exemplo de configuração de work tree com um comando só (claude --work-tree)
- Comparação com outros orquestradores (Cursor, Windsurf) — algum tem isso nativamente?

---

## Opção B (reserva)

## Tema Alternativo
O método dos subagentes especialistas — como criar uma equipe de IA personalizada no Claude Code

## Ângulo
Wil mostra como criar subagentes com roles específicos (CEO, dev backend, dev frontend, QA) — cada um com suas próprias ferramentas e modelo de IA, como se fossem funcionários virtuais especializados. Ângulo empreendedor: "montar um time de IA que trabalha enquanto você dorme, cada um fazendo o que sabe melhor."

## Pilar
"Como fazer" + "Eu testei"

### Instagram
- Carrossel: "Como montei uma equipe de IA com funções diferentes no Claude Code"
- Reel: processo de criar um subagente do zero

## Pontos-Chave a Cobrir
- O que é um subagente customizado
- Como criar: pasta .claude/agents/ + arquivo .md com persona
- Definir modelo por agente (Opus/Sonnet/Haiku)
- Limitar tools por agente (economiza tokens)
- Exemplo real: CTO que delega para backend, frontend, docs, QA

## Dados/Exemplos a Pesquisar
- Custo de token por modelo (Haiku vs Sonnet vs Opus)
- Repositórios de agentes no GitHub (awesome-claude-agents)
- Documentação oficial de subagentes na Anthropic
