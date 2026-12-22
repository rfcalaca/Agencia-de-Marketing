---
type: checkpoint
outputFile: squads/meta-ads-analyst/pipeline/data/campaign-config.md
---

# Step 01: Configuração da Análise

**Squad:** Gestor de Tráfego IA — Meta Ads
**Objetivo:** Coletar dados de campanhas Meta Ads, analisar métricas de funil e criativos, e gerar relatório com recomendações priorizadas.

---

## Configuração necessária antes de iniciar

Precisamos de alguns dados para conectar na Meta Ads API e definir o escopo da análise.

### 1. Ad Account ID
Qual o ID da conta de anúncios? (formato: act_XXXXXXXXXX ou só os números)

### 2. Access Token
Cole seu Meta Ads API Access Token (User Token ou System User Token com permissão `ads_read`):

*Dica: gere em business.facebook.com → Configurações → Usuários do Sistema*

### 3. Período de análise
Selecione o período:
1. Últimos 7 dias
2. Últimos 14 dias
3. Últimos 30 dias
4. Período personalizado (especifique: YYYY-MM-DD a YYYY-MM-DD)

### 4. Escopo da análise
O que analisar:
1. Todas as campanhas ativas da conta
2. Campanhas específicas (informe os IDs ou nomes)
3. Apenas campanhas de venda/conversão

### 5. Meta de ROAS (opcional)
Qual o ROAS alvo desta conta? (ex: 3.0, 4.5)
*Padrão deste projeto: 2,0x. Se não informado, usar 2,0x.*

### 6. Escopo da análise de dados
O que deseja analisar:
1. Apenas campanhas (métricas de funil, por campanha e ad set) — mais rápido
2. Apenas criativos (scoring de hook, body e variações sugeridas)
3. Ambos — análise completa (campanhas + criativos)

*Padrão: opção 1 (apenas campanhas), a menos que o usuário especifique.*

**Regra:** Se a opção escolhida for 1 (apenas campanhas), pular os steps 04 (Carlos Criativo) e omitir a seção de criativos do relatório final. Se for opção 2, pular os steps 03 (Dante Dados) e omitir métricas de campanhas. Se for opção 3, executar pipeline completo.
