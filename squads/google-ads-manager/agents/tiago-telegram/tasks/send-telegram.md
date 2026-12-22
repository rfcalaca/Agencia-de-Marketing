---
task: "Send Telegram"
order: 2
input: |
  - telegram_message: saída da task format-telegram-message.md
output: |
  - send_result: confirmação de envio com message_id ou erro
---

# Send Telegram

Envia a mensagem formatada para o Wil via Telegram usando a skill telegram-notify.

## Process

1. Ler mensagem(ns) formatada(s) da task anterior
2. Para cada mensagem, chamar `mcp__plugin_telegram_telegram__reply` com `chat_id="684679090"`, `text=mensagem`, `format="markdownv2"`
3. Verificar retorno: se `message_id` presente = sucesso; se erro = capturar código e mensagem
4. Se erro 400 (Bad Request): verificar se há caracteres não escapados na mensagem e tentar novamente com texto puro (format="text")
5. Registrar resultado em `squads/google-ads-manager/output/telegram-sent-YYYY-MM-DD.json`

## Output Format

```yaml
sent:
  - message_index: 1
    status: ok | error
    message_id: "12345"
    sent_at: "2026-04-30T14:15:00-03:00"
    error_code: null
    error_message: null
  - message_index: 2  # Se houve segunda mensagem
    status: ok
    message_id: "12346"
    sent_at: "2026-04-30T14:15:02-03:00"

chat_id: "684679090"
total_sent: 1
log_file: "squads/google-ads-manager/output/telegram-sent-2026-04-30.json"
```

## Output Example

```yaml
sent:
  - message_index: 1
    status: ok
    message_id: "12345"
    sent_at: "2026-04-30T14:15:00-03:00"
    format_used: "markdownv2"
    error_code: null
    error_message: null

chat_id: "684679090"
total_sent: 1
log_file: "squads/google-ads-manager/output/telegram-sent-2026-04-30.json"
```

Exemplo com fallback para texto puro (markdownv2 falhou):
```yaml
sent:
  - message_index: 1
    status: ok
    message_id: "12346"
    sent_at: "2026-04-30T14:15:03-03:00"
    format_used: "text"
    error_code: null
    error_message: null
    note: "Fallback to plain text after markdownv2 error 400"
chat_id: "684679090"
total_sent: 1
```

## Quality Criteria

- [ ] `mcp__plugin_telegram_telegram__reply` chamado com `chat_id="684679090"`
- [ ] `format="markdownv2"` usado
- [ ] message_id retornado e registrado no log
- [ ] Erro 400 tratado com fallback para text puro
- [ ] Log salvo em `output/telegram-sent-YYYY-MM-DD.json`

## Veto Conditions

Rejeitar e refazer se ANY for verdadeiro:
1. API retornou erro sem tentativa de fallback — deve tentar ao menos uma vez com format="text"
2. message_id ausente no resultado de sucesso — indica que a mensagem não foi realmente enviada
