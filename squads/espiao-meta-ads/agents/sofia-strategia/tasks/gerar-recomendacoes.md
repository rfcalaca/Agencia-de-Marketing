---
task: "Gerar Recomendações de Anúncios"
order: 2
input: |
  - mapeamento_diferenciais: Output da task anterior
  - analise_criativos_md: Análise de Íris (para contexto de formatos que funcionam)
output: |
  - ideias_anuncios: 5 ideias de anúncio com hook, formato, ângulo, copy e CTA
  - tabela_prioridade: Ordem de teste com justificativa
  - estrategia_contraataque_md: Arquivo markdown completo da estratégia
---

# Gerar Recomendações de Anúncios

Cria 5 ideias de anúncio acionáveis para Wil baseadas na inteligência competitiva.

## Process

1. **Partir dos gaps identificados**: cada ideia de anúncio deve explorar pelo menos 1 gap não coberto pelo concorrente.

2. **Aplicar o tom de Wil**: acessível + inspirador + técnico-prático. Sem jargão de guru. Com referência explícita a IA (Claude Code, Antigravity ou ferramentas de IA em geral).

3. **Definir formato baseado nos dados**: usar o que o concorrente USA (sinal de que funciona no mercado) + o que ele NÃO USA (diferencial visual). Ex: vídeo curto (concorrente usa) + screen recording (concorrente não usa).

4. **Priorizar por impacto × facilidade**: ranquear as 5 ideias. 🔴 = alto impacto + fácil de criar agora. 🟡 = alto impacto + moderadamente complexo. 🟢 = experimental + mais trabalhoso.

5. **Gerar o arquivo estrategia-contraataque.md** combinando os resultados desta task e da anterior.

## Output Format

```yaml
ideias_anuncios:
  - titulo: "<título descritivo da ideia>"
    hook: "<hook exato — primeiras palavras do ad>"
    formato: "vídeo Ns | imagem | carrossel"
    angulo: "<psicológico>"
    copy_resumo: "<2-3 frases do body copy>"
    cta: "<chamada para ação>"
    diferencial: "<por que é diferente do concorrente>"
    prioridade: "🔴 | 🟡 | 🟢"
  - ...

tabela_prioridade:
  - posicao: 1
    ideia: "<título>"
    justificativa: "<por que testar primeiro>"
  - ...
```

## Output Example

```yaml
ideias_anuncios:
  - titulo: "O Teste ao Vivo"
    hook: "Botei o Claude para analisar meus ads — olha o que aconteceu"
    formato: "vídeo 20s"
    angulo: "curiosidade + prova real"
    copy_resumo: "Wil abre o Claude, cola os dados do Meta Ads, IA responde com recomendação específica. 'Isso é o que faço toda semana. Quer aprender?'"
    cta: "Vê o tutorial completo"
    diferencial: "Screen recording de IA em ação — zero concorrência visual no mercado"
    prioridade: "🔴"
  - titulo: "A Virada de Chave"
    hook: "Gestores que não usam IA estão pagando mais por resultado"
    formato: "vídeo 15s"
    angulo: "medo + oportunidade"
    copy_resumo: "Não é exagero — testei os dois métodos por 3 meses. Os números estão aqui."
    cta: "Acessa o comparativo"
    diferencial: "Mesmo ângulo de medo do concorrente, mas com IA como solução específica"
    prioridade: "🔴"
  - titulo: "3 Prompts"
    hook: "3 prompts de IA que uso toda semana para otimizar campanhas"
    formato: "carrossel"
    angulo: "valor educacional + curiosidade"
    copy_resumo: "Cada prompt com exemplo real de output. Sem teoria — só o que funciona na prática."
    cta: "Salva para usar amanhã"
    diferencial: "Conteúdo educacional prático — concorrente não faz carrossel"
    prioridade: "🟡"

tabela_prioridade:
  - posicao: 1
    ideia: "O Teste ao Vivo"
    justificativa: "Máximo diferencial visual (screen recording) + ângulo de prova que o público técnico de Wil valoriza"
  - posicao: 2
    ideia: "A Virada de Chave"
    justificativa: "Replica o ângulo de medo que mais aparece no concorrente, mas com posicionamento único de IA"
  - posicao: 3
    ideia: "3 Prompts"
    justificativa: "Formato não usado pelo concorrente — carrossel educacional — com potencial de save alto"
```

## Quality Criteria

- [ ] Todas as 5 ideias têm hook, formato, ângulo, copy e CTA definidos
- [ ] Pelo menos 3 das 5 ideias mencionam explicitamente IA, Claude Code ou ferramentas de IA
- [ ] Pelo menos 1 ideia usa formato não usado pelo concorrente (gap de formato)
- [ ] Tabela de prioridade com justificativa estratégica para cada posição
- [ ] Arquivo estrategia-contraataque.md gerado e salvo em output/

## Veto Conditions

Rejeitar e refazer se:
1. Alguma das 5 ideias não especificar o hook exato (primeiras palavras do ad)
2. Nenhuma das 5 ideias explorar um gap identificado na task anterior
