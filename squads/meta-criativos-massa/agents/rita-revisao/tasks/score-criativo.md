---
task: "Score de Criativo e Copy"
order: 1
input: |
  - copy_ads: copy-ads.md com todas as variações de copy por criativo
  - imagens: arquivos .png gerados (lidos via Read tool)
  - quality_criteria: pipeline/data/quality-criteria.md com thresholds
output: |
  - scores_parciais: scores individuais por criativo prontos para feedback na task 2
---

# Score de Criativo e Copy

Avalia cada par (imagem + copy) contra os critérios de qualidade e atribui scores individuais com justificativa.

## Process

1. **Ler quality-criteria.md** para internalizcar os thresholds antes de avaliar

2. **Para cada criativo aprovado no checkpoint**, avaliar independentemente:

   **Avaliação da Imagem**:
   - Clareza do hook visual: headline legível em thumbnail? (0-10)
   - Hierarquia visual: olho flui de headline → sub-elemento → CTA? (0-10)
   - Contraste: texto legível contra o fundo? (0-10)
   - Qualidade técnica: sem artefatos, sem texto cortado, proporção correta? (0-10)

   **Avaliação da Copy**:
   - Força do hook no primary text: 125 chars iniciais são suficientes para parar o scroll? (0-10)
   - Congruência ângulo visual/copy: mesma emoção dominante? (0-10)
   - CTA: presente, específico, imperativo? (0-10)
   - Conformidade técnica: chars dentro dos limites? (0-10)

3. **Calcular scores separados**: média de imagem e média de copy

4. **Identificar critérios abaixo de 4/10** → REJEIÇÃO automática independente da média

5. **Documentar scores** em estrutura YAML para a task de feedback

## Output Format

```yaml
# Scores — [Nome do Produto]

scores:
  - criativo_id: "01"
    hook_id: "hook-01"
    angulo: "dor"
    filename: "criativo-01.png"

    imagem:
      clareza_hook: 8
      clareza_hook_justificativa: "Headline 'Elimine até 4kg em 10 Dias' visível e legível"
      hierarquia_visual: 7
      hierarquia_visual_justificativa: "..."
      contraste: 9
      contraste_justificativa: "..."
      qualidade_tecnica: 8
      qualidade_tecnica_justificativa: "..."
      score_imagem: 8.0

    copy:
      forca_hook: 8
      forca_hook_justificativa: "..."
      congruencia: 9
      congruencia_justificativa: "..."
      cta_presente: 9
      cta_presente_justificativa: "..."
      conformidade_tecnica: 10
      conformidade_tecnica_justificativa: "..."
      score_copy: 9.0

    score_geral: 8.5
    rejeicao_automatica: false
    veredicto_provisorio: "APROVADO"
```

## Output Example

```yaml
# Scores — Protocolo de Ativação Metabólica

scores:
  - criativo_id: "01"
    hook_id: "hook-01"
    angulo: "dor"
    filename: "criativo-01.png"

    imagem:
      clareza_hook: 9
      clareza_hook_justificativa: "Headline 'Elimine até 4kg em Apenas 10 Dias' em bold neon legível mesmo em thumbnail pequeno"
      hierarquia_visual: 8
      hierarquia_visual_justificativa: "Olho vai de headline → maçã → preço. Fluxo natural e claro."
      contraste: 9
      contraste_justificativa: "Texto branco + acento neon em fundo #0a0a0a. Contraste estimado 15:1, muito acima do mínimo."
      qualidade_tecnica: 8
      qualidade_tecnica_justificativa: "Imagem sem artefatos, 412KB, proporção 4:5 correta. Texto não cortado nas bordas."
      score_imagem: 8.5

    copy:
      forca_hook: 8
      forca_hook_justificativa: "Primary text A começa com dor reconhecível ('Cansada de tentar...'). Hook completo em 118 chars."
      congruencia: 9
      congruencia_justificativa: "Imagem e copy A usam ângulo de dor alinhados. Copy B e C diversificam adequadamente."
      cta_presente: 10
      cta_presente_justificativa: "Todos os 3 primary texts terminam com CTA imperativo específico."
      conformidade_tecnica: 10
      conformidade_tecnica_justificativa: "A: 118 chars, B: 112 chars, C: 107 chars. Headline: 28 chars. Description: 26 chars."
      score_copy: 9.25

    score_geral: 8.875
    rejeicao_automatica: false
    veredicto_provisorio: "APROVADO"

  - criativo_id: "03"
    hook_id: "hook-07"
    angulo: "prova_social"
    filename: "criativo-03.png"

    imagem:
      clareza_hook: 3
      clareza_hook_justificativa: "Headline gerada com tipografia muito pequena — ilegível em thumbnail mobile"
      hierarquia_visual: 5
      hierarquia_visual_justificativa: "Muitos elementos competindo. Olho não sabe onde ir primeiro."
      contraste: 7
      contraste_justificativa: "Contraste adequado mas texto cinza sobre fundo escuro está no limite"
      qualidade_tecnica: 7
      qualidade_tecnica_justificativa: "Sem artefatos, tamanho OK. Proporção correta."
      score_imagem: 5.5

    copy:
      forca_hook: 8
      congruencia: 7
      cta_presente: 9
      conformidade_tecnica: 10
      score_copy: 8.5

    score_geral: 7.0
    rejeicao_automatica: true
    motivo_rejeicao: "clareza_hook_imagem = 3/10 (abaixo de 4/10 — trigger automático)"
    veredicto_provisorio: "REPROVADO"
```

## Quality Criteria

- [ ] Todos os 5 criativos do batch avaliados
- [ ] Scores com justificativa de ao menos 1 frase para cada critério
- [ ] Rejeições automáticas identificadas (critério < 4/10)
- [ ] Veredicto provisório por criativo
- [ ] Score separado para imagem e copy

## Veto Conditions

Não há veto nesta task — é uma task de avaliação, não de criação. Se não for possível avaliar (imagem corrompida, copy ausente), documentar o problema e marcar como REPROVADO com motivo.
