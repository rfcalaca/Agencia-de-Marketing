---
execution: inline
agent: squads/google-ads-manager/agents/tiago-telegram
inputFile: squads/google-ads-manager/output/report-2026-04-30.json
outputFile: squads/google-ads-manager/output/telegram-sent-2026-04-30.json
---

# Step 05: Send Telegram Report

## Context Loading

Load these files before executing:
- `squads/google-ads-manager/output/report-YYYY-MM-DD.json` — relatório gerado pelo Bruno BI
- `squads/google-ads-manager/agents/tiago-telegram.agent.md` — instruções de formatação e envio

## Instructions

### Process

1. Executar task `format-telegram-message.md`: extrair KPIs chave e formatar mensagem MarkdownV2 (≤ 4096 chars)
2. Executar task `send-telegram.md`: enviar via `mcp__plugin_telegram_telegram__reply` com `chat_id="684679090"` e `format="markdownv2"`
3. Registrar resultado (message_id, timestamp) em `output/telegram-sent-YYYY-MM-DD.json`

## Output Format

```json
{
  "sent_at": "2026-04-30T14:15:00-03:00",
  "chat_id": "684679090",
  "messages": [
    {
      "index": 1,
      "status": "ok",
      "message_id": "12345",
      "length": 892
    }
  ],
  "total_sent": 1
}
```

## Output Example

Mensagem enviada ao Telegram:
```
📊 *Google Ads — MultiChatApp, NovaSpark — 30/04/2026*

💰 Gasto: R$ 1\.247 de R$ 1\.500 \(83% do budget\)
🎯 Conversões: 34 \(\-12% vs semana anterior\)
📈 ROAS: 3\.2x \| CPA: R$ 36,70

🔴 *CRÍTICO*: "WhatsApp Pro" CPA R$ 71,88 \(3x acima\)
🟡 *ATENÇÃO*: "Retenção Clientes" CTR caiu 28%

✅ *DESTAQUE*: "Prospecção B2B" ROAS 6\.8x — pode escalar

Top 3 Ações:
1\. `PAUSAR CAMPANHA "WhatsApp Pro" CONTA MultiChatApp`
2\. `ORÇAMENTO 150 CAMPANHA "Prospecção B2B" CONTA MultiChatApp`
3\. `NEGATIVA "grátis" CAMPANHA "WhatsApp Pro" CONTA MultiChatApp`

🔗 [Dashboard completa](http://localhost:3737)
```

## Veto Conditions

Reject and redo if ANY are true:
1. API Telegram retornou erro sem tentativa de fallback — deve tentar format="text" se markdownv2 falhar
2. message_id ausente na resposta de sucesso

## Quality Criteria

- [ ] Mensagem enviada com sucesso (status: ok + message_id)
- [ ] chat_id "684679090" usado
- [ ] format="markdownv2" aplicado
- [ ] Todos os caracteres especiais escapados
- [ ] Log JSON salvo
