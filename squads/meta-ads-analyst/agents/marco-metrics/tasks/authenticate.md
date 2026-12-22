---
task: "Autenticar na Meta Ads API"
order: 1
input: |
  - ad_account_id: ID da conta de anúncios (formato act_XXXXXXXXXX)
  - access_token: Token de acesso com permissão ads_read e read_insights
output: |
  - auth_status: "success" ou "error"
  - token_expiry: data de expiração do token (se disponível)
  - account_name: nome da conta recuperado da API
  - error_details: detalhes do erro (se houver)
---

# Autenticar na Meta Ads API

Valida o access token e confirma acesso à conta de anúncios antes de iniciar qualquer coleta de dados.

## Process

1. Fazer chamada de validação: `GET /me?access_token={token}` — confirmar que o token é válido e retorna user_id.
2. Fazer chamada de verificação de conta: `GET /act_{account_id}?fields=name,account_status,currency&access_token={token}` — confirmar acesso à conta e retornar nome.
3. Verificar `account_status`: 1 = Ativa, 2 = Desativada, 9 = Pendente. Se não for 1, reportar e interromper.
4. Registrar resultado: auth_status, account_name, currency, e timestamp da autenticação.

## Output Format

```yaml
auth_status: "success"
account_name: "NovaSpark - Tráfego"
account_id: "act_123456789"
currency: "BRL"
authenticated_at: "2026-04-06T12:00:00Z"
```

## Output Example

```yaml
auth_status: "success"
account_name: "MultiChatApp - Campanhas Conversão"
account_id: "act_987654321"
currency: "BRL"
authenticated_at: "2026-04-06T10:30:00Z"
```

## Quality Criteria

- [ ] Token validado com chamada real à API (não apenas verificação de formato)
- [ ] Nome da conta confirmado — nunca assumir que o account_id é o correto sem verificar
- [ ] account_status verificado — interromper se conta não estiver ativa (status ≠ 1)

## Veto Conditions

Reject and redo if ANY are true:
1. Token inválido (erro 190) — registrar erro e solicitar novo token ao usuário
2. Account status diferente de 1 (ativa) — registrar status e interromper pipeline
