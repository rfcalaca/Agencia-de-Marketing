---
task: "Configurar Sessão Higgsfield"
order: 1
input: |
  - prompts_file: pipeline/data/prompts.md
  - image_mode: pipeline/data/image-mode.md
output: |
  - session_confirmed: Sessão configurada e settings verificados
  - browser_state: Browser aberto em higgsfield.ai/create/video/
---

# Configurar Sessão Higgsfield

Abre o browser e confirma todos os settings do Seedance 2.0 antes de iniciar qualquer geração.

## Process

1. **Navegar** para `higgsfield.ai/create/video/` via `browser_navigate`.

2. **Aguardar página carregar**: Verificar que o campo de prompt está visível.

3. **Confirmar Model**: Verificar que "Seedance 2.0" ou "Seedance 2.0 Fast" está selecionado. Se não, selecionar.

4. **Confirmar Settings**:
   - Aspect ratio: **9:16**
   - Duration: **8s**
   - Resolution: **720p**
   - Reference image: **OFF** (a menos que image_mode seja /reference/ ou imagem gerada)

5. **Se image-to-video**: Verificar que botão de upload de imagem está disponível.

6. **Capturar screenshot** da tela com settings confirmados para registro.

7. **Reportar**: `✅ Sessão configurada. Seedance 2.0 Fast | 9:16 | 8s | 720p`

## Output Format

```
Sessão Configurada:
- URL: higgsfield.ai/create/video/
- Modelo: Seedance 2.0 Fast
- Ratio: 9:16
- Duração: 8s
- Resolução: 720p
- Reference image: OFF/ON
- Status: ✅ Pronto para gerar
```

## Output Example

```
✅ Sessão configurada — Higgsfield Seedance 2.0

URL: higgsfield.ai/create/video/
Modelo: Seedance 2.0 Fast ✓
Aspect ratio: 9:16 ✓
Duration: 8s ✓
Resolution: 720p ✓
Reference image: OFF ✓

Pronto para processar 4 prompts.
```

## Quality Criteria

- [ ] URL correta: `higgsfield.ai/create/video/`
- [ ] Modelo Seedance 2.0 confirmado na interface
- [ ] Todos os 4 settings confirmados (ratio, duration, resolution, reference)
- [ ] Screenshot capturado com settings visíveis
- [ ] Nenhuma geração iniciada antes desta task completar

## Veto Conditions

Rejeitar se ANY for verdadeiro:
1. Modelo selecionado não é Seedance 2.0 (pode ser outro modelo do Higgsfield)
2. Aspect ratio diferente de 9:16
