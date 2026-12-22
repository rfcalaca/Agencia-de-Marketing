---
task: "Salvar e Organizar Output"
order: 3
input: |
  - downloaded_file: Arquivo .mp4 baixado (nome original do browser)
  - prompt_text: Texto do prompt (para extrair keyword)
  - prompt_index: Número do prompt no lote (01, 02...)
  - output_date: Data atual no formato YYYY-MM-DD
output: |
  - renamed_file: Arquivo .mp4 renomeado e movido para pasta correta
  - file_path: Path absoluto do arquivo final
  - file_size_mb: Tamanho em MB para validação
---

# Salvar e Organizar Output

Renomeia e move o vídeo para a pasta de data correta com nomenclatura padronizada.

## Process

1. **Extrair keyword do prompt**: Identificar a palavra-chave principal do prompt (sujeito ou ação mais descritiva). Máximo 3 palavras, sem espaços → usar hífens. Exemplo: `tokyo-night`, `coffee-pour`, `product-orbit`.

2. **Formatar índice**: Zero-padding de 2 dígitos. Ex: prompt 1 → `01`, prompt 9 → `09`.

3. **Construir nome do arquivo**: `{keyword}-{NN}.mp4`. Exemplos:
   - `tokyo-night-01.mp4`
   - `coffee-pour-02.mp4`
   - `product-orbit-03.mp4`

4. **Verificar/criar pasta de destino**: `squads/videos-animados-2/output/{YYYY-MM-DD}/`.

5. **Mover e renomear** o arquivo da pasta de downloads do browser para o destino.

6. **Verificar** que arquivo existe no destino E tamanho > 1MB.

7. **Log**: `[{index}/{total}] ✅ {filename} salvo ({size}MB) em output/{date}/`

## Output Format

```
✅ Arquivo salvo:
- Nome: {keyword}-{NN}.mp4
- Path: squads/videos-animados-2/output/YYYY-MM-DD/{keyword}-{NN}.mp4
- Tamanho: XMB
```

## Output Example

```
✅ Arquivo salvo:
- Nome: tokyo-night-01.mp4
- Path: squads/videos-animados-2/output/2026-04-23/tokyo-night-01.mp4
- Tamanho: 42MB
- Status: ✅ Verificado
```

## Quality Criteria

- [ ] Keyword extraída do prompt (não do nome gerado pelo browser)
- [ ] Índice com zero-padding de 2 dígitos
- [ ] Pasta `output/YYYY-MM-DD/` criada se não existir
- [ ] Arquivo no destino com tamanho > 1MB
- [ ] Nenhum arquivo com nome genérico do browser (ex: `download.mp4`, `video.mp4`)

## Veto Conditions

Rejeitar e retentar mover se ANY for verdadeiro:
1. Arquivo no destino tem tamanho < 1MB (download incompleto)
2. Arquivo ainda está na pasta de downloads com nome genérico após tentativa de mover
