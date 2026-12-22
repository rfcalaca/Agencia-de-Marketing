---
task: "Write Sections"
order: 2
input: |
  - framework_plan: Output da task select-framework.md
  - brief_completo: brief-completo.md com vocabulário do público e objeções
output: |
  - copy_draft: Copy completa de todas as seções da LP (rascunho para otimização de CTA)
---

# Write Sections

Escreve a copy completa de todas as seções da LP seguindo o framework e o plano definidos, usando o vocabulário exato do público.

## Process

1. Leia o framework_plan (select-framework.md output) e o brief-completo.md para ter: estrutura de seções, vocabulário do público, objeções, diferenciais, tom de voz
2. Para cada seção, escreva a copy completa seguindo o plano:
   - Hero: 2 variantes de headline + subheadline + bullets + CTA (placeholder — será otimizado na próxima task)
   - Cada seção seguinte: headline de seção + body copy + elementos de prova social se definidos
   - FAQ: perguntas baseadas nas 5 objeções do brief — não inventar perguntas fáceis
3. Use exclusivamente vocabulário do público (da lista no brief) — nunca vocabulário da empresa
4. Verifique ausência de jargão após escrever cada seção: "inovador", "robusto", "solução", "plataforma completa" → reescrever imediatamente se encontrar
5. Ler cada seção em voz alta (simulado) — se tropeçar na leitura, reescrever

## Output Format

```markdown
# Copy Draft — [Nome do Cliente]

## Notas de Produção
- Framework: [PAS/AIDA]
- Vocabulário do público usado: [lista dos termos usados]
- Jargão verificado: ✅ Nenhum encontrado

## [Seção 1: Nome]
**Objetivo:** [objetivo desta seção]

[Copy completa da seção]

## [Seção 2: Nome]
**Objetivo:** [objetivo]

[Copy completa]

...

## FAQ
**[Pergunta — objeção real]**
[Resposta em 2-4 linhas diretas]

**[Pergunta]**
[Resposta]

...
```

## Output Example

```markdown
# Copy Draft — TechFlow CRM

## Notas de Produção
- Framework: PAS
- Vocabulário do público usado: follow-up, lead quente, pipeline, perda de venda, cadência, WhatsApp comercial
- Jargão verificado: ✅ Nenhum encontrado

## Hero
**Objetivo:** Nomear a dor exata para criar reconhecimento imediato

### Variante A — PAS puro
**Headline:** Seu time perde vendas por falta de follow-up. Isso acaba hoje.
**Subheadline:** O TechFlow automatiza cada follow-up no WhatsApp para que nenhum lead quente esfrie por esquecimento — sem mudar a rotina do seu time.

- ✓ Configuração em 30 minutos, sem TI
- ✓ Follow-up automático pelo WhatsApp Business do time
- ✓ Visibilidade total do pipeline em tempo real

**CTA:** [ver task optimize-cta]

### Variante B — dado de mercado
**Headline:** 73% dos leads fecham no 5º contato. Seu time chega até o 2º.
**Subheadline:** O TechFlow faz os follow-ups que seu time esquece — e transforma leads parados em vendas fechadas.

## Prova Social Imediata
**Objetivo:** Credibilidade antes de agitar

+3.200 times de vendas usam o TechFlow para fechar mais sem contratar mais.

[Logos: Empresa A | Empresa B | Empresa C | Empresa D]

## Agitação (Seção Problema)
**Objetivo:** Aprofundar a dor com consequências reais

Você sabe que tem leads quentes na sua lista. O problema é que seu time não tem tempo — ou simplesmente esquece — de fazer o follow-up no momento certo.

Resultado: leads que estavam prontos para comprar esfriaram. Concorrente ligou antes. Negócio perdido.

E a pior parte? Você nem sabe quantas vendas perdem por isso todo mês.

## Solução
**Objetivo:** Apresentar o TechFlow como resposta direta

O TechFlow monitora cada lead no seu pipeline e dispara o follow-up certo, na hora certa, pelo canal que o lead já usa: o WhatsApp.

**Não perder follow-up nunca mais.**
Toda interação registrada. Todo próximo passo agendado. Todo lead quente na frente do seu time na hora certa.

**Visibilidade total do pipeline.**
Chega de "acho que esse lead está quente". Veja em 5 segundos quais negócios estão avançando e quais precisam de atenção agora.

**Configuração em 30 minutos, sem TI.**
Conecta com o WhatsApp Business do seu time em menos de meia hora. Seu time começa a usar no mesmo dia.

## FAQ
**Quanto custa?**
Os planos começam em R$197/mês para times de até 5 vendedores. Você pode testar por 14 dias de graça, sem cartão de crédito.

**Preciso de TI para configurar?**
Não. A configuração leva 30 minutos e qualquer pessoa da equipe consegue fazer. Se travar em algum passo, nosso suporte resolve por WhatsApp.

**Funciona para o meu segmento?**
Já atendemos times de vendas em mais de 12 segmentos — de clínicas médicas a distribuidoras B2B. Se você tem um pipeline de vendas, o TechFlow funciona.

**E se eu quiser cancelar?**
Cancele quando quiser, direto no painel, sem ligar para ninguém, sem fidelidade mínima.

**É seguro? Meus dados ficam protegidos?**
Sim. Dados criptografados e armazenados em servidores no Brasil, em conformidade com a LGPD.
```

## Quality Criteria

- [ ] Todas as seções do framework_plan escritas e completas
- [ ] Zero jargão corporativo em qualquer seção (verificação declarada)
- [ ] FAQ responde exatamente as 5 objeções do brief (não outras)
- [ ] Vocabulário do público usado em pelo menos 60% das seções (termos da lista do brief)
- [ ] 2 variantes de headline entregues para o hero

## Veto Conditions

Reject and redo if ANY are true:
1. FAQ não responde as 5 objeções documentadas no brief — responde outras perguntas
2. Alguma seção contém jargão corporativo ("inovador", "robusto", "solução completa", "plataforma")
