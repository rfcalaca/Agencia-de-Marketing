---
task: "Gerar Ângulos e Big Ideas"
order: 1
input: |
  - product_brief: Brief completo com mecanismo único, transformação core, nível de consciência
output: |
  - angulos_definidos: 5 ângulos com Big Idea de cada um, prontos para geração de hooks
---

# Gerar Ângulos e Big Ideas

Define os 5 ângulos psicológicos e a Big Idea de cada um, calibrados ao produto e ao nível de consciência do prospect.

## Process

1. **Ler product-brief.md** — absorver transformação core, mecanismo único, objeção dominante, nível de consciência

2. **Definir a Big Idea de cada ângulo**:

   **Ângulo 1 — Dor (PAS)**: Qual é o sofrimento diário mais agudo que este produto resolve?
   - Enemy: o que ou quem causa essa dor?
   - Core Belief to Attack: qual crença mantém o prospect preso na dor?
   - Big Idea formulada: uma frase que nomeia o problema com especificidade

   **Ângulo 2 — Medo (Loss Aversion)**: O que o prospect vai perder se não agir?
   - Enemy: o tempo, a janela de oportunidade, a saúde que se deteriora
   - Future Pain: descrever o cenário negativo futuro com especificidade
   - Big Idea formulada: uma ameaça futura concreta e evitável

   **Ângulo 3 — Desejo/Transformação (BAB)**: Qual é o estado desejado mais vívido?
   - Identity Shift: quem o prospect se torna com este produto?
   - Future Pacing: detalhe sensorial do estado desejado
   - Big Idea formulada: a visão do "depois" com especificidade

   **Ângulo 4 — Prova Social**: Qual evidência coletiva valida este produto?
   - Social Proof Stack: número de clientes, resultado médio, depoimento
   - Conformity Frame: "outras pessoas como você já fizeram isso"
   - Big Idea formulada: o número ou a escala que torna inegável

   **Ângulo 5 — Contrarian/Curiosidade**: Qual crença dominante este produto desafia?
   - Dominant Narrative: o que "todo mundo sabe" sobre esta categoria que está errado
   - Pattern Interrupt: a afirmação que força uma pausa mental
   - Big Idea formulada: a declaração contraintuitiva que abre um loop

3. **Calibrar cada ângulo ao nível de consciência**:
   - Nível 1-2: priorizar Dor e Contrarian (criar consciência do problema)
   - Nível 3: priorizar Mecanismo e Desejo (diferenciar da solução conhecida)
   - Nível 4: priorizar Prova Social e Oferta (convencer quem conhece mas não decidiu)
   - Nível 5: priorizar Urgência e Oferta direta (fechar quem está pronto)

4. **Documentar os 5 ângulos** em estrutura YAML com Big Idea de cada um

## Output Format

```yaml
# Ângulos e Big Ideas
produto: "Nome do produto"
nivel_consciencia: N

angulos:
  dor:
    enemy: "O que/quem causa a dor"
    core_belief_atacada: "Crença que mantém o prospect preso"
    big_idea: "Frase que nomeia o problema com especificidade"

  medo:
    ameaca_futura: "Cenário negativo se não agir"
    janela: "O que se perde com o tempo"
    big_idea: "Ameaça concreta e evitável"

  desejo:
    identity_shift: "Quem o prospect se torna"
    estado_desejado: "Visão sensorial do depois"
    big_idea: "Transformação específica com prazo"

  prova_social:
    numero_clientes: "X pessoas ou null"
    resultado_medio: "Resultado coletivo comprovável"
    big_idea: "Escala ou prova que torna inegável"

  contrarian:
    narrativa_dominante: "O que todo mundo acredita nesta categoria"
    pattern_interrupt: "A afirmação que contradiz"
    big_idea: "Declaração contraintuitiva que abre loop"
```

## Output Example

```yaml
# Ângulos e Big Ideas — Protocolo de Ativação Metabólica
produto: "Protocolo de Ativação Metabólica"
nivel_consciencia: 3

angulos:
  dor:
    enemy: "Dietas genéricas que prometem tudo e entregam nada"
    core_belief_atacada: "Preciso de força de vontade para emagrecer"
    big_idea: "Você não falhou nas dietas — as dietas falharam em você. Existe uma razão biológica."

  medo:
    ameaca_futura: "Cada ano sem ativar o metabolismo torna o emagrecimento 15% mais difícil"
    janela: "A janela para resultados rápidos fecha com a idade"
    big_idea: "O tempo que você passa ignorando o metabolismo é tempo que você nunca recupera"

  desejo:
    identity_shift: "Mulher que controla o próprio corpo e vê o espelho com orgulho"
    estado_desejado: "Acordar em 10 dias sentindo a roupa folgada, com 4kg a menos"
    big_idea: "Em 10 dias você pode estar 4kg mais leve — sem academia, sem dieta radical"

  prova_social:
    numero_clientes: "2.847 mulheres"
    resultado_medio: "4kg em média nos primeiros 10 dias"
    big_idea: "2.847 mulheres brasileiras já ativaram o metabolismo com este protocolo"

  contrarian:
    narrativa_dominante: "Para emagrecer precisa fazer dieta e academia"
    pattern_interrupt: "Parei de fazer dieta e emagreci 4kg em 10 dias"
    big_idea: "O que está impedindo você de emagrecer não é falta de esforço — é o metabolismo travado"
```

## Quality Criteria

- [ ] 5 ângulos definidos com campos completos
- [ ] Big Idea de cada ângulo é uma frase standalone (funciona sozinha sem contexto adicional)
- [ ] Ângulos calibrados ao nível de consciência do brief
- [ ] Ângulos são genuinamente distintos em driver emocional
- [ ] Nenhuma Big Idea é genérica (poderia ser de qualquer produto)

## Veto Conditions

Rejeitar e rever se ANY for verdadeiro:
1. Dois ângulos compartilham o mesmo driver emocional dominante
2. Alguma Big Idea não referencia o produto/mecanismo específico (genérica demais)
