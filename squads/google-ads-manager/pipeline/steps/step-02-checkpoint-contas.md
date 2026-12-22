---
type: checkpoint
---

# Step 02: Checkpoint — Revisar Contas e Confirmar Análise

Dados coletados pelo André Auditor. Antes de prosseguir para a análise, confirme as contas encontradas e o período de análise.

## Resumo da Coleta

Ler `squads/google-ads-manager/output/raw-data-YYYY-MM-DD.json` e apresentar:

```
Contas encontradas:
✅ [Nome da Conta 1] — X campanhas | R$ X.XXX gastos nos últimos 7 dias
✅ [Nome da Conta 2] — X campanhas | R$ X.XXX gastos nos últimos 7 dias
❌ [Conta com erro] — Erro: [mensagem] (necessário renovar credenciais)

Período de análise: [start] a [end] vs [prev_start] a [prev_end]
```

## Perguntas

**1. As contas acima estão corretas?**
1. Sim, prosseguir com a análise
2. Não — tenho contas adicionais a configurar (pausar para configurar)

**2. Período de análise:**
1. Últimos 7 dias (padrão)
2. Últimos 30 dias
3. Período personalizado (informar datas)
