---
task: "Confirm Action"
order: 3
input: |
  - execution_result: saída da task execute-action.md
output: |
  - confirmation_message: mensagem de confirmação formatada para o Tiago Telegram enviar
  - action_log_entry: registro da ação para o log JSON
---

# Confirm Action

Formata a confirmação de execução e registra no log de ações.

## Process

1. Ler resultado da task `execute-action.md`
2. Se `status: ok`: formatar mensagem de confirmação positiva (✅) com todos os campos obrigatórios
3. Se `status: error`: formatar mensagem de erro (❌) com diagnóstico + sintaxe correta + exemplo
4. Se `status: pending_confirmation`: formatar mensagem de pedido de confirmação (⚠️) com preview da ação e instrução "CONFIRMAR"
5. Se `status: ambiguous`: formatar mensagem listando campanhas disponíveis
6. Salvar entrada no log `action-log-YYYY-MM-DD.json`
7. Retornar mensagem formatada para o Tiago Telegram

## Output Format

```yaml
confirmation:
  type: success | error | pending_confirmation | ambiguous
  message: |
    [mensagem formatada em texto — Tiago Telegram converte para MarkdownV2]

log_entry:
  timestamp: "2026-04-30T14:32:15-03:00"
  action: "PAUSE_CAMPAIGN"
  account: "MultiChatApp"
  resource: "WhatsApp Pro"
  status: ok | error
  impact_estimate: "~R$ 287/semana interrompidos"
  raw_command: "PAUSAR CAMPANHA 'WhatsApp Pro' CONTA MultiChatApp"
```

## Output Examples

### Sucesso:
```
✅ EXECUTADO: Campanha pausada com sucesso

📊 Conta: MultiChatApp
🎯 Alvo: Campanha "WhatsApp Pro" (ID: 9876543210)
⚡ Ação: Status alterado ENABLED → PAUSED
🕐 Horário: 30/04/2026 14:32:15
⚠️ Impacto estimado: ~R$ 287/semana de gasto interrompido
```

### Erro:
```
❌ ERRO: Campanha não encontrada

Campanha "WhatsApp Pro" não existe na conta NovaSpark.
Campanhas disponíveis em NovaSpark:
- "Outbound SaaS" (ENABLED)
- "Retargeting" (PAUSED)

Sintaxe correta:
PAUSAR CAMPANHA "Outbound SaaS" CONTA NovaSpark
```

### Pedido de Confirmação:
```
⚠️ CONFIRMAÇÃO NECESSÁRIA

Ação: REMOVER campanha "WhatsApp Pro"
Conta: MultiChatApp
⚡ ATENÇÃO: Remoção é irreversível.

Para confirmar, execute:
REMOVER CAMPANHA "WhatsApp Pro" CONTA MultiChatApp CONFIRMAR
```

## Quality Criteria

- [ ] Mensagem de sucesso inclui: conta, alvo, ação, timestamp, impacto estimado
- [ ] Mensagem de erro inclui: diagnóstico, lista de alternativas, sintaxe correta
- [ ] Pedido de confirmação inclui: ação completa, aviso de irreversibilidade, comando com CONFIRMAR
- [ ] Log entry salvo com todos os campos
- [ ] Mensagem retornada para Tiago Telegram enviar (não enviar diretamente)

## Veto Conditions

Rejeitar e refazer se ANY for verdadeiro:
1. Mensagem de sucesso sem `impact_estimate` — campo obrigatório para auditoria
2. Log entry não salvo — toda ação executada deve ter rastreio
