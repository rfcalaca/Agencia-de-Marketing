# Critérios de Qualidade — Espião Meta Ads

## Critérios de Scraping (Bruno Browser)

| Critério | Padrão de Qualidade |
|----------|---------------------|
| Coleta mínima | Pelo menos 5 ads coletados para análise válida (abaixo disso, padrões são ruído) |
| Integridade do output | insights.md e index.json devem existir e não estar vazios |
| Documentação de falhas | Todo ad não transcrito ou não descrito deve ser registrado em "limitações" |
| Caminho do output | Registrado explicitamente para uso pelos próximos agentes |

## Critérios de Análise (Íris Inteligência)

| Critério | Padrão de Qualidade |
|----------|---------------------|
| Autenticidade dos hooks | Citados entre aspas, literalmente do index.json ou transcrições |
| Frequência quantificada | "N de M ads" — nunca "a maioria" ou "alguns" |
| Ângulos classificados | Pelo menos 3 ângulos psicológicos com frequência e exemplo |
| Formato de mídia | Proporção vídeo/imagem documentada com percentuais |
| Limitações documentadas | Número exato de ads incompletos registrado |

## Critérios de Estratégia (Sofia Stratégia)

| Critério | Padrão de Qualidade |
|----------|---------------------|
| Diferenciação por IA | Pelo menos 3 das 5 ideias de anúncio mencionam IA como diferenciador |
| Adaptações específicas | Não "usar o mesmo hook" — adaptar com a voz de Wil |
| Gaps fundamentados | "Ausente em N de N ads analisados" — com número |
| Ideias acionáveis | Hook + formato + ângulo + copy + CTA definidos |
| Compatibilidade com tom | Sem linguagem de guru, sem promessas sem prova |

## Critérios do Relatório Final (Vera Veredito)

| Critério | Padrão de Qualidade |
|----------|---------------------|
| Sumário executivo | ≤5 frases com recomendação central clara |
| 5 anúncios priorizados | Com emoji 🔴🟡🟢 de urgência |
| Tabela de veredicto | Todos os 4 critérios avaliados com status |
| Autossuficiência | Relatório legível sem consultar arquivos anteriores |
| Limitações incluídas | Falhas do scraping documentadas no relatório final |

## Thresholds de Rejeição

- **Análise com < 5 ads**: não é possível identificar padrões — reportar insuficiência e pedir ao usuário aumentar o max-ads ou confirmar que há poucos ads ativos
- **Hooks inventados**: rejeição imediata — comprometem toda a análise
- **Ideias de anúncio sem hook específico**: não são acionáveis — rejeitar até ter hook concreto
- **Veredicto APROVADO com ⚠️ não justificado**: não aceitável — ou corrigir o item ou rebaixar para REJEITAR
