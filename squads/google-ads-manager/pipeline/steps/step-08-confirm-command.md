---
execution: inline
agent: squads/google-ads-manager/agents/tiago-telegram
inputFile: squads/google-ads-manager/output/action-log-2026-04-30.json
outputFile: squads/google-ads-manager/output/telegram-sent-2026-04-30.json
---

# Step 08: Confirm Command via Telegram

## Context Loading

Load these files before executing:
- `squads/google-ads-manager/output/action-log-YYYY-MM-DD.json` — resultado da execução do Carlos Comandos

## Instructions

### Process

1. Ler `confirmation_message` do log de ação gerado pelo Carlos Comandos
2. Executar task `send-telegram.md`: enviar a mensagem de confirmação via Telegram (chat_id: 684679090)
3. Se ação foi bloqueada por `pending_confirmation`: enviar mensagem de pedido de confirmação com instrução de como confirmar
4. Registrar envio em log

## Output Format

```json
{
  "sent_at": "2026-04-30T14:32:18-03:00",
  "chat_id": "684679090",
  "type": "command_confirmation",
  "action": "PAUSE_CAMPAIGN",
  "status": "ok",
  "message_id": "12350"
}
```

## Output Example

Mensagem enviada ao Telegram:
```
✅ *EXECUTADO*

📊 Conta: MultiChatApp
🎯 Alvo: Campanha "WhatsApp Pro"
⚡ Ação: Status ENABLED → PAUSED
🕐 30/04/2026 14:32:15
⚠️ Impacto estimado: \~R$ 287/semana interrompidos
```

## Veto Conditions

Reject and redo if ANY are true:
1. Mensagem não enviada e nenhum log de erro — Carlos Comandos executou mas Wil não foi notificado
2. Mensagem enviada para chat_id errado

## Quality Criteria

- [ ] Mensagem enviada com message_id registrado
- [ ] chat_id "684679090" usado
- [ ] Tipo "command_confirmation" no log (diferente de "report")
- [ ] Caracteres especiais MarkdownV2 escapados
