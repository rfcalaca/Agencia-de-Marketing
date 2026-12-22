---
task: "Gerar Imagem via API (Grok Aurora / Flux)"
order: 1
input: |
  - image_mode: Deve ser "API" para esta task
  - batch_config: Número de imagens, descrições de cena
  - xai_api_key: Chave em _opensquad/_memory/xai-api-key.txt
  - fal_api_key: Chave em _opensquad/_memory/fal-api-key.txt
output: |
  - images: ref-01.png, ref-02.png ... em output/YYYY-MM-DD/images/
  - image_report: image-report.md com status por imagem
---

# Gerar Imagem via API

Gera imagens de referência usando Grok Aurora (primário) ou Flux fal.ai (fallback).

## Process

1. **Verificar chaves**: Ler `_opensquad/_memory/xai-api-key.txt`. Se existir e não estiver vazio, usar Grok Aurora. Senão, ler `_opensquad/_memory/fal-api-key.txt`. Se ambas faltarem: parar e informar ao usuário.

2. **Para cada imagem do lote**, construir o prompt em inglês:
   ```
   {descrição da cena em inglês}, cinematic, ultra detailed, 9:16 vertical,
   no text, no watermark, professional photography
   ```

3. **Chamar API (Grok Aurora — primário)**:
   ```bash
   curl -X POST "https://api.x.ai/v1/images/generations" \
     -H "Authorization: Bearer {XAI_API_KEY}" \
     -H "Content-Type: application/json" \
     -d '{
       "model": "grok-2-image",
       "prompt": "{PROMPT}",
       "n": 1,
       "response_format": "url"
     }'
   ```
   Extrair URL de `data[0].url`. Baixar com `curl -L "{URL}" -o "output/YYYY-MM-DD/images/ref-{NN}.png"`.

4. **Fallback Flux fal.ai** (se Grok falhar ou chave ausente):
   ```bash
   curl -X POST "https://fal.run/fal-ai/flux/schnell" \
     -H "Authorization: Key {FAL_API_KEY}" \
     -H "Content-Type: application/json" \
     -d '{
       "prompt": "{PROMPT}",
       "image_size": "portrait_16_9",
       "num_inference_steps": 4
     }'
   ```
   Extrair URL de `images[0].url`. Baixar arquivo.

5. **Verificar**: Arquivo existe E tamanho > 50KB. Se < 50KB: retentar (máx 1x). Se falhar 2x: salvar placeholder preto `#0f0f13` e registrar no relatório.

6. **Salvar relatório** em `output/YYYY-MM-DD/images/image-report.md`.

## Output Format

```yaml
# Image Report
date: YYYY-MM-DD
total: N
generated: N
placeholders: N

images:
  - index: 1
    file: ref-01.png
    status: ok | placeholder
    api: grok-aurora | flux-fal | placeholder
    size_kb: 234
    prompt: "..."
```

## Output Example

```markdown
# Image Report — 2026-04-23
Total de imagens: 3
Geradas com sucesso: 2
Placeholders: 1

| # | Arquivo   | Status      | API          | Tamanho | Observação             |
|---|-----------|-------------|--------------|---------|------------------------|
| 1 | ref-01.png| ✅ Gerada   | Grok Aurora  | 312KB   |                        |
| 2 | ref-02.png| ✅ Gerada   | Grok Aurora  | 287KB   |                        |
| 3 | ref-03.png| ⚠ Placeholder| —           | —       | Timeout após 2 tentativas |
```

## Quality Criteria

- [ ] Chaves verificadas antes de qualquer chamada de API
- [ ] Prompts de imagem em inglês com sufixo de qualidade
- [ ] Cada arquivo verificado: existe e > 50KB
- [ ] Máximo 2 tentativas por imagem antes de placeholder
- [ ] Nomenclatura `ref-[NN].png` respeitada
- [ ] Relatório salvo com status por imagem

## Veto Conditions

Rejeitar e retentar se ANY for verdadeiro:
1. Arquivo salvo com tamanho < 50KB (indicativo de erro de API)
2. URL de download retornou erro HTTP 4xx ou 5xx
