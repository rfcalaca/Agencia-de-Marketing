---
task: "Revisar Prompts Pré-Geração"
order: 1
input: |
  - prompts_file: pipeline/data/prompts.md
  - quality_criteria: pipeline/data/quality-criteria.md
output: |
  - review_result: APROVAR lote / REJEITAR com lista de correções
  - prompts_approved: Boolean
---

# Revisar Prompts Pré-Geração

Revisa todos os prompts do lote antes de qualquer geração, verificando os 6 elementos da fórmula Seedance 2.0.

## Process

1. **Ler** `pipeline/data/quality-criteria.md` e `pipeline/data/prompts.md`.

2. **Para cada prompt**, verificar os 6 elementos e critérios:

   | Elemento | Critério | Veto? |
   |---|---|---|
   | Subject | Específico com características visuais | Não |
   | Action | UM verbo presente contínuo | Sim (se dois verbos) |
   | Environment | Cenário + iluminação técnica | Não |
   | Camera | Exatamente 1 instrução | Sim (se dois movimentos) |
   | Style | Âncora dominante + max 1 modificador | Não |
   | Constraints | Mínimo 2 exclusões | Não |
   | Extensão | 60–100 palavras | Sim (se < 40) |
   | 9:16 | Presente | Sim |
   | Idioma | Inglês | Sim |

3. **Score por prompt** (média dos 9 critérios, cada um 0 ou 10):
   - 9/9 critérios = 10/10
   - 1 critério sem veto ausente = 8.9/10 → APROVAR com sugestão
   - 1 veto ativo = REJEITAR independente do score

4. **Compilar relatório de revisão**.

5. **Veredito do lote**:
   - Todos prompts APROVADOS → `LOTE APROVADO — iniciar geração`
   - Qualquer prompt REJEITADO → `LOTE REJEITADO — corrigir itens indicados`

## Output Format

```
==============================
 REVISÃO DE PROMPTS — VÍDEOS ANIMADOS 2.0
==============================
Lote: {data} | Skill: {skill} | Total: {N} prompts
Revisão: 1/2

--- Prompt 1/{N} ---
Subject: ✅ Específico
Action: ✅ Verbo singular
Environment: ✅ Cenário + iluminação
Camera: ✅ Uma instrução (dolly in)
Style: ✅ Âncora dominante
Constraints: ✅ 2+ exclusões
Extensão: ✅ 87 palavras
9:16: ✅ Presente
Idioma: ✅ Inglês
Score: 10/10
Veredito: APROVAR

--- Prompt 2/{N} ---
Camera: ❌ Dois movimentos simultâneos (dolly in + orbit)
Veto ativo: Camera — dois movimentos
Score: —/10 (veto ativo)
Veredito: REJEITAR
Correção obrigatória: Remover "orbit" — manter apenas "Slow dolly in"

==============================
 VEREDITO DO LOTE: REJEITADO
==============================
Itens a corrigir: Prompt 2
```

## Output Example

```
==============================
 REVISÃO DE PROMPTS — VÍDEOS ANIMADOS 2.0
==============================
Lote: 2026-04-23 | Skill: 01-cinematic | Total: 3 prompts
Revisão: 1/2

--- Prompt 1/3 ---
Todos os 9 critérios: ✅
Score: 10/10 | Veredito: APROVAR

--- Prompt 2/3 ---
Subject: ✅ | Action: ✅ | Environment: ✅
Camera: ❌ Dois movimentos — "dolly in + orbit simultaneously"
Style: ✅ | Constraints: ✅ | Extensão: ✅ 92 palavras
9:16: ✅ | Idioma: ✅
Veto ativo: Camera — dois movimentos simultâneos
Veredito: REJEITAR
Correção obrigatória: Remover "orbit" — manter apenas "Slow dolly in"

--- Prompt 3/3 ---
Todos os 9 critérios: ✅
Score: 10/10 | Veredito: APROVAR

==============================
 VEREDITO DO LOTE: REJEITADO
==============================
1 de 3 prompts rejeitado.
Corrigir Prompt 2 e resubmeter para Revisão 2/2.
```

## Quality Criteria

- [ ] Todos os 9 critérios verificados por prompt
- [ ] Vetos identificados e documentados com critério específico
- [ ] Correções obrigatórias acionáveis (o que remover/adicionar)
- [ ] Score calculado corretamente (N/10)
- [ ] Veredito do lote correto (qualquer rejeição = LOTE REJEITADO)
- [ ] Ciclo de revisão rastreado (1/2 ou 2/2)

## Veto Conditions

Emitir REJEITAR se ANY for verdadeiro:
1. Dois movimentos de câmera em um prompt
2. `9:16 aspect ratio` ausente
3. Prompt em português (não inglês)
4. Prompt abaixo de 40 palavras para cena complexa (personagem + ambiente + ação)
