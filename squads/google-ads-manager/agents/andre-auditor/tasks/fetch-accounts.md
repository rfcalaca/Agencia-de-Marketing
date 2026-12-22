---
task: "Fetch Accounts"
order: 1
input: |
  - accounts_config: pipeline/data/accounts-config.md com lista de contas e credenciais
output: |
  - accounts_status: lista de contas acessíveis e inacessíveis
  - authenticated_clients: clientes autenticados prontos para uso nas próximas tasks
---

# Fetch Accounts

Carrega e valida todas as contas Google Ads configuradas em `accounts-config.md`, testando autenticação e acessibilidade de cada uma antes de prosseguir para a extração de dados.

## Process

1. Ler `squads/google-ads-manager/pipeline/data/accounts-config.md` e extrair lista de contas com seus `customer_id` e `credentials_file`
2. Para cada conta, tentar autenticar via `GoogleAdsClient.load_from_storage(credentials_file)` ou `load_from_env()`
3. Fazer uma query de teste mínima (buscar nome da conta) para validar autenticação: `SELECT customer.descriptive_name FROM customer LIMIT 1`
4. Registrar resultado: conta acessível com `status: ok` ou inacessível com `status: error` + mensagem de erro
5. Retornar lista consolidada com todas as contas e seus status

## Output Format

```yaml
accounts:
  - name: "Nome Amigável"
    customer_id: "1234567890"
    descriptive_name: "Nome Retornado pela API"
    status: ok | error
    error_message: null | "AuthenticationError: refresh token expired"
    credentials_file: "~/.google-ads/account1-token.json"

metadata:
  total_accounts: 2
  accessible: 2
  inaccessible: 0
  checked_at: "2026-04-30T14:00:00-03:00"
```

## Output Example

```yaml
accounts:
  - name: "MultiChatApp"
    customer_id: "1234567890"
    descriptive_name: "MultiChat App - Google Ads"
    status: ok
    error_message: null
    credentials_file: "~/.google-ads/multichat-token.json"
  - name: "NovaSpark"
    customer_id: "9988776655"
    descriptive_name: "NovaSpark Prospecção"
    status: ok
    error_message: null
    credentials_file: "~/.google-ads/novaspark-token.json"

metadata:
  total_accounts: 2
  accessible: 2
  inaccessible: 0
  checked_at: "2026-04-30T14:00:00-03:00"
```

## Quality Criteria

- [ ] Todas as contas de accounts-config.md testadas (nenhuma omitida)
- [ ] Contas com erro de autenticação documentadas com mensagem clara
- [ ] `checked_at` timestamp presente
- [ ] Pelo menos 1 conta acessível — se nenhuma acessível, interromper pipeline com erro claro

## Veto Conditions

Rejeitar e interromper se ANY for verdadeiro:
1. Nenhuma conta retornou `status: ok` — sem dados para extrair, pipeline não pode continuar
2. `accounts-config.md` está vazio ou não tem nenhuma conta configurada — exibir instruções de configuração
