---
task: "Revisar e Consolidar Relatório"
order: 1
input: |
  - analise_criativos_md: Análise de Íris
  - estrategia_contraataque_md: Estratégia de Sofia
  - company_md: Perfil de Wil
output: |
  - relatorio_final_md: Relatório consolidado em squads/espiao-meta-ads/output/relatorio-final.md
  - veredicto: APROVADO | REJEITAR
  - feedback: Notas de feedback se REJEITAR
---

# Revisar e Consolidar Relatório

Valida os outputs de Íris e Sofia e produz o relatório final consolidado.

## Process

1. **Validar a análise de Íris** (checklist de qualidade):
   - [ ] Hooks entre aspas, extraídos literalmente dos dados
   - [ ] Frequências numéricas documentadas
   - [ ] Formatos de mídia com proporção real
   - [ ] Limitações do scraping documentadas

2. **Validar a estratégia de Sofia** (checklist de qualidade):
   - [ ] Adaptações compatíveis com o tom de Wil (acessível, técnico-prático, sem guru)
   - [ ] Pelo menos 1 ideia de anúncio usa formato não explorado pelo concorrente
   - [ ] Todas as ideias mencionam IA como diferenciador
   - [ ] Gaps fundamentados em ausências reais nos dados

3. **Identificar inconsistências**: se análise e estratégia contradizem dados, corrigir ou sinalizar.

4. **Gerar relatório final consolidado**: documento único com sumário executivo, análise condensada, estratégia e plano de ação.

5. **Emitir veredicto**: APROVADO se todos os critérios passaram; REJEITAR com feedback específico se não.

## Output Format

O arquivo `relatorio-final.md` deve seguir a estrutura completa do template de Vera, incluindo:
- Cabeçalho com concorrente, data e status
- Sumário executivo (≤5 frases)
- Parte 1: O Que o Concorrente Está Fazendo
- Parte 2: O Que Wil Deve Fazer
- Parte 3: Plano de Ação — 5 Anúncios Prioritários
- Veredicto de Qualidade (tabela com ✅/⚠️/❌)

## Output Example

```markdown
# Relatório de Inteligência Competitiva
Concorrente: [NOME]
Data: 2026-05-02
Status: ✅ APROVADO

## Sumário Executivo
[3-5 frases com o achado principal e recomendação central]

## Parte 1: O Que o Concorrente Está Fazendo
[Padrão de criativos condensado + estratégia de funil]

## Parte 2: O Que Wil Deve Fazer
[Adaptar / Evitar / Oportunidades — condensado e acionável]

## Parte 3: Plano de Ação
🔴 [Anúncio 1 — hook + formato + CTA]
🔴 [Anúncio 2]
🟡 [Anúncio 3]
🟡 [Anúncio 4]
🟢 [Anúncio 5]

## Veredicto de Qualidade
| Critério | Status | Nota |
|----------|--------|------|
| Dados baseados em scraping real | ✅ | N ads analisados |
| Adaptações coerentes com tom de Wil | ✅ | tom acessível preservado |
| Ideias acionáveis | ✅ | hook + formato + CTA definidos |
| Gaps fundamentados | ✅ | ausência em N de N ads |

**Veredicto:** APROVADO
```

## Quality Criteria

- [ ] Todos os 4 critérios da tabela de veredicto avaliados (não em branco)
- [ ] Sumário executivo em ≤5 frases
- [ ] 5 anúncios com emoji de prioridade
- [ ] Arquivo salvo em squads/espiao-meta-ads/output/relatorio-final.md

## Veto Conditions

Rejeitar e refazer se:
1. O veredicto for APROVADO mas houver ⚠️ ou ❌ na tabela de qualidade sem justificativa de aceitação
2. O relatório não contiver os 5 anúncios priorizados com hooks específicos
