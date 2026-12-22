---
task: "Competitive Analysis"
order: 3
input: |
  - client_brief_structured: Output da task brief-client.md (lista de concorrentes)
  - ux_research: Output da task ux-research.md (nível de consciência, framework)
output: |
  - competitive_analysis: Análise de 3+ concorrentes com oportunidades de diferenciação
  - brief_completo: Brief completo consolidado para output final
---

# Competitive Analysis

Analisa as landing pages dos concorrentes para identificar padrões saturados e lacunas de posicionamento — e compila o brief completo final.

## Process

1. **Acesse as LPs dos concorrentes** via web_fetch (URLs do brief estruturado):
   - Para cada concorrente: capturar headline, subheadline, CTA, 3-5 seções principais, elementos de prova social, preço se visível
   - Se URL não disponível: fazer web_search "{concorrente} landing page" e acessar o resultado

2. **Identifique padrões saturados** (o que todos os concorrentes fazem):
   - Listar elementos de copy/design que aparecem em 2+ LPs concorrentes
   - Esses padrões são o que o cliente deve evitar para se diferenciar

3. **Identifique lacunas de oportunidade** (o que nenhum concorrente comunica):
   - Procurar: diferenciais que o cliente tem mas concorrentes não comunicam
   - Procurar: dores do público que nenhuma LP aborda diretamente
   - Resultado: 1-2 Insights de Oportunidade concretos

4. **Formule a hipótese de conversão** do cliente:
   - Baseada nos diferenciais do cliente + lacunas dos concorrentes + nível de consciência do público
   - Formato: "Se [elemento específico da LP], então [comportamento esperado] porque [razão psicológica]"

5. **Compile o brief completo** consolidando todas as tarefas anteriores no formato de output do step-02

## Output Format

```yaml
analise_competitiva:
  - concorrente: "Nome"
    url: "url"
    headline: "headline exata"
    cta: "texto do CTA"
    diferenciais_comunicados: ["diferencial 1", "diferencial 2"]
    pontos_fracos: ["o que não comunicam bem"]

padroes_saturados:
  - "[elemento que todos os concorrentes usam]"
  - "[padrão repetido]"

insights_oportunidade:
  - "[ângulo não explorado pelos concorrentes]"
  - "[lacuna de posicionamento]"

hipotese_conversao: "Se [X], então [Y] porque [Z]"

estrutura_lp_recomendada:
  - secao: "Hero"
    justificativa: "Headline PAS com dado de prova imediato"
  - secao: "Prova social"
    justificativa: "Logo de clientes para credibilidade antes de explicar o produto"
  - secao: "..."
    justificativa: "..."
```

## Output Example

```yaml
analise_competitiva:
  - concorrente: "Pipedrive"
    url: "pipedrive.com"
    headline: "O CRM feito para vendedores"
    cta: "Teste grátis"
    diferenciais_comunicados: ["simplicidade", "feito para vendedores"]
    pontos_fracos: ["não fala sobre WhatsApp", "não quantifica ganho de tempo", "copy genérico de 'simplicidade'"]
  - concorrente: "RD Station CRM"
    url: "rdstation.com.br/crm"
    headline: "CRM gratuito e fácil de usar"
    cta: "Comece grátis"
    diferenciais_comunicados: ["gratuidade", "facilidade"]
    pontos_fracos: ["foco em facilidade, não em resultado de vendas", "sem menção de automação de follow-up"]

padroes_saturados:
  - "Headline com 'fácil de usar' ou 'simples'"
  - "CTA genérico 'Teste grátis' sem especificidade"
  - "Hero com feature list (não benefícios)"
  - "Seção de 'Nossos clientes' com logos sem contexto"

insights_oportunidade:
  - "Nenhum concorrente foca em WhatsApp como canal principal de follow-up — é o diferencial mais forte da TechFlow e está invisível no mercado"
  - "Todos falam em 'facilidade' mas nenhum quantifica: '30 minutos para configurar' é concreto e diferenciante"

hipotese_conversao: "Se mostrarmos o número exato de follow-ups perdidos que o sistema teria feito automaticamente (usando dado médio de clientes) no hero, então o visitante vai se reconhecer no problema e clicar no trial, porque verá prova quantitativa de que o problema é real e o sistema o resolve em escala"

estrutura_lp_recomendada:
  - secao: "Hero"
    justificativa: "Headline PAS direto na dor + métrica de prova + CTA trial"
  - secao: "Prova social imediata"
    justificativa: "Logos de clientes antes de explicar features — credibilidade imediata para público morno"
  - secao: "Seção Problema (Agitação)"
    justificativa: "3 dores em linguagem do público — reconhecimento cria conexão emocional"
  - secao: "Solução"
    justificativa: "3 features com benefício (não nome da feature)"
  - secao: "Como funciona"
    justificativa: "3 passos simples — reduz objeção de complexidade"
  - secao: "Depoimentos"
    justificativa: "3 depoimentos com nome, cargo, empresa — mínimo para credibilidade B2B"
  - secao: "Pricing"
    justificativa: "2-3 planos com CTA no plano do meio — anchoring"
  - secao: "FAQ"
    justificativa: "5 objeções respondidas — reduz saída por dúvida"
  - secao: "CTA Final"
    justificativa: "Repetição do CTA com garantia de sem cartão de crédito"
```

## Quality Criteria

- [ ] Mínimo 2 concorrentes analisados com headline, CTA e diferenciais documentados
- [ ] Padrões saturados identificados (mín. 3)
- [ ] 1-2 Insights de Oportunidade concretos e acionáveis
- [ ] Hipótese de conversão no formato correto (Se/então/porque)
- [ ] Estrutura de LP recomendada com justificativa por seção

## Veto Conditions

Reject and redo if ANY are true:
1. Menos de 2 concorrentes analisados (mesmo que o cliente não tenha listado — pesquisar via web_search)
2. Insights de Oportunidade são genéricos ("melhor design") sem especificidade de posicionamento
