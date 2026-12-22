---
execution: subagent
agent: bruno-browser
model_tier: fast
inputFile: squads/espiao-meta-ads/pipeline/data/alvo.md
outputFile: squads/espiao-meta-ads/output/reports
---

# Step 02: Scraping da Ads Library

## Context Loading

Carregue estes arquivos antes de executar:
- `squads/espiao-meta-ads/pipeline/data/alvo.md` — nome do concorrente, URL e quantidade de anúncios definidos no checkpoint
- `squads/espiao-meta-ads/pipeline/data/domain-framework.md` — contexto do squad e convenções de output

## Instructions

### Process

1. **Leia o arquivo alvo.md** para extrair:
   - `NOME`: nome do concorrente
   - `URL`: URL da Facebook Ads Library
   - `MAX_ADS`: quantidade de anúncios (5, 10 ou 20)

2. **Verifique o ambiente virtual** da skill:
   ```bash
   ls "/Users/erick/Documents/Software/Agencia 100% AI/Agent_Agency/skills/espionar-concorrente-full/.venv/bin/python" 2>/dev/null && echo "venv ok" || echo "venv missing"
   ```
   Se o venv não existir, crie:
   ```bash
   cd "/Users/erick/Documents/Software/Agencia 100% AI/Agent_Agency/skills/espionar-concorrente-full" && python3 -m venv .venv && source .venv/bin/activate && pip install -r scripts/requirements.txt && playwright install chromium
   ```

3. **Execute o scraping** (rode em background com run_in_background=true):
   ```bash
   cd "/Users/erick/Documents/Software/Agencia 100% AI/Agent_Agency/skills/espionar-concorrente-full" && source .venv/bin/activate && GEMINI_API_KEY="SUA_GEMINI_API_KEY" python scripts/main.py --name "<NOME>" --no-headless --max-ads <MAX_ADS> --output-base "/Users/erick/Documents/Software/Agencia 100% AI/Agent_Agency/squads/espiao-meta-ads/output/reports" '<URL>'
   ```
   Use aspas **simples** na URL. Monitore com Monitor tool aguardando "✓ pronto" ou "Traceback".

4. **Localize o output** após conclusão:
   - O script gera: `squads/espiao-meta-ads/output/reports/<slug>/<YYYY-MM-DD>/`
   - Verifique a existência de `report.html`, `insights.md` e `index.json`

5. **Registre o caminho** do output no arquivo de resultado para o próximo agente usar.

## Output Format

```
SCRAPING_RESULT:
concorrente: <nome>
output_dir: squads/espiao-meta-ads/output/reports/<slug>/<YYYY-MM-DD>
report_html: squads/espiao-meta-ads/output/reports/<slug>/<YYYY-MM-DD>/report.html
insights_md: squads/espiao-meta-ads/output/reports/<slug>/<YYYY-MM-DD>/insights.md
index_json: squads/espiao-meta-ads/output/reports/<slug>/<YYYY-MM-DD>/index.json
ads_count: <N>
status: success | partial | failed
notas: <observações se necessário>
```

## Output Example

```
SCRAPING_RESULT:
concorrente: Pedro Sobral
output_dir: squads/espiao-meta-ads/output/reports/pedro-sobral/2026-05-02
report_html: squads/espiao-meta-ads/output/reports/pedro-sobral/2026-05-02/report.html
insights_md: squads/espiao-meta-ads/output/reports/pedro-sobral/2026-05-02/insights.md
index_json: squads/espiao-meta-ads/output/reports/pedro-sobral/2026-05-02/index.json
ads_count: 10
status: success
notas: 8 ads com vídeo, 2 com imagem. Todos transcritos com sucesso.
```

## Veto Conditions

Rejeitar e refazer se:
1. O output_dir não existir ou não contiver `insights.md` e `index.json`
2. O status for `failed` (verificar logs e corrigir antes de passar para o próximo step)

## Quality Criteria

- [ ] Script executou sem Traceback fatal
- [ ] Pasta de output criada com estrutura correta
- [ ] insights.md contém texto (não está vazio)
- [ ] index.json contém array de ads com pelo menos 1 item
