---
task: "Select Framework"
order: 1
input: |
  - brief_completo: Brief completo do Bruno (brief-completo.md)
output: |
  - framework_plan: Framework selecionado com mapeamento seção-por-seção da LP
---

# Select Framework

Confirma o framework de copy do brief e cria o plano detalhado de como cada seção da LP vai ser estruturada antes de escrever qualquer palavra.

## Process

1. Leia o brief-completo.md e identifique: framework recomendado (PAS/AIDA/AICPBSAWN), estrutura de LP recomendada, nível de consciência do público
2. Confirme o framework: se o brief recomenda PAS e o público é morno, confirmar. Se houver discrepância, justificar a escolha alternativa
3. Mapeie cada seção da estrutura de LP recomendada para os elementos do framework:
   - PAS: qual seção é "Problema", qual é "Agitação", qual é "Solução"
   - AIDA: qual seção é "Atenção", "Interesse", "Desejo", "Ação"
4. Para cada seção, definir: objetivo da seção, elementos obrigatórios (headline, subheadline, bullets, CTA, prova social), limite de palavras estimado

## Output Format

```yaml
framework: "PAS | AIDA | AICPBSAWN"
justificativa: "Uma frase confirmando ou ajustando a recomendação do Bruno"

secoes:
  - nome: "Hero"
    elemento_framework: "P — Problema (PAS)"
    objetivo: "Capturar atenção nomeando a dor exata do público"
    elementos: ["headline (2 variantes)", "subheadline", "3 bullets de benefício", "CTA principal", "nota de garantia"]
    limite_palavras: 80
  - nome: "Prova Social Imediata"
    elemento_framework: "A — Atenção (suporte)"
    objetivo: "Credibilidade imediata antes de explicar o produto"
    elementos: ["logos de clientes", "1 dado quantitativo de prova"]
    limite_palavras: 20
  ...
```

## Output Example

```yaml
framework: "PAS"
justificativa: "Confirmado — público morno (já sente a dor de perder follow-ups), PAS cria reconhecimento imediato na headline"

secoes:
  - nome: "Hero"
    elemento_framework: "P — Problema"
    objetivo: "Nomear a dor do público na headline para criar reconhecimento instantâneo"
    elementos: ["headline PAS (2 variantes)", "subheadline com como/quando/para quem", "3 bullets de benefício concreto", "CTA com verbo+benefício+sem cartão", "nota de garantia abaixo do CTA"]
    limite_palavras: 90
  - nome: "Prova Social"
    elemento_framework: "Suporte (entre P e A)"
    objetivo: "Credibilidade antes de agitar — logos + 1 dado"
    elementos: ["linha de logos", "1 métrica de resultado (ex: '+3.200 times usam')"]
    limite_palavras: 15
  - nome: "Agitação"
    elemento_framework: "A — Agitação"
    objetivo: "Aprofundar a dor com consequências reais de não resolver"
    elementos: ["3 consequências específicas da dor", "linguagem emocional do público"]
    limite_palavras: 120
  - nome: "Solução"
    elemento_framework: "S — Solução"
    objetivo: "Apresentar o produto como resposta direta à dor agitada"
    elementos: ["headline de solução", "3 features como benefícios", "screenshot/demo"]
    limite_palavras: 100
```

## Quality Criteria

- [ ] Framework confirmado com justificativa alinhada ao nível de consciência
- [ ] Todas as seções da estrutura do brief mapeadas para elementos do framework
- [ ] Cada seção tem objetivo, elementos obrigatórios e limite de palavras

## Veto Conditions

Reject and redo if ANY are true:
1. Framework escolhido não condiz com o nível de consciência do público (ex: AIDA para público quente)
2. Alguma seção do brief não está mapeada no plano
