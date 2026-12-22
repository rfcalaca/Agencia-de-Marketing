---
execution: inline
agent: squads/google-ads-manager/agents/carlos-comandos
inputFile: squads/google-ads-manager/pipeline/data/command-input.md
outputFile: squads/google-ads-manager/output/action-log-2026-04-30.json
---

# Step 07: Execute Command

## Context Loading

Load these files before executing:
- `squads/google-ads-manager/pipeline/data/command-input.md` — comando digitado pelo usuário no checkpoint anterior
- `squads/google-ads-manager/pipeline/data/accounts-config.md` — credenciais e customer_ids das contas
- `squads/google-ads-manager/pipeline/data/command-reference.md` — referência de sintaxe e mapeamento de ações

## Instructions

### Process

1. Executar task `parse-command.md`: identificar tipo de ação, conta, alvo e parâmetros do comando
2. Se parsing retornou `valid: false`: apresentar erro com sintaxe correta e interromper
3. Se `ambiguous: true`: apresentar lista de opções e aguardar especificação
4. Executar task `execute-action.md`: resolver IDs via GAQL e executar ação na Google Ads API
5. Se `requires_confirmation` e não há "CONFIRMAR" no comando: apresentar pedido de confirmação e aguardar
6. Executar task `confirm-action.md`: formatar confirmação de sucesso ou erro
7. Salvar log em `output/action-log-YYYY-MM-DD.json`

## Output Format

```json
{
  "command": "PAUSAR CAMPANHA \"WhatsApp Pro\" CONTA MultiChatApp",
  "parsed_action": "PAUSE_CAMPAIGN",
  "account": "MultiChatApp",
  "target": "WhatsApp Pro",
  "status": "ok | error | pending_confirmation | ambiguous",
  "executed_at": "2026-04-30T14:32:15-03:00",
  "impact_estimate": "~R$ 287/semana interrompidos",
  "api_resource_name": "customers/1234567890/campaigns/9876543210",
  "confirmation_message": "[mensagem para Tiago Telegram enviar]"
}
```

## Output Example

```json
{
  "command": "PAUSAR CAMPANHA \"WhatsApp Pro\" CONTA MultiChatApp",
  "parsed_action": "PAUSE_CAMPAIGN",
  "account": "MultiChatApp",
  "customer_id": "1234567890",
  "target": "WhatsApp Pro",
  "campaign_id": "9876543210",
  "status": "ok",
  "executed_at": "2026-04-30T14:32:15-03:00",
  "impact_estimate": "~R$ 287/semana de gasto interrompido",
  "api_resource_name": "customers/1234567890/campaigns/9876543210",
  "confirmation_message": "✅ EXECUTADO: Campanha pausada\n📊 Conta: MultiChatApp\n🎯 Alvo: WhatsApp Pro\n⚡ Ação: ENABLED → PAUSED\n🕐 30/04/2026 14:32:15\n⚠️ Impacto: ~R$ 287/semana interrompidos"
}
```

## Veto Conditions

Reject and redo if ANY are true:
1. Ação REMOVER executada sem `confirmed: true` no input — confirmar é obrigatório
2. Valor monetário enviado sem conversão para micros — causa orçamento errado por 1 milhão

## Quality Criteria

- [ ] Comando parseado corretamente (tipo, conta, alvo, parâmetros)
- [ ] ID do recurso resolvido via GAQL (não por nome direto)
- [ ] Ação executada com resposta da API documentada
- [ ] Log salvo com timestamp e impact_estimate
- [ ] confirmation_message formatada para Tiago Telegram
