---
type: checkpoint
outputFile: squads/meta-criativos-massa/pipeline/data/criativos-aprovados.md
---

# Step 08: Aprovação dos Criativos Gerados

As imagens foram geradas e salvas. Agora revise cada criativo antes de prosseguir para a geração de copy.

## Criativos gerados

Os arquivos estão em: `squads/meta-criativos-massa/output/{timestamp}/`

Use o Read tool ou abra os arquivos para visualizar:
- criativo-01.png — hook-01 (ângulo: dor)
- criativo-02.png — hook-03 (ângulo: desejo)
- criativo-03.png — hook-07 (ângulo: prova social)
- criativo-04.png — hook-09 (ângulo: contrarian)
- criativo-05.png — hook-03 (ângulo: medo)

## O que verificar

- [ ] Headline legível no criativo?
- [ ] Cores e layout como esperado?
- [ ] Elementos de oferta (preço) corretos?
- [ ] Ângulo psicológico comunicado visualmente?

## Opções

**Opção A — Aprovar todos os criativos**
Vera Variação vai gerar a copy completa para todos.

**Opção B — Selecionar criativos específicos**
Informe os IDs dos criativos aprovados (ex: "criativo-01, criativo-03, criativo-05").
Os demais são descartados desta execução.

**Opção C — Regerar um criativo com ajuste de prompt**
Informe o ID do criativo e qual ajuste quer no prompt. Clara e Nano Executor refazem apenas aquele.

---

Digite A para aprovar todos, liste os IDs que quer manter, ou descreva o ajuste:

---

O Pipeline Runner salvará a lista de criativos aprovados em `pipeline/data/criativos-aprovados.md`.
