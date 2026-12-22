# Quality Criteria — Meta Ads Analysis Squad

## Critérios de Qualidade do Relatório

### Completude de Dados
- [ ] Todas as métricas do funil estão presentes: CPM, CTR, CPC, Initiate Checkout, Compras, ROAS
- [ ] Cada métrica possui pelo menos uma coluna de comparação (período anterior, benchmark ou meta)
- [ ] Análise realizada no nível correto de granularidade (conta → campanha → ad set → anúncio)
- [ ] Período de análise claramente definido no cabeçalho do relatório

### Qualidade da Análise
- [ ] Todos os insights incluem implicação de negócio ("Isso significa que...")
- [ ] Cada insight possui nível de confiança explícito (Alta / Média / Baixa)
- [ ] Anomalias > 25% de variação período a período estão explicitamente sinalizadas
- [ ] Nenhuma correlação foi apresentada como causalidade
- [ ] Máximo de 6 insights por relatório (foco e prioridade)

### Qualidade das Recomendações
- [ ] Cada recomendação contém: ação, impacto esperado, confiança, esforço e prioridade
- [ ] Recomendações ordenadas por prioridade (Alta primeiro)
- [ ] Máximo de 5 recomendações (sem lista interminável)
- [ ] Cada recomendação cita a métrica/insight que a fundamenta
- [ ] Nenhuma recomendação sem suporte de dados

### Análise de Criativos (se aplicável)
- [ ] Cada criativo avaliado recebeu score de hook (A/B/C/D) com métrica de suporte
- [ ] Cada criativo avaliado recebeu score de body/conversão com CTR e ROAS
- [ ] Variações sugeridas identificam claramente qual hook + qual body
- [ ] Top 3 criativos vencedores e bottom 3 listados com justificativa

### Formatação e Apresentação
- [ ] Resumo executivo contém exatamente 3 bullets e pode ser lido de forma independente
- [ ] Todas as tabelas Markdown renderizam corretamente com contagem consistente de colunas
- [ ] Todas as porcentagens usam precisão decimal consistente (1 casa decimal)
- [ ] Nenhum qualificador vago: "significativo", "bom desempenho", "muito alto" → sempre com número
- [ ] Seção de metodologia presente com: período, fonte de dados e exclusões

### Anti-Anomalia
- [ ] Nenhum ROAS acima de 20x sem nota explicativa (possível erro de atribuição)
- [ ] Nenhuma campanha com 0 impressões incluída na análise sem nota
- [ ] Discrepâncias entre pixel e CAPI > 10% sinalizadas explicitamente
