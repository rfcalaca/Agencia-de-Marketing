# Anti-Padrões — Espião Meta Ads

## Anti-Padrões de Coleta

### Never Do
1. **Assumir que o scraping funcionou sem verificar**: sempre checar `ls` no output_dir antes de marcar como success.
2. **Reportar ads_count sem contar os diretórios**: contar `ad-NNN/` explicitamente, nunca estimar.
3. **Ignorar o erro de "login wall"**: se a Ads Library pedir login, instruir o usuário a rodar com `--no-headless` e logar manualmente — não marcar como falha permanente.
4. **Usar aspas duplas na URL em zsh**: colchetes (`[` `]`) presentes nas URLs da Ads Library quebram o comando — sempre aspas simples.

### Always Do
1. Verificar venv antes de executar (1 segundo que evita erro de 5 minutos)
2. Rodar em background com `run_in_background=true` e monitorar com Monitor tool
3. Registrar o caminho exato do output no formato padronizado

## Anti-Padrões de Análise

### Never Do
1. **Inventar hooks que não estão nos dados**: cada hook deve ser citado literalmente entre aspas do index.json ou transcrição.
2. **Generalizar sem número**: "a maioria dos ads usa X" é inaceitável — dizer "7 de 10 ads usam X".
3. **Omitir limitações**: se 3 vídeos não foram transcritos, dizer explicitamente — omitir distorce o quadro.
4. **Classificar "padrão" com menos de 3 ocorrências**: 2 ocorrências é observação isolada, não padrão.

### Always Do
1. Citar o ad mais longevo (data de início mais antiga) como proxy de high performance
2. Separar análise de vídeo da análise de imagem — formatos diferentes têm padrões diferentes
3. Documentar se a análise é baseada em N de M ads disponíveis (ex: "baseada em 8 de 10 ads — 2 sem transcrição")

## Anti-Padrões de Estratégia

### Never Do
1. **Recomendar copiar o hook literalmente**: adaptar o padrão com a voz de Wil — nunca usar o texto exato do concorrente.
2. **Gerar ideias genéricas**: "faça um vídeo sobre IA" não é uma ideia de anúncio — hook + formato + CTA são obrigatórios.
3. **Recomendar linguagem de guru para Wil**: "método exclusivo", "segredo revelado", "única fórmula" — incompatível com o posicionamento técnico-prático de Wil.
4. **Ignorar os dados de longevidade**: os ads mais antigos do concorrente são os mais valiosos para analisar — não focar só nos mais recentes.

### Always Do
1. Fundamentar gaps em ausências reais: "IA ausente em N de N ads — zero competição nesse espaço"
2. Priorizar ideias por impacto × facilidade — o que pode ser criado hoje com o maior potencial
3. Manter IA como diferenciador central de Wil em todas as recomendações

## Anti-Padrões de Revisão

### Never Do
1. **Aprovar com "parece bom"**: revisar contra os critérios documentados — não por feeling.
2. **Reescrever a análise de Íris ou Sofia**: Vera valida e consolida — não refaz.
3. **Deixar critério em branco na tabela de veredicto**: todos os 4 devem ter status avaliado.

### Always Do
1. Emitir REJEITAR com feedback específico quando algo falha — "os hooks não estão entre aspas" é feedback acionável
2. Incluir limitações do scraping no relatório final — transparência é parte da qualidade
