---
execution: inline
agent: clara-conversao
inputFile: squads/webdesigner/output/brief-completo.md
outputFile: squads/webdesigner/output/copy-landing-page.md
---

# Step 04: Clara Conversão — Copy da Landing Page

## Context Loading

Load these files before executing:
- `squads/webdesigner/output/brief-completo.md` — brief completo do cliente com público, objeções, framework escolhido e estrutura recomendada
- `squads/webdesigner/pipeline/data/output-examples.md` — exemplos de copy de alta qualidade para referência
- `squads/webdesigner/pipeline/data/anti-patterns.md` — erros de copy a evitar

## Instructions

### Process

1. **Leia o brief completo** e identifique: framework de copy escolhido (PAS/AIDA), estrutura de LP recomendada, vocabulário do público, 5 objeções, CTA principal definido pelo Bruno.

2. **Selecione o framework** e aplique rigorosamente:
   - **PAS**: Problema (nomear com vocabulário do público) → Agitação (consequências de não resolver) → Solução (produto como resposta)
   - **AIDA**: Atenção (headline impactante) → Interesse (contexto e relevância) → Desejo (benefícios e prova social) → Ação (CTA)
   - **AICPBSAWN**: Atenção → Interesse → Credibilidade → Prova → Benefícios → Escassez → Ação → Aviso → Nota

3. **Escreva a copy seção por seção**, seguindo a estrutura definida no brief:
   - Headline: máx. 10 palavras, benefício específico, voz ativa — gerar 2 variantes (A e B)
   - Subheadline: expande a headline em 1-2 linhas com contexto específico
   - Cada seção: copiar o padrão do framework, usar vocabulário do público
   - CTAs: verbo de ação + benefício em todos os pontos de conversão
   - FAQ: responder as 5 objeções do brief em formato pergunta/resposta direta

4. **Verifique a copy**:
   - Ler em voz alta — se tropeçar, reescrever
   - Verificar ausência de jargão ("inovador", "robusto", "solução", "plataforma completa")
   - Confirmar que todo CTA tem verbo de ação + benefício
   - Confirmar prova social distribuída em pelo menos 3 seções

5. **Entregar o documento completo** no formato de output abaixo.

## Output Format

```markdown
# Copy da Landing Page — [Nome do Cliente]

## Metadados
- **Framework:** [PAS / AIDA / AICPBSAWN]
- **CTA principal:** [texto exato]
- **Ciclo de revisão:** [1/3]

## Headlines (2 variantes)

### Variante A
**Headline:** [headline]
**Subheadline:** [subheadline]
*Raciocínio:* [por que esta variante]

### Variante B
**Headline:** [headline]
**Subheadline:** [subheadline]
*Raciocínio:* [por que esta variante]

## Copy por Seção

### Hero
[copy completa do hero, incluindo headline, subheadline, bullet points se houver, CTA]

### [Seção 2: nome]
[copy completa]

### [Seção 3: nome]
[copy completa]

...

### FAQ
**[Pergunta 1 — objeção real]**
[Resposta direta em 2-4 linhas]

**[Pergunta 2]**
[Resposta]

...

### CTA Final
[copy do CTA final com contexto da seção]
```

## Output Example

```markdown
# Copy da Landing Page — TechFlow CRM

## Metadados
- **Framework:** PAS
- **CTA principal:** "Iniciar meu trial gratuito de 14 dias →"
- **Ciclo de revisão:** 1/3

## Headlines (2 variantes)

### Variante A
**Headline:** Seu time perde vendas por falta de follow-up. Isso acaba hoje.
**Subheadline:** O TechFlow automatiza cada follow-up no WhatsApp para que nenhum lead quente esfrie por esquecimento — sem mudar a rotina do seu time.
*Raciocínio:* Variante PAS pura — começa com o problema exato que o público reconhece, resolve com o produto.

### Variante B
**Headline:** 73% dos leads fecham no 5º contato. Seu time chega até o 2º.
**Subheadline:** O TechFlow automatiza os follow-ups que seu time esquece — e transforma leads parados em vendas fechadas.
*Raciocínio:* Variante com dado de mercado que agita a dor antes de apresentar a solução.

## Copy por Seção

### Hero
**Headline:** Seu time perde vendas por falta de follow-up. Isso acaba hoje.
**Subheadline:** O TechFlow automatiza cada follow-up no WhatsApp para que nenhum lead quente esfrie por esquecimento.
- ✓ Configuração em 30 minutos, sem TI
- ✓ Integração nativa com WhatsApp Business
- ✓ Visibilidade total do pipeline em tempo real
**CTA:** "Iniciar meu trial gratuito de 14 dias →"
*Nota: sem cartão de crédito, cancele quando quiser*

### Seção Problema (Agitação)
Você sabe que tem leads quentes na sua lista. O problema é que seu time não tem tempo — ou simplesmente esquece — de fazer o follow-up no momento certo.

Resultado: leads que estavam prontos para comprar esfriaram. Concorrente ligou antes. Negócio perdido.

E a pior parte? Você nem sabe quantas vendas perdem por isso todo mês.

### Solução
O TechFlow monitora cada lead no seu pipeline e dispara o follow-up certo, na hora certa, pelo canal que o lead já usa: o WhatsApp.

Seu time foca em fechar. O TechFlow cuida do follow-up.

### FAQ
**Quanto custa?**
Os planos começam em R$197/mês para times de até 5 vendedores. O trial de 14 dias é gratuito — sem cartão de crédito.

**Preciso de TI para configurar?**
Não. A configuração leva 30 minutos e qualquer pessoa consegue fazer. Se travar, nosso suporte resolve por WhatsApp.

**Funciona para o meu segmento?**
Já atendemos times de vendas em mais de 12 segmentos diferentes — de clínicas médicas a distribuidoras B2B. Se você tem um pipeline, o TechFlow funciona.

**E se eu quiser cancelar?**
Cancele quando quiser, direto no painel, sem burocracia. Sem fidelidade.

**É seguro? Meus dados ficam protegidos?**
Sim. Todos os dados são criptografados e armazenados em servidores no Brasil, em conformidade com a LGPD.

### CTA Final
Chega de perder venda por esquecimento.

**"Iniciar meu trial gratuito de 14 dias →"**
14 dias grátis. Sem cartão de crédito. Cancele quando quiser.
```

## Veto Conditions

Reject and redo if ANY are true:
1. Headline contém jargão corporativo ("inovador", "robusto", "solução completa", "plataforma")
2. Algum CTA não tem verbo de ação + benefício (ex: apenas "Enviar" ou "Registrar")
3. FAQ não responde as 5 objeções listadas no brief — responde outras perguntas em vez disso
4. Subheadline repete a headline em vez de expandir com contexto novo

## Quality Criteria

- [ ] 2 variantes de headline entregues com raciocínio
- [ ] Zero jargão corporativo em qualquer seção
- [ ] Todos os CTAs têm verbo de ação + benefício
- [ ] FAQ responde exatamente as 5 objeções do brief
- [ ] Prova social presente em pelo menos 3 seções da LP
- [ ] Copy lida em voz alta sem tropeços (auto-verificação declarada)
- [ ] Vocabulário do público usado (não vocabulário da empresa)
