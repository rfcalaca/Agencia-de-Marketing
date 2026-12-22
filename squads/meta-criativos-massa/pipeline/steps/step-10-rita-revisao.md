---
execution: inline
agent: rita-revisao
inputFile: squads/meta-criativos-massa/output/copy-ads.md
outputFile: squads/meta-criativos-massa/output/revisao-final.md
on_reject: step-05-clara-criativo
---

# Step 10: Revisão de Qualidade (Rita Revisão)

## Context Loading

Carregar antes de executar:
- `squads/meta-criativos-massa/output/{timestamp}/copy-ads.md` — copy completa de todos os criativos
- `squads/meta-criativos-massa/output/{timestamp}/*.png` — imagens geradas (ler via Read tool)
- `squads/meta-criativos-massa/pipeline/data/quality-criteria.md` — critérios e thresholds de aprovação
- `squads/meta-criativos-massa/pipeline/data/hooks.md` — ângulo de cada hook para verificar alinhamento

## Instructions

### Process

1. **Para cada criativo aprovado**, ler a imagem correspondente (`.png`) via Read tool e avaliar visualmente

2. **Executar task 1 — score-criativo.md**: score independente para imagem e copy em todos os 5 critérios. Identificar rejeições automáticas (critério < 4/10).

3. **Executar task 2 — gerar-feedback.md**: emitir veredicto (APROVADO / REPROVADO / APROVADO COM RESSALVAS) com feedback estruturado. Para criativos reprovados: especificar qual agente corrige e como.

4. **Salvar** revisão completa em `output/{timestamp}/revisao-final.md`

5. **Se houver reprovações**: informar ao usuário e aguardar decisão de regerar. Se confirmado, retornar ao step-05 (Clara Criativo) com as correções de prompt especificadas.

## Output Format

```markdown
# Revisão Final — [Nome do Produto]
Total: N | Aprovados: N | Reprovados: N | Com Ressalvas: N

---

## Criativo NN — Ângulo: X
VEREDICTO: APROVADO / REPROVADO / APROVADO COM RESSALVAS

| Critério | Imagem | Copy |
|---|---|---|
| Clareza hook | X/10 | X/10 |
| Hierarquia/Força | X/10 | X/10 |
| Contraste/Congruência | X/10 | X/10 |
| Qualidade técnica/Conformidade | X/10 | X/10 |
| Score | X.X | X.X |

Ponto forte: [...]
Problema crítico: [...] (se REPROVADO)
Sugestão: [...] (se APROVADO COM RESSALVAS)

---

## Resumo do Batch
Criativos prontos para Meta Ads Manager:
- [lista de aprovados]
Ações necessárias:
- [lista de correções para reprovados]
```

## Output Example

```markdown
# Revisão Final — Protocolo de Ativação Metabólica
Total: 5 | Aprovados: 4 | Reprovados: 1 | Com Ressalvas: 0

---

## Criativo 01 — Ângulo: Dor
**VEREDICTO: APROVADO**

| Critério | Imagem | Copy |
|---|---|---|
| Clareza hook | 9/10 | 8/10 |
| Hierarquia/Força | 8/10 | 8/10 |
| Contraste/Congruência | 9/10 | 9/10 |
| Técnico/Conformidade | 8/10 | 10/10 |
| **Score** | **8.5** | **8.75** |

Ponto forte: Headline bold em neon verde contra fundo preto cria impacto visual imediato. Copy A alinhada ao ângulo de dor.

---

## Criativo 03 — Ângulo: Prova Social
**VEREDICTO: REPROVADO**

| Critério | Imagem | Copy |
|---|---|---|
| Clareza hook | 3/10 | 8/10 |
| Hierarquia/Força | 5/10 | 8/10 |
| Contraste/Congruência | 7/10 | 9/10 |
| Técnico/Conformidade | 7/10 | 10/10 |
| **Score** | **5.5** | **8.75** |

Ponto forte: Copy de prova social muito forte ("2.847 mulheres" + resultado médio + urgência).
Problema crítico (imagem): clareza_hook = 3/10 — headline ilegível em thumbnail.
Correção: Clara Criativo adicionar ao prompt-03: "headline in VERY LARGE BOLD font, dominant size, readable at thumbnail size, occupying top 40% of image"
Agente responsável: Clara Criativo → Nano Executor regenera criativo-03.png

---

## Resumo do Batch
✅ Criativos prontos para Meta Ads Manager: criativo-01.png, criativo-02.png, criativo-04.png, criativo-05.png
❌ Ação necessária: criativo-03.png — Clara ajusta prompt + Nano regenera
```

## Veto Conditions

Se o score geral de qualquer criativo for < 7/10 OU qualquer critério individual < 4/10: emitir REPROVADO para aquele criativo e acionar retorno ao step-05 após confirmação do usuário.

## Quality Criteria

- [ ] Todos os criativos avaliados (imagem + copy)
- [ ] Scores com justificativa para cada critério
- [ ] Veredicto claro por criativo
- [ ] Problemas críticos com localização + correção + agente responsável
- [ ] Resumo do batch com criativos prontos para upload
