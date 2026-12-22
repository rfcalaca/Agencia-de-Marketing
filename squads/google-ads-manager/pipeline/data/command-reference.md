# Command Reference — Google Ads Manager

Comandos disponíveis para execução via Claude Code ou Telegram.
Sintaxe: `COMANDO [conta] [alvo] [parâmetro]`

## Comandos de Status de Campanha

### Ativar campanha
```
ATIVAR CAMPANHA [nome-ou-id]
ATIVAR CAMPANHA [nome-ou-id] CONTA [nome-conta]
```
Exemplos:
- `ATIVAR CAMPANHA "Black Friday 2026"`
- `ATIVAR CAMPANHA 1234567890 CONTA MultiChatApp`

### Pausar campanha
```
PAUSAR CAMPANHA [nome-ou-id]
PAUSAR CAMPANHA [nome-ou-id] CONTA [nome-conta]
```

### Ativar grupo de anúncios
```
ATIVAR GRUPO [nome-ou-id] CAMPANHA [nome-campanha]
```

### Pausar grupo de anúncios
```
PAUSAR GRUPO [nome-ou-id] CAMPANHA [nome-campanha]
```

## Comandos de Orçamento

### Alterar orçamento diário
```
ORÇAMENTO [valor-em-reais] CAMPANHA [nome-ou-id]
ORÇAMENTO [valor-em-reais] CAMPANHA [nome-ou-id] CONTA [nome-conta]
```
Exemplos:
- `ORÇAMENTO 150 CAMPANHA "Prospeccao SaaS"`
- `ORÇAMENTO 500 CAMPANHA 1234567890 CONTA NovaSpark`

## Comandos de Palavras-chave

### Adicionar palavra-chave
```
ADICIONAR KW "[termo]" [MATCH:exact|phrase|broad] GRUPO [nome-grupo] CAMPANHA [nome-campanha]
```
Exemplos:
- `ADICIONAR KW "software crm" MATCH:exact GRUPO "CRM" CAMPANHA "SaaS B2B"`
- `ADICIONAR KW "automação whatsapp" MATCH:phrase GRUPO "WhatsApp" CAMPANHA "MultiChat"`

### Remover/pausar palavra-chave
```
PAUSAR KW "[termo]" GRUPO [nome-grupo] CAMPANHA [nome-campanha]
REMOVER KW "[termo]" GRUPO [nome-grupo] CAMPANHA [nome-campanha]
```

### Adicionar palavra-chave negativa
```
NEGATIVA "[termo]" CAMPANHA [nome-campanha]
NEGATIVA "[termo]" GRUPO [nome-grupo] CAMPANHA [nome-campanha]
NEGATIVA "[termo]" CONTA [nome-conta]
```
Exemplos:
- `NEGATIVA "grátis" CAMPANHA "SaaS B2B"`
- `NEGATIVA "tutorial" CONTA MultiChatApp`

## Comandos de Relatório

### Gerar relatório completo
```
RELATORIO [nome-conta]
RELATORIO TODAS
RELATORIO [nome-conta] PERIODO [7d|30d|ontem|semana|mes]
```

### Ver status de conta
```
STATUS [nome-conta]
STATUS TODAS
```

## Comandos de Lance

### Alterar CPC máximo de keyword
```
LANCE "[termo]" [valor] GRUPO [nome-grupo] CAMPANHA [nome-campanha]
```

### Alterar Target CPA
```
TARGET CPA [valor] CAMPANHA [nome-campanha]
```

### Alterar Target ROAS
```
TARGET ROAS [valor-percentual] CAMPANHA [nome-campanha]
```
Exemplo: `TARGET ROAS 400 CAMPANHA "Ecommerce"` (= 400% ROAS target)

## Resposta de Confirmação Padrão

Após cada comando executado, Carlos Comandos responde:
```
✅ EXECUTADO: [descrição do que foi feito]
📊 Conta: [nome]
🎯 Alvo: [campanha/grupo/keyword]
⚡ Ação: [ação realizada com valores]
🕐 Horário: [timestamp]
⚠️  Impacto estimado: [estimativa do impacto]
```

## Tratamento de Erros

### Campanha não encontrada
```
❌ ERRO: Campanha "[nome]" não encontrada na conta [X].
Contas disponíveis: [lista]
Campanhas disponíveis: [lista com IDs]
```

### Parâmetros inválidos
```
❌ ERRO: Parâmetro inválido. Sintaxe esperada:
[sintaxe correta]
Exemplo: [exemplo válido]
```

### Confirmação obrigatória para ações irreversíveis
Para remoção de campanhas, grupos ou keywords, exige confirmação:
```
⚠️ CONFIRMAÇÃO NECESSÁRIA
Ação: remover [alvo]
Esta ação é irreversível. Responda CONFIRMAR para prosseguir.
```

## Mapeamento de Contas Configuradas

As contas são gerenciadas em `pipeline/data/accounts-config.md`.
Cada conta tem: nome amigável, Customer ID do Google Ads, e credenciais OAuth configuradas.
