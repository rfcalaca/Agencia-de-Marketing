---
execution: inline
agent: renata-revisao
inputFile: squads/videos-animados-2/output/
outputFile: squads/videos-animados-2/output/session-report.md
on_reject: step-08
---

# Step 09: Revisão de Qualidade

## Context Loading

- `squads/videos-animados-2/output/YYYY-MM-DD/` — arquivos .mp4 gerados
- `squads/videos-animados-2/pipeline/data/session-resume.md` — status da sessão
- `squads/videos-animados-2/pipeline/data/prompts.md` — prompts usados
- `squads/videos-animados-2/pipeline/data/quality-criteria.md` — critérios de qualidade
- `squads/videos-animados-2/pipeline/data/lipsync-config.md` — se existir: itens que passaram por lipsync
- `squads/videos-animados-2/output/YYYY-MM-DD/lipsync-report.md` — se existir: relatório do Lucas Lipsync
- `squads/videos-animados-2/agents/renata-revisao.agent.md` — persona e princípios

## Instructions

### Process

1. Listar arquivos em `output/YYYY-MM-DD/` via Bash (`ls -lh *.mp4`).

2. Para cada arquivo .mp4:
   - Verificar existência em disco
   - Verificar tamanho > 1MB
   - Verificar nomenclatura `[keyword]-[NN].mp4`
   - Confirmar correspondência com um prompt do lote

3. Se `lipsync-config.md` existir: verificar também os arquivos `-lipsync.mp4` correspondentes.
   - Cada item do lipsync-config deve ter seu `-lipsync.mp4` em disco e > 1MB.
   - Consultar `lipsync-report.md` para cruzar com o resultado do Lucas Lipsync.

4. Comparar com SESSION-RESUME: itens Done devem ter arquivo correspondente.

4. Calcular: gerados / total planejado / falhos.

5. Gerar `session-report.md` com tabela completa e próximos passos.

6. Emitir veredito final: `APROVADO` (todos ok) / `APROVADO COM PENDÊNCIA` (alguns falharam) / `REJEITAR` (falhas críticas ou arquivos corrompidos).

## Output Format

```markdown
# Session Report — YYYY-MM-DD
## Squad: Vídeos Animados 2.0 | Skill: {id}
## Total: N | Gerados: M | Falhos: F | Lipsync: L

| # | Arquivo                    | Tamanho | Status    | Observação      |
|---|----------------------------|---------|-----------|-----------------|
| 1 | keyword-01.mp4            | 42MB    | ✅ Ok     |                 |
| 1 | keyword-01-lipsync.mp4    | 36MB    | ✅ Ok     | Wav2Lip         |
| 2 | keyword-02.mp4            | —       | ❌ Falhou | Timeout 8min    |

## Próximos Passos
{itens pendentes para regenerar}

## Veredito Final: APROVADO / APROVADO COM PENDÊNCIA / REJEITAR
```

## Output Example

```markdown
# Session Report — 2026-04-23
## Squad: Vídeos Animados 2.0 | Skill: 01-cinematic
## Total: 3 | Gerados: 2 | Falhos: 1

| # | Arquivo              | Tamanho | Status    | Observação         |
|---|----------------------|---------|-----------|---------------------|
| 1 | tokyo-night-01.mp4  | 42MB    | ✅ Ok     |                     |
| 2 | coffee-macro-02.mp4 | 38MB    | ✅ Ok     |                     |
| 3 | —                   | —       | ❌ Falhou | Timeout 8min        |

## Próximos Passos
- Regenerar Prompt 3 (walking-alley) na próxima sessão
- Leia SESSION-RESUME.md e continue de onde paramos

## Veredito Final: APROVADO COM PENDÊNCIA
2/3 vídeos gerados com sucesso. 1 item para regenerar.
```

## Veto Conditions

Emitir REJEITAR se ANY for verdadeiro:
1. Arquivo marcado Done no SESSION-RESUME não existe em disco
2. Arquivo existe com tamanho < 1MB (download corrompido)
3. Item marcado como lipsync no lipsync-config não tem o `-lipsync.mp4` correspondente (falha silenciosa do Lucas Lipsync)

## Quality Criteria

- [ ] Arquivos verificados em disco (não apenas no log)
- [ ] Tamanho > 1MB por arquivo
- [ ] session-report.md salvo em output/YYYY-MM-DD/
- [ ] Veredito coerente com resultados reais
- [ ] Próximos passos listados para itens com falha
