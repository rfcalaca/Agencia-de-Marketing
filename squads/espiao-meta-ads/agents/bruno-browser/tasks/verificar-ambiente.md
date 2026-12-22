---
task: "Verificar Ambiente"
order: 1
input: |
  - skill_path: Caminho da skill espionar-concorrente-full
output: |
  - ambiente_status: ok | needs_setup
  - venv_path: caminho do venv se existir
  - notas: problemas encontrados
---

# Verificar Ambiente

Verifica se o ambiente virtual Python da skill está configurado e pronto para uso.

## Process

1. Checar se o `.venv` existe na pasta da skill:
   ```bash
   ls "/Users/erick/Documents/Software/Agencia 100% AI/Agent_Agency/skills/espionar-concorrente-full/.venv/bin/python" 2>/dev/null && echo "ok" || echo "missing"
   ```

2. Se **missing**, criar o venv e instalar dependências:
   ```bash
   cd "/Users/erick/Documents/Software/Agencia 100% AI/Agent_Agency/skills/espionar-concorrente-full" && python3 -m venv .venv && source .venv/bin/activate && pip install -r scripts/requirements.txt && playwright install chromium
   ```

3. Reportar o status: `ok` ou `needs_setup` (e se setup foi feito, qual foi o resultado).

## Output Format

```yaml
ambiente_status: ok | needs_setup | setup_done
venv_path: "/Users/erick/Documents/Software/Agencia 100% AI/Agent_Agency/skills/espionar-concorrente-full/.venv"
notas: ""
```

## Output Example

```yaml
ambiente_status: ok
venv_path: "/Users/erick/Documents/Software/Agencia 100% AI/Agent_Agency/skills/espionar-concorrente-full/.venv"
notas: "Venv existente. Playwright chromium instalado."
```

## Quality Criteria

- [ ] Resultado do check de venv verificado (não assumido)
- [ ] Se setup foi necessário, registrar que foi feito
- [ ] notas preenchidas com observações relevantes

## Veto Conditions

Rejeitar e refazer se:
1. O venv não existir E o setup falhou (pip install ou playwright install retornou erro)
2. O resultado foi "ok" sem ter verificado via Bash (nunca assumir)
