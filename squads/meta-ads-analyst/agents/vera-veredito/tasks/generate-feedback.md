---
task: "Emitir Veredito e Feedback"
order: 2
input: |
  - dimension_scores: scores por dimensão da tarefa anterior
  - checklist_results: itens PASS/FAIL
  - failed_items: itens que falharam com evidência
output: |
  - verdict: "APROVADO" ou "REJEITAR"
  - feedback: lista de correções necessárias (se REJEITAR)
  - approval_note: nota de aprovação com destaques (se APROVADO)
---

# Emitir Veredito e Feedback

Consolida os scores e emite o veredito final com feedback acionável para a Estela Estratégia.

## Process

1. **Verificar threshold de aprovação**: APROVADO requer score ≥ 7 em TODAS as dimensões. Uma única dimensão com score < 7 → REJEITAR.

2. **Se APROVADO**: escrever nota de aprovação destacando os pontos fortes do relatório (máx. 3 bullets) e emitir veredito.

3. **Se REJEITAR**: listar todos os itens ❌ FAIL com instrução específica de correção para cada um. Nunca devolver apenas "melhorar X" — sempre especificar exatamente o que mudar e onde no relatório.

4. **Formatar veredito** em maiúsculas e destaque visual para garantir que é inconfundível.

5. **Verificar se o pipeline deve retornar** ao Step 06 (Estela Estratégia) com o feedback de correção.

## Output Format

```markdown
# Veredito Final

## Scores por Dimensão
| Dimensão               | Score |
|-----------------------|-------|
| Completude de Dados   | 10/10 |
| Qualidade da Análise  | 8/10  |
| Recomendações         | 10/10 |
| Análise de Criativos  | 8/10  |
| Formatação            | 8/10  |
| **Score Geral**       | **8,8/10** |

---

## ✅ APROVADO

O relatório atende a todos os critérios de qualidade com score mínimo de 7/10 em todas as dimensões.

**Destaques positivos:**
- Resumo executivo preciso e independente com 3 bullets sólidos
- Recomendações priorizadas com todos os campos obrigatórios
- Identificação clara do ponto de ruptura do funil (IC Rate)

---

## ❌ REJEITAR (exemplo alternativo)

Score abaixo do mínimo em 1 dimensão:
- Análise de Criativos: 5/10 (abaixo do mínimo 7/10)

**Correções necessárias para a Estela Estratégia:**

1. **Critério falhado: "Criativos com < 7 dias marcados como dados insuficientes"**
   Correção: AD_005 aparece na tabela de scoring sem nota de insuficiência. Adicionar nota "dados insuficientes (3 dias)" ao lado do AD_005 e remover seu score A/B/C/D.

2. **Critério falhado: "Mínimo 1 variação combinada com hipótese explícita"**
   Correção: A seção de Variações menciona "testar combinações" sem especificar qual hook (ad ID) + qual body (ad ID). Especificar: "AD_005: hook dos primeiros 3s do AD_002 + body a partir de 4s do AD_001".
```

## Quality Criteria

- [ ] Veredito em maiúsculas e visualmente destacado
- [ ] Se APROVADO: nota com 3 destaques positivos
- [ ] Se REJEITAR: lista completa de todos os itens falhados com instrução específica
- [ ] Score geral calculado como média das dimensões

## Veto Conditions

Reject and redo if ANY are true:
1. Veredito não está em maiúsculas e destacado
2. REJEITAR emitido sem lista de correções específicas e acionáveis
