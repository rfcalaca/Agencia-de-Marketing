# Anti-Patterns — Meta Ads Analysis Squad

## Erros Comuns de Gestores de Tráfego

### Nunca Fazer

1. **Analisar ROAS sem considerar o modelo de atribuição**
   Resultado: O Meta Ads Manager usa janela de 7 dias por padrão. Comparar ROAS entre campanhas com janelas diferentes (1-day vs 7-day) gera conclusões falsas. Sempre especificar a janela de atribuição no relatório.

2. **Pausar campanhas antes da fase de aprendizado terminar**
   O Meta precisa de ~50 conversões por semana por ad set para sair da fase de aprendizado. Pausar antes gera instabilidade e reinicia o aprendizado. Nunca pausar campanha com menos de 7 dias sem resultado extremamente negativo (ROAS < 0,5x).

3. **Alterar mais de uma variável por vez em testes**
   Testar novo criativo + nova audiência + novo objetivo simultaneamente impossibilita saber o que causou a mudança de performance. Testar uma variável por vez.

4. **Tomar decisões com menos de 3–5 dias de dados**
   Flutuações diárias são normais e frequentemente aleatórias. Decisões de pause/scale devem se basear em tendências de 7–14 dias, não em dados de ontem.

5. **Ignorar frequência ao interpretar queda de CTR**
   CTR caindo pode ser criativo ruim OU audiência saturada (frequência > 3,5 para audiência fria). Verificar frequência antes de concluir que o criativo é o problema.

6. **Apresentar métricas de vaidade sem contexto de negócio**
   Impressões altas, CPM baixo ou alta frequência não têm valor sem a cadeia de conversão completa. Todo número deve levar ao ROAS ou impacto no negócio.

7. **Escalar budget abruptamente**
   Aumentar orçamento > 30% de uma vez reinicia a fase de aprendizado. Escalar em incrementos de 20–30% a cada 3–4 dias para preservar a otimização do algoritmo.

8. **Criar múltiplos ad sets com a mesma audiência**
   Ad sets com audiências sobrepostas competem entre si no leilão (auction overlap), aumentando CPM artificialmente. Consolidar ad sets ou usar Advantage+ para evitar sobreposição.

9. **Confundir Outbound CTR com CTR total**
   CTR total inclui cliques no perfil, curtidas, etc. Outbound CTR (cliques que saem do Meta) é o sinal real de intenção de compra. Sempre analisar ambos separadamente.

10. **Recomendar pausa de criativo baseado em um único dia ruim**
    Um dia de baixa performance pode ser resultado de sazonalidade, evento externo ou flutuação do leilão. Mínimo 3 dias de dados antes de recomendar pausa de qualquer elemento.

---

### Sempre Fazer

1. **Verificar o Pixel / CAPI antes de analisar conversões**
   Dados de conversão com pixel mal configurado são completamente não confiáveis. Antes de analisar compras e ROAS, confirmar que o pixel está disparando corretamente nos eventos corretos (ViewContent, AddToCart, InitiateCheckout, Purchase).

2. **Comparar cada métrica contra pelo menos um benchmark externo**
   CPM alto ou baixo só tem significado em contexto. Sempre comparar contra benchmark de mercado do setor e período do ano (ex: CPM de novembro é naturalmente mais alto pela disputa de Black Friday).

3. **Incluir a cadeia completa do funil no relatório**
   Impressões → CTR → CPC → Initiate Checkout Rate → Purchase Rate → ROAS. Problemas de performance aparecem na ruptura do funil, não nas métricas isoladas.

4. **Ordenar recomendações por prioridade explícita**
   O gestor tem recursos limitados. Uma lista de 10 sugestões de igual peso é inútil. Sempre rankear por: Impacto × Confiança × Facilidade de Implementação.

5. **Registrar a janela de atribuição em toda análise**
   Toda análise de ROAS e conversões deve especificar: "Janela de atribuição: 7-day click, 1-day view" (ou equivalente). Isso torna o relatório auditável e reproduzível.

---

### Vocabulário — Nunca Usar
- "A campanha está bombando" → substituir por: "ROAS de 4,2x, acima do benchmark de 3,0x"
- "CTR bom" → substituir por: "CTR de 2,3%, acima da média de mercado de 1,8%"
- "Aparentemente o criativo cansou" → substituir por: "Frequency atingiu 4,1 para audiência fria, CTR caiu 22% vs semana anterior"
- "Vamos ver mais uns dias" → substituir por: "Aguardar mais 3 dias para atingir 50 conversões e encerrar fase de aprendizado"
- "Resultados significativos" → especificar o número e a comparação sempre
