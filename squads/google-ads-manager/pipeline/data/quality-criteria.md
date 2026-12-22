# Quality Criteria — Google Ads Manager Squad

## Critérios do André Auditor (Coleta de Dados)

- [ ] Todos os campos obrigatórios extraídos: campaign_id, name, status, budget, impressions, clicks, cost, conversions, CTR, CPA, ROAS
- [ ] Dados cobrem o período correto (padrão: últimos 7 dias + comparativo com 7 dias anteriores)
- [ ] Todas as contas configuradas em accounts-config.md foram consultadas
- [ ] Keywords extraídas com Quality Score para todas as campanhas ENABLED
- [ ] Search Terms Report extraído para identificar termos indesejados
- [ ] Dados em formato JSON estruturado, sem campos nulos não-intencionais
- [ ] Erros de API documentados (conta inacessível, token expirado, etc.)

## Critérios do Bruno BI (Análise)

- [ ] Toda métrica tem ao menos uma comparação (período anterior ou benchmark 2026)
- [ ] Cada insight termina com "Isso significa..." — implicação de negócio explícita
- [ ] Anomalias (> 25% variação) identificadas e classificadas como CRÍTICO
- [ ] Sugestões priorizadas por impacto (P1/P2/P3/P4)
- [ ] Executive Summary contém exatamente 3 bullets: spend, resultado, ação principal
- [ ] Tabela de campanhas inclui coluna de status colorido (🟢🟡🔴)
- [ ] Nenhum qualificador vago ("bom", "ruim", "significativo") — apenas métricas precisas
- [ ] Comandos prontos para executar via Carlos Comandos listados ao final
- [ ] Confidence level (Alto/Médio/Baixo) atribuído a cada sugestão

## Critérios do Tiago Telegram (Envio)

- [ ] Mensagem enviada com sucesso (sem erro da API Telegram)
- [ ] Formato Markdown correto (escaped para MarkdownV2)
- [ ] Mensagem inclui: spend, conversões, ROAS, CPA, alerta crítico, top 3 sugestões
- [ ] Link para dashboard incluído
- [ ] chat_id correto (684679090) usado
- [ ] Mensagem não ultrapassa 4096 caracteres (limite Telegram)
- [ ] Confirmação de envio registrada no output

## Critérios do Carlos Comandos (Execução)

- [ ] Comando interpretado corretamente (nome da campanha resolvido para ID)
- [ ] Ação executada via API Google Ads (não simulada)
- [ ] Confirmação retornada com: conta, alvo, ação, timestamp, impacto estimado
- [ ] Erros da API tratados com mensagem clara
- [ ] Ações irreversíveis (remoção) solicitam confirmação explícita antes de executar
- [ ] Log da ação salvo em output/

## Critérios do Relatório Final

- [ ] Relatório Markdown salvo em `squads/google-ads-manager/output/`
- [ ] Relatório JSON salvo em `squads/google-ads-manager/output/` para a dashboard
- [ ] Arquivo nomeado com timestamp: `report-YYYY-MM-DD.md` e `report-YYYY-MM-DD.json`
- [ ] Executive Summary autossuficiente (legível sem o relatório completo)
- [ ] Metodologia documentada (período, contas, exclusões)

## Veto Conditions Gerais

Rejeitar e refazer se:
1. Dados coletados têm campos obrigatórios ausentes (custo, conversões, CTR)
2. Relatório não inclui comparativo com período anterior
3. Mensagem Telegram falhou no envio (retornou erro)
4. Carlos Comandos executou ação em conta errada
5. Sugestões sem dados de suporte (recomendação sem métrica que a justifica)
