---
type: inline
---

# Step 09: Entrega via Telegram (Obrigatório)

Enviar resumo executivo do relatório aprovado para o Telegram do usuário. **Este step é obrigatório — executa automaticamente após toda aprovação.**

## Instructions

1. **Ler** `squads/meta-ads-analyst/output/strategy-report.md` (versão atual do run)

2. **Compor mensagem** em Português (Brasil) com o seguinte formato:

```
📊 *Relatório Meta Ads — [Nome da Conta]*
📅 Período: [data início] a [data fim]

━━━━━━━━━━━━━━━━━━━━━
📌 *Resumo Executivo*

• [Bullet 1 do resumo executivo]
• [Bullet 2 do resumo executivo]
• [Bullet 3 do resumo executivo]

━━━━━━━━━━━━━━━━━━━━━
🎯 *Métricas Principais*

| Métrica | Valor | Status |
|---|---|---|
[Linhas da tabela de métricas principais — incluir: Investimento, CPM, CTR, IC Rate, ROAS, Compras]

━━━━━━━━━━━━━━━━━━━━━
📋 *Decisão por Campanha*

[Para cada campanha: ícone de ação + nome completo da campanha + ROAS + ação]

━━━━━━━━━━━━━━━━━━━━━
⚡ *Próximos Passos (esta semana)*

1. [Ação 1]
2. [Ação 2]
3. [Ação 3]

━━━━━━━━━━━━━━━━━━━━━
✅ Relatório aprovado com score [X]/10
📁 Arquivo completo salvo localmente.
```

3. **Enviar** usando a ferramenta `mcp__plugin_telegram_telegram__reply` com **chat_id fixo: `684679090`**.

   **Regra:** Sempre usar este chat_id — não perguntar, não aguardar mensagem do Telegram. Envio é automático e obrigatório.

## Quality Criteria

- [ ] Mensagem usa nomes completos das campanhas (sem abreviações)
- [ ] Todos os números batem com o strategy-report.md
- [ ] Formatação Markdown compatível com Telegram (negrito com *, itálico com _)
- [ ] Score de aprovação da Vera incluído
