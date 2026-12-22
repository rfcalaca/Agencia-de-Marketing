---
task: "Parse Command"
order: 1
input: |
  - raw_command: texto do comando do usuário (ex: "PAUSAR CAMPANHA 'WhatsApp Pro' CONTA MultiChatApp")
  - command_reference: pipeline/data/command-reference.md
output: |
  - parsed_command: tipo de ação, conta, alvo, parâmetros extraídos e validados
---

# Parse Command

Interpreta o comando em linguagem natural ou sintaxe estruturada e extrai todos os parâmetros necessários para execução.

## Process

1. Ler o texto do comando e identificar o tipo de ação (ATIVAR/PAUSAR/ORÇAMENTO/ADICIONAR KW/NEGATIVA/REMOVER/RELATORIO/STATUS/LANCE/TARGET)
2. Extrair: nome/id da campanha, nome da conta (se especificado), parâmetros adicionais (valor, keyword, match type)
3. Validar parâmetros: orçamento > 0, keyword não vazia, match type válido (exact/phrase/broad), conta existe em accounts-config.md
4. Se conta não especificada e há múltiplas contas: definir como "ambíguo" — pedir especificação
5. Retornar estrutura parsed_command ou lista de erros de validação

## Output Format

```yaml
parsed:
  action: "PAUSE_CAMPAIGN" | "ENABLE_CAMPAIGN" | "UPDATE_BUDGET" | "ADD_KEYWORD" | "ADD_NEGATIVE" | "PAUSE_KEYWORD" | "REMOVE_KEYWORD" | "UPDATE_CPC" | "UPDATE_TARGET_CPA" | "UPDATE_TARGET_ROAS" | "GET_REPORT" | "GET_STATUS"
  account_name: "MultiChatApp" | null
  campaign_name: "WhatsApp Pro" | null
  campaign_id: null  # Será resolvido na task execute-action
  ad_group_name: null
  keyword_text: null
  keyword_match_type: "EXACT" | "PHRASE" | "BROAD" | null
  budget_brl: null  # Para UPDATE_BUDGET
  cpc_brl: null     # Para UPDATE_CPC
  target_cpa_brl: null
  target_roas_pct: null
  requires_confirmation: false  # true para REMOVE_* actions
  ambiguous: false
  ambiguity_reason: null

validation:
  valid: true
  errors: []
```

## Output Example

Input: `PAUSAR CAMPANHA "WhatsApp Pro" CONTA MultiChatApp`
```yaml
parsed:
  action: "PAUSE_CAMPAIGN"
  account_name: "MultiChatApp"
  campaign_name: "WhatsApp Pro"
  campaign_id: null
  ad_group_name: null
  keyword_text: null
  keyword_match_type: null
  budget_brl: null
  requires_confirmation: false
  ambiguous: false
  ambiguity_reason: null

validation:
  valid: true
  errors: []
```

Input: `ORÇAMENTO 150 CAMPANHA "Prospecção B2B"`
```yaml
parsed:
  action: "UPDATE_BUDGET"
  account_name: null
  campaign_name: "Prospecção B2B"
  budget_brl: 150.0
  requires_confirmation: false
  ambiguous: true
  ambiguity_reason: "Conta não especificada e há múltiplas contas configuradas. Especifique com CONTA [nome]."

validation:
  valid: false
  errors: ["account_name obrigatório quando há múltiplas contas configuradas"]
```

## Quality Criteria

- [ ] Tipo de ação identificado corretamente para todos os tipos de command-reference.md
- [ ] Parâmetros extraídos sem perda (valor, keyword, match type, conta)
- [ ] Ambiguidade de conta detectada quando múltiplas contas existem
- [ ] `requires_confirmation: true` para todas as ações REMOVER
- [ ] Erros de validação detalhados com mensagem clara

## Veto Conditions

Rejeitar e refazer se ANY for verdadeiro:
1. Ação REMOVER com `requires_confirmation: false` — ações irreversíveis sempre exigem confirmação
2. Parâmetro monetário (orçamento, CPC) extraído como string em vez de número — causa erro de tipo na execução
