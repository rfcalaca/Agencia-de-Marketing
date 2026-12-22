---
task: "UX Research"
order: 2
input: |
  - client_brief_structured: Output da task brief-client.md
  - web_search: Acesso à pesquisa web
output: |
  - audience_map: Mapeamento completo do público (dores, objeções, vocabulário, Job to be Done)
  - conversion_framework: Framework de copy selecionado com justificativa
---

# UX Research

Pesquisa o mercado e o público para mapear dores reais, vocabulário do cliente final e identificar o nível de consciência — base para todo o copy e estrutura da LP.

## Process

1. **Pesquise o segmento do cliente** com web_search:
   - "{produto/serviço} reclamações problemas" — capturar vocabulário de dor do público
   - "{produto/serviço} alternativas comparação" — entender como o público busca soluções
   - "{segmento} forum reddit comunidade" — encontrar linguagem orgânica do público
   - Extrair mínimo 10 frases/termos exatos que o público usa para descrever o problema

2. **Identifique o nível de consciência** baseado no produto e no canal de tráfego esperado:
   - Frio: público não sabe que tem o problema (redes sociais, tráfego display)
   - Morno: sabe o problema, busca solução (Google Search, comparadores)
   - Quente: sabe o produto, compara opções (branded search, retargeting)
   - Justificar a classificação com base no produto e canal

3. **Mapeie as 5 objeções principais** com estratégia de resposta:
   - Custo/preço
   - Complexidade de implementação
   - Risco (e se não funcionar?)
   - Alternativas (já uso outra solução)
   - Confiança (não conheço essa empresa)

4. **Escreva o Job to be Done** no formato: "Quando [situação específica], quero [motivação], para que [resultado esperado]"

5. **Selecione o framework de copy** baseado no nível de consciência:
   - Frio → AIDA
   - Morno → PAS
   - Quente ou LP longa → AICPBSAWN

## Output Format

```yaml
nivel_consciencia: "frio | morno | quente"
justificativa_nivel: "Uma frase explicando por quê"
framework_copy: "PAS | AIDA | AICPBSAWN"
justificativa_framework: "Uma frase explicando a escolha"

job_to_be_done: "Quando [situação], quero [motivação], para que [resultado]"

vocabulario_do_publico:
  - "[termo exato do público]"
  - "[termo exato]"
  # mínimo 10 termos

dores_principais:
  - dor: "[dor em vocabulário do público]"
    fonte: "[onde foi encontrada — Reddit, review, etc.]"

objecoes:
  - objecao: "É caro demais"
    estrategia: "[como responder na LP]"
  - objecao: "Preciso de TI para implementar"
    estrategia: "[como responder]"
  - objecao: "E se não funcionar?"
    estrategia: "[como responder]"
  - objecao: "Já uso outra solução"
    estrategia: "[como responder]"
  - objecao: "Não conheço essa empresa"
    estrategia: "[como responder]"
```

## Output Example

```yaml
nivel_consciencia: "morno"
justificativa_nivel: "O público já perde follow-ups hoje e sente a dor, mas busca ativamente 'como automatizar follow-up vendas' — sabe o problema, procura solução"
framework_copy: "PAS"
justificativa_framework: "Público morno responde melhor a PAS — começar nomeando a dor que já sentem cria reconhecimento imediato e atenção"

job_to_be_done: "Quando um lead para de responder depois da reunião inicial, quero um sistema que faça os follow-ups automaticamente, para que eu não perca a venda por falta de contato no momento certo"

vocabulario_do_publico:
  - "follow-up"
  - "lead quente"
  - "pipeline"
  - "perda de venda"
  - "não responde mais"
  - "WhatsApp comercial"
  - "cadência de prospecção"
  - "reunião marcada"
  - "cliente sumiu"
  - "vendedor esqueceu"
  - "planilha não funciona"
  - "visibilidade do funil"

dores_principais:
  - dor: "Vendedor esquece de fazer o follow-up — perco venda por isso"
    fonte: "Reddit r/empreendedorismo — thread 'como não perder clientes por esquecimento'"
  - dor: "Não sei quais leads estão quentes agora"
    fonte: "Google Reviews de CRMs concorrentes — reclamação recorrente"
  - dor: "Fico repassando follow-up no WhatsApp pessoal — não escala"
    fonte: "Fórum Sebrae — thread sobre gestão de vendas para pequenas empresas"

objecoes:
  - objecao: "É caro demais"
    estrategia: "Mostrar ROI: 1 venda recuperada paga X meses de assinatura — usar dado real de cliente"
  - objecao: "Preciso de TI para implementar"
    estrategia: "Garantir '30 minutos sem TI' com screenshot do onboarding simplificado"
  - objecao: "E se não funcionar?"
    estrategia: "Trial de 14 dias sem cartão + política de cancelamento sem burocracia"
  - objecao: "Já uso Pipedrive/RD Station"
    estrategia: "Mostrar o diferencial do WhatsApp nativo — integração, não substituição"
  - objecao: "Não conheço essa empresa"
    estrategia: "Depoimentos com nome completo, cargo e empresa + logo de clientes conhecidos"
```

## Quality Criteria

- [ ] Nível de consciência identificado com justificativa baseada em comportamento (não em suposição)
- [ ] Mínimo 10 termos de vocabulário do público coletados de fontes reais (fóruns, reviews, buscas)
- [ ] 3 dores documentadas com fonte identificável
- [ ] 5 objeções com estratégia de resposta para cada
- [ ] Job to be Done no formato correto (Quando/quero/para que)
- [ ] Framework de copy selecionado com justificativa

## Veto Conditions

Reject and redo if ANY are true:
1. Vocabulário do público tem menos de 10 termos
2. Objeções são genéricas sem estratégia de resposta específica
3. Nível de consciência não tem justificativa (apenas declaração)
