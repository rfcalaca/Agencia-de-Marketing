---
task: "Gerar Feedback e Relatório Final"
order: 2
input: |
  - scores_parciais: Scores individuais por criativo da task anterior
output: |
  - revisao_final: revisao-final.md com veredicto, feedback e resumo do batch
---

# Gerar Feedback e Relatório Final

Com base nos scores calculados na task anterior, gera o relatório estruturado de revisão com veredictos, feedback acionável e resumo do batch.

## Process

1. **Para cada criativo**, montar a seção de revisão:
   - Veredicto final (APROVADO / REPROVADO / APROVADO COM RESSALVAS)
   - Tabela de scores
   - Pontos fortes (mínimo 1)
   - Problemas críticos com localização + solução (se REPROVADO)
   - Sugestões não-bloqueantes (se APROVADO COM RESSALVAS)

2. **APROVADO COM RESSALVAS** = score geral ≥ 7/10 E nenhum critério < 4/10 E há critérios entre 4-6/10

3. **Montar resumo do batch**:
   - Total: aprovados / reprovados / aprovados com ressalvas
   - Ações prioritárias ordenadas por impacto
   - Para criativos reprovados: instrução de qual agente deve corrigir (Clara para imagem, Vera para copy)

4. **Salvar** em `output/{timestamp}/revisao-final.md`

## Output Format

```markdown
# Revisão Final — [Nome do Produto]
Data: YYYY-MM-DD HH:MM
Total avaliado: N | Aprovados: N | Reprovados: N | Com Ressalvas: N

---

## Criativo 01 — hook-01 — Ângulo: Dor
Arquivo: criativo-01.png

**VEREDICTO: APROVADO**

| Critério | Imagem | Copy |
|---|---|---|
| Clareza hook | 9/10 | 8/10 |
| Hierarquia/Força | 8/10 | 8/10 |
| Contraste/Congruência | 9/10 | 9/10 |
| Técnico | 8/10 | 10/10 |
| **Score** | **8.5** | **8.75** |

Ponto forte: [O que está funcionando bem]

Sugestão (não-bloqueante): [Melhoria opcional]

---

## Criativo 03 — hook-07 — Ângulo: Prova Social
Arquivo: criativo-03.png

**VEREDICTO: REPROVADO**

[Tabela de scores]

Ponto forte: [...]

Problema crítico (imagem): clareza_hook = 3/10
- O que está errado: Headline gerada com tipografia muito pequena, ilegível em thumbnail mobile
- Onde: elemento de headline na composição gerada
- Como corrigir: Clara Criativo deve ajustar o prompt adicionando especificação de tamanho: "headline in LARGE BOLD font, minimum 80px equivalent, prominent and readable at thumbnail size"

Ação: → Clara Criativo ajusta prompt-03 e Nano Executor regenera criativo-03.png

---

## Resumo do Batch

| | Quantidade |
|---|---|
| Total avaliado | N |
| ✅ Aprovados | N |
| ✅ Aprovados com ressalvas | N |
| ❌ Reprovados | N |

### Ações Prioritárias

1. [Ação mais urgente — criativo, agente responsável, o que fazer]
2. [...]

### Criativos prontos para upload no Meta Ads Manager
- criativo-01.png + copy em copy-ads.md (seção Criativo 01)
- criativo-02.png + copy em copy-ads.md (seção Criativo 02)
```

## Output Example

```markdown
# Revisão Final — Protocolo de Ativação Metabólica
Data: 2026-04-28 15:45
Total avaliado: 5 | Aprovados: 3 | Reprovados: 1 | Com Ressalvas: 1

---

## Criativo 01 — hook-01 — Ângulo: Dor
Arquivo: criativo-01.png

**VEREDICTO: APROVADO**

| Critério | Imagem | Copy |
|---|---|---|
| Clareza hook | 9/10 | 8/10 |
| Hierarquia/Força | 8/10 | 8/10 |
| Contraste/Congruência | 9/10 | 9/10 |
| Qualidade técnica | 8/10 | 10/10 |
| **Score** | **8.5** | **8.75** |

Ponto forte: A combinação de fundo preto com acento neon cria impacto visual imediato. O hook visual e o primary text A usam o mesmo driver de dor de forma coesa.

Sugestão (não-bloqueante): O sub-headline poderia incluir o nome do mecanismo com mais destaque visual — atualmente ele compete em tamanho com o preço no rodapé.

---

## Criativo 03 — hook-07 — Ângulo: Prova Social
Arquivo: criativo-03.png

**VEREDICTO: REPROVADO**

| Critério | Imagem | Copy |
|---|---|---|
| Clareza hook | 3/10 | 8/10 |
| Hierarquia/Força | 5/10 | 8/10 |
| Contraste/Congruência | 7/10 | 9/10 |
| Qualidade técnica | 7/10 | 10/10 |
| **Score** | **5.5** | **8.75** |

Ponto forte: A copy de prova social está muito bem construída — "2.847 mulheres" como abertura + resultado médio + urgência de oferta é uma sequência eficaz.

Problema crítico (imagem): clareza_hook = 3/10 → REJEIÇÃO AUTOMÁTICA
- O que está errado: Headline gerada em tipografia pequena, ilegível ao tamanho de thumbnail mobile
- Onde: Elemento de headline na metade superior da composição
- Como corrigir: Clara deve adicionar ao prompt: "headline text: '2.847 mulheres já usaram esse protocolo' in VERY LARGE BOLD font, dominant size, at least 60% of image width"

Ação: → Clara Criativo ajusta prompt-03 → Nano Executor regenera criativo-03.png → Rita revisão ciclo 2

---

## Resumo do Batch

| | Quantidade |
|---|---|
| Total avaliado | 5 |
| ✅ Aprovados | 3 |
| ✅ Aprovados com ressalvas | 1 |
| ❌ Reprovados | 1 |

### Ações Prioritárias

1. **URGENTE** — Criativo 03 reprovado: Clara ajusta prompt com especificação de tamanho de fonte explícita. Nano Executor regenera. Rita revisão ciclo 2.

### Criativos prontos para upload no Meta Ads Manager
- ✅ criativo-01.png + seção Criativo 01 em copy-ads.md
- ✅ criativo-02.png + seção Criativo 02 em copy-ads.md
- ✅ criativo-04.png + seção Criativo 04 em copy-ads.md (com ressalvas não-bloqueantes)
- ✅ criativo-05.png + seção Criativo 05 em copy-ads.md
- ❌ criativo-03.png — aguardando revisão ciclo 2
```

## Quality Criteria

- [ ] Veredicto claro para cada criativo (APROVADO / REPROVADO / APROVADO COM RESSALVAS)
- [ ] Tabela de scores completa por criativo
- [ ] Pelo menos 1 Ponto forte por criativo
- [ ] Problemas críticos com localização + solução + agente responsável pela correção
- [ ] Sugestões separadas dos problemas críticos
- [ ] Resumo do batch com totais
- [ ] Lista de criativos prontos para upload no Meta

## Veto Conditions

Não há veto nesta task — é uma task de síntese e relatório. Se algum dado de score estiver incompleto, documentar a lacuna e emitir veredicto com base no que está disponível.
