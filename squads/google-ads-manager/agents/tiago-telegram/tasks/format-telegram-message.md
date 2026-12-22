---
task: "Format Telegram Message"
order: 1
input: |
  - report_json: squads/google-ads-manager/output/report-YYYY-MM-DD.json (Bruno BI)
output: |
  - telegram_message: texto formatado em MarkdownV2, pronto para envio
  - message_length: tamanho em caracteres (deve ser ≤ 4096)
---

# Format Telegram Message

Formata a mensagem de relatório para envio via Telegram usando MarkdownV2, respeitando limite de 4096 caracteres.

## Process

1. Ler `report-YYYY-MM-DD.json` e extrair: spend total, budget, conversões, ROAS, CPA, anomalias críticas, anomalias de atenção, destaque positivo, top 3 recomendações com comandos
2. Montar mensagem no formato padrão (ver Output Example abaixo)
3. Escapar todos os caracteres especiais MarkdownV2: `. - ( ) ! # + = | _ [ ] { }`
4. Calcular tamanho da mensagem — se > 4096 chars, dividir em mensagem_1 (KPIs + alertas) e mensagem_2 (sugestões + comandos)
5. Retornar mensagem(ns) formatada(s) com tamanho calculado

## Regras de Formatação MarkdownV2

Caracteres que precisam de escape com `\` antes:
- Ponto: `\.` | Hífen: `\-` | Parênteses: `\(` `\)` | Exclamação: `\!`
- Hashtag: `\#` | Mais: `\+` | Igual: `\=` | Pipe: `\|` | Underscore: `\_`
- Colchetes: `\[` `\]` | Chaves: `\{` `\}`

Negrito: `*texto*` | Itálico: `_texto_` | Código: `` `código` ``

## Output Format

```yaml
messages:
  - index: 1
    text: |
      [mensagem MarkdownV2 formatada]
    length: 892
  - index: 2  # Apenas se necessário (> 4096 chars)
    text: |
      [segunda mensagem se necessária]
    length: 420

total_messages: 1
```

## Output Example

```
📊 *Google Ads — MultiChatApp — 30/04/2026*

💰 Gasto: R$ 1\.247 de R$ 1\.500 \(83% do budget\)
🎯 Conversões: 34 \(\-12% vs semana anterior\)
📈 ROAS: 3\.2x \| CPA: R$ 36,70

🔴 *CRÍTICO*: "WhatsApp Pro" com CPA R$ 71,88 \(3x acima\) \— CPA subiu 311%
🟡 *ATENÇÃO*: "Retenção Clientes" CTR caiu 28% — revisar anúncios

✅ *DESTAQUE*: "Prospecção B2B" ROAS 6\.8x — pode escalar

Top 3 Ações Recomendadas:
1\. `PAUSAR CAMPANHA "WhatsApp Pro" CONTA MultiChatApp`
2\. `ORÇAMENTO 150 CAMPANHA "Prospecção B2B" CONTA MultiChatApp`
3\. Revisar landing page "Retenção Clientes" \(CTR baixo\)

🔗 [Dashboard completa](http://localhost:3737)
```

## Quality Criteria

- [ ] Todos os caracteres especiais MarkdownV2 escapados corretamente
- [ ] Tamanho da mensagem calculado (campo `length`)
- [ ] Mensagem ≤ 4096 chars (ou dividida em 2 se necessário)
- [ ] Spend, conversões, ROAS/CPA, alerta crítico e top 3 sugestões presentes
- [ ] Comandos prontos formatados em `código` (backticks)

## Veto Conditions

Rejeitar e refazer se ANY for verdadeiro:
1. Caracteres especiais sem escape — quebra o parse MarkdownV2 do Telegram (mensagem não enviada ou mal formatada)
2. Mensagem > 4096 chars sem divisão — API Telegram rejeitará
