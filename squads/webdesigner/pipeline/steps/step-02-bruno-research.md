---
execution: subagent
agent: bruno-brief
model_tier: powerful
inputFile: squads/webdesigner/pipeline/data/client-brief-input.md
outputFile: squads/webdesigner/output/brief-completo.md
---

# Step 02: Bruno Brief — UX Research & Brief Completo

## Context Loading

Load these files before executing:
- `squads/webdesigner/pipeline/data/client-brief-input.md` — respostas do cliente coletadas no checkpoint anterior
- `squads/webdesigner/pipeline/data/research-brief.md` — frameworks e best practices de UX/CRO para landing pages
- `squads/webdesigner/pipeline/data/domain-framework.md` — framework operacional de criação de LPs
- `squads/webdesigner/pipeline/data/anti-patterns.md` — erros comuns a evitar

## Instructions

### Process

1. **Leia o brief do cliente** no arquivo client-brief-input.md. Identifique: produto, objetivo de conversão, público, diferenciais, concorrentes e identidade visual.

2. **Pesquise o mercado** usando web_search e web_fetch:
   - Buscar: "{produto ou serviço} landing page conversão exemplos"
   - Acessar os sites dos concorrentes listados pelo cliente
   - Para cada concorrente, documentar: headline, CTA, estrutura de seções, diferenciais comunicados
   - Buscar: "{segmento do cliente} dores problemas reclamações" para capturar vocabulário do público

3. **Mapeie o público-alvo** com base na pesquisa:
   - Nível de consciência: frio (não sabe que tem problema) / morno (sabe o problema, busca solução) / quente (sabe o produto, compara opções)
   - Top 3 dores com vocabulário exato do público (usar termos da pesquisa, não da empresa)
   - Top 5 objeções esperadas (custo, tempo de implementação, risco, alternativas, confiança)
   - Job to be Done: "Quando [situação], quero [motivação], para que [resultado esperado]"

4. **Analise os concorrentes** e identifique:
   - Padrões comuns nas LPs do mercado (o que todo mundo faz — evitar saturação)
   - Lacunas de posicionamento (o que ninguém comunica — oportunidade de diferenciação)
   - 1-2 Insights de Oportunidade concretos

5. **Selecione o framework de copy** baseado no nível de consciência:
   - Público frio → AIDA
   - Público morno → PAS
   - LP longa com tráfego frio → AICPBSAWN
   - Justifique a escolha no brief

6. **Compile o brief completo** no formato de output abaixo.

## Output Format

```markdown
# Brief Completo — [Nome do Cliente]

## Resumo Executivo
- **Cliente:** [nome]
- **Produto/Serviço:** [descrição em 1-2 linhas]
- **Objetivo de conversão:** [único objetivo]
- **CTA principal:** [texto exato do CTA recomendado]
- **Framework de copy recomendado:** [PAS / AIDA / AICPBSAWN] — [justificativa em 1 linha]

## Público-Alvo
- **Perfil:** [cargo, setor, contexto]
- **Nível de consciência:** [frio / morno / quente]
- **Top 3 dores (vocabulário do público):**
  1. [dor em palavras do público, não da empresa]
  2. [dor]
  3. [dor]
- **Job to be Done:** "Quando [situação], quero [motivação], para que [resultado esperado]"
- **Vocabulário do público (10+ termos):** [lista]

## Top 5 Objeções
1. [objeção] → [estratégia de resposta]
2. [objeção] → [estratégia de resposta]
3. [objeção] → [estratégia de resposta]
4. [objeção] → [estratégia de resposta]
5. [objeção] → [estratégia de resposta]

## Análise Competitiva
| Concorrente | Headline | CTA | Diferencial comunicado |
|---|---|---|---|
| [nome] | [headline] | [cta] | [diferencial] |

## Insights de Oportunidade
1. [ângulo não explorado pelos concorrentes]
2. [ângulo não explorado pelos concorrentes]

## Hipótese de Conversão
"Se [elemento específico da LP], então [comportamento esperado do visitante] porque [razão psicológica]."

## Identidade Visual
- **URL do site atual:** [url ou "não tem"]
- **Cores:** [hex se souber, ou descrição]
- **Estilo:** [dark/tech | clean/minimalista | colorido/vibrante | corporativo]

## Estrutura de LP Recomendada
1. [seção 1 com justificativa]
2. [seção 2]
...
```

## Output Example

```markdown
# Brief Completo — TechFlow CRM

## Resumo Executivo
- **Cliente:** TechFlow CRM
- **Produto/Serviço:** CRM para times de vendas de PMEs com automação de follow-up por WhatsApp
- **Objetivo de conversão:** Trial gratuito de 14 dias (formulário com nome, email, empresa)
- **CTA principal:** "Iniciar meu trial gratuito de 14 dias →"
- **Framework de copy:** PAS — público morno que já sente a dor de perder follow-ups, mas não conhece a TechFlow

## Público-Alvo
- **Perfil:** Gestores e donos de times de vendas em PMEs (5-50 vendedores), setor B2B, empresa com 2-10 anos de mercado
- **Nível de consciência:** Morno — sabe que perde vendas por falta de follow-up, mas usa planilha ou WhatsApp manual
- **Top 3 dores:**
  1. "Meus vendedores esquecem de fazer o follow-up — perco venda por isso"
  2. "Não sei quais leads estão quentes agora mesmo"
  3. "Fico repassando tarefa de follow-up no WhatsApp pessoal — isso não escala"
- **Job to be Done:** "Quando um lead não fecha na primeira reunião, quero um sistema que faça o follow-up automático, para que eu não perca venda por esquecimento"
- **Vocabulário do público:** "follow-up", "pipeline", "lead quente", "reunião marcada", "cadência", "perda de venda", "WhatsApp comercial", "não responde mais"

## Top 5 Objeções
1. "É caro demais para meu time pequeno" → Mostrar ROI: custo por lead perdido vs. mensalidade
2. "Meu time não vai usar" → Mostrar adoção fácil e onboarding em 30 minutos
3. "Já tenho planilha que funciona" → Mostrar o que a planilha não faz (automação, histórico, visibilidade)
4. "E se não funcionar para meu segmento?" → Depoimentos de segmentos similares
5. "Preciso de TI para implementar?" → "Configuração em 30 minutos, sem TI"

## Análise Competitiva
| Concorrente | Headline | CTA | Diferencial comunicado |
|---|---|---|---|
| Pipedrive | "O CRM feito para vendedores" | "Teste grátis" | Simplicidade para vendedores |
| RD Station | "Sua empresa crescendo com marketing e vendas integrados" | "Falar com especialista" | Marketing + vendas |
| HubSpot | "Cresce melhor, juntos" | "Começar grátis" | Ecossistema completo |

## Insights de Oportunidade
1. Nenhum concorrente foca em WhatsApp como canal nativo de follow-up — janela de diferenciação clara
2. Todos usam linguagem de "crescimento" — a TechFlow pode usar linguagem de "não perder o que já tem"

## Hipótese de Conversão
"Se mostrarmos o número exato de follow-ups automatizados nas métricas do hero, então o visitante vai sentir o volume do problema e querer testar, porque verá prova de que o sistema resolve em escala."

## Identidade Visual
- **URL:** techflow.com.br
- **Cores:** Azul primário #1A73E8, branco #FFFFFF
- **Estilo:** Clean/tech — sem dark mode

## Estrutura de LP Recomendada
1. Hero: headline PAS (problema), métricas de proof, CTA trial
2. Prova social imediata: logos de clientes + 1 depoimento
3. Seção Problema: agitação das 3 dores principais
4. Solução: 3 features principais com benefício (não feature name)
5. Demo ou screenshot interativo
6. Depoimentos detalhados (3 mín. com nome, cargo, empresa)
7. Pricing com CTA
8. FAQ (5 objeções respondidas)
9. CTA final com garantia
10. Footer
```

## Veto Conditions

Reject and redo if ANY are true:
1. Brief não identifica nível de consciência do público
2. Brief não lista pelo menos 3 dores com vocabulário do público (não da empresa)
3. Análise competitiva está ausente ou tem menos de 2 concorrentes
4. Hipótese de conversão está ausente ou é genérica ("Se a LP for boa, vai converter")

## Quality Criteria

- [ ] Objetivo de conversão único e específico (não múltiplos)
- [ ] Job to be Done documentado
- [ ] Nível de consciência identificado com justificativa
- [ ] Mínimo 10 termos do vocabulário do público coletados
- [ ] 5 objeções com estratégia de resposta
- [ ] 2+ concorrentes analisados com headline, CTA e diferencial
- [ ] 1-2 Insights de Oportunidade identificados
- [ ] Hipótese de conversão declarada
