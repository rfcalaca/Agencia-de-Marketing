---
task: "Executar Scraping"
order: 2
input: |
  - nome: Nome do concorrente (de alvo.md)
  - url: URL da Facebook Ads Library (de alvo.md)
  - max_ads: Quantidade de anúncios a coletar (de alvo.md)
  - ambiente_status: Resultado da task anterior (deve ser ok ou setup_done)
output: |
  - output_dir: Caminho completo do diretório gerado
  - report_html: Caminho do report.html
  - insights_md: Caminho do insights.md
  - index_json: Caminho do index.json
  - ads_count: Número real de ads coletados
  - status: success | partial | failed
  - notas: Observações sobre erros ou limitações
---

# Executar Scraping

Executa a skill espionar-concorrente-full para coletar e analisar os anúncios do concorrente.

## Process

1. **Ler alvo.md** e extrair NOME, URL e MAX_ADS.

2. **Executar o script** (background):
   ```bash
   cd "/Users/erick/Documents/Software/Agencia 100% AI/Agent_Agency/skills/espionar-concorrente-full" && source .venv/bin/activate && GEMINI_API_KEY="SUA_GEMINI_API_KEY" python scripts/main.py --name "<NOME>" --no-headless --max-ads <MAX_ADS> --output-base "/Users/erick/Documents/Software/Agencia 100% AI/Agent_Agency/squads/espiao-meta-ads/output/reports" '<URL>'
   ```
   Usar aspas **simples** na URL. Monitorar com Monitor tool aguardando "✓ pronto" ou erro.

3. **Localizar o output**: encontrar o diretório criado em `squads/espiao-meta-ads/output/reports/`.

4. **Verificar a integridade**: confirmar que `report.html`, `insights.md` e `index.json` existem e têm conteúdo.

5. **Contar os ads**: listar diretórios `ad-NNN/` para confirmar o número real coletado.

## Output Format

```yaml
output_dir: "squads/espiao-meta-ads/output/reports/<slug>/<YYYY-MM-DD>"
report_html: "squads/espiao-meta-ads/output/reports/<slug>/<YYYY-MM-DD>/report.html"
insights_md: "squads/espiao-meta-ads/output/reports/<slug>/<YYYY-MM-DD>/insights.md"
index_json: "squads/espiao-meta-ads/output/reports/<slug>/<YYYY-MM-DD>/index.json"
ads_count: 10
status: success
notas: ""
```

## Output Example

```yaml
output_dir: "squads/espiao-meta-ads/output/reports/pedro-sobral/2026-05-02"
report_html: "squads/espiao-meta-ads/output/reports/pedro-sobral/2026-05-02/report.html"
insights_md: "squads/espiao-meta-ads/output/reports/pedro-sobral/2026-05-02/insights.md"
index_json: "squads/espiao-meta-ads/output/reports/pedro-sobral/2026-05-02/index.json"
ads_count: 10
status: success
notas: "8 ads com vídeo transcritos com sucesso. 2 ads com imagem descritos. Tempo total: 4m32s."
```

## Quality Criteria

- [ ] Script executado com GEMINI_API_KEY no ambiente
- [ ] URL passada com aspas simples
- [ ] Output verificado via ls/cat (não assumido)
- [ ] ads_count reflete o número real de diretórios ad-NNN/
- [ ] status reflete a realidade: partial se alguns ads falharam

## Veto Conditions

Rejeitar e refazer se:
1. `insights.md` não existir ou estiver vazio após a execução
2. O script retornou "Traceback" sem recuperação (não marcar como partial — é failed)
