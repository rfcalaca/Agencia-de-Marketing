# Anti-Patterns — Meta Criativos em Massa

## Erros de Copy e Hook

### Nunca Fazer

1. **Hook genérico sem especificidade**: "Emagreça rápido e fácil" — poderia ser de qualquer produto. Sempre incluir número, prazo ou mecanismo específico. Errado: "Emagreça rápido". Certo: "Elimine até 4kg em 10 dias com o Protocolo de Ativação Metabólica".

2. **Dois hooks com o mesmo ângulo psicológico**: Se você tem Dor A e Dor B, não está testando ângulos, está testando variações do mesmo ângulo. Os 10 criativos devem cobrir ângulos distintos para mapear diferentes segmentos de audiência.

3. **Headline com mais de 8 palavras no mobile**: No feed mobile, headline com 10+ palavras é cortado ou fica ilegível em thumbnail. Teste: se não lê em 1 segundo de distância, está longo.

4. **Copy sem CTA claro**: "Que incrível né?" não é CTA. "Clique no link, acesse por R$10" é CTA. Cada peça de copy precisa terminar com uma instrução de ação específica.

5. **Usar "revolucionário", "incrível", "surpreendente"**: Superlativos vagos destroem credibilidade em mercados sofisticados (Stage 4+). Substituir por prova específica: número de clientes, prazo, resultado medido.

---

## Erros de Brief Visual

### Nunca Fazer

1. **Prompt sem texto exato da headline**: "adicionar um headline forte" não gera resultado consistente no NanoBanana. O prompt deve conter o texto exato entre aspas: `headline text: "Elimine até 4kg em 10 Dias"`.

2. **Definir cores por nome genérico**: "fundo escuro" produz resultados imprevisíveis. Usar hex: `background: #0a0a0a`. Isso garante contraste correto e consistência entre variações.

3. **Prompt sem especificação de proporção**: NanoBanana gera 1:1 por padrão. Para Meta Feed mobile, especificar sempre: `4:5 portrait aspect ratio` ou `1:1 square`.

4. **Layout antes/depois sem contraste visual claro**: Se antes e depois usam as mesmas cores e luminosidade, o visual não comunica transformação. Antes deve ser muted/escuro, depois deve ser brilhante/saturado.

5. **Mais de 3 elementos principais no criativo**: Produto + headline + preço + depoimento + urgência + logo = poluição visual. Máximo 3 hierarquias visuais por criativo.

---

## Erros de Geração (NanoBanana/Higgsfield)

### Nunca Fazer

1. **Não verificar barra de prompt antes de digitar**: Texto residual do prompt anterior causa mistura de instrução. Sempre executar JS clear e confirmar com screenshot antes de digitar.

2. **Aceitar imagem com texto ilegível**: NanoBanana às vezes renderiza texto com erros tipográficos ou blur. Verificar screenshot após geração. Se texto ilegível: refinar prompt e retentar.

3. **Salvar arquivo < 50KB**: Indica geração truncada ou erro. Arquivo gerado corretamente tem 200KB+.

4. **Gerar todos os criativos antes de verificar o primeiro**: Verificar screenshot do criativo 01 antes de continuar. Um erro de prompt se repete em todos os outros.

5. **Usar modo API e Higgsfield no mesmo lote**: Escolher um modo por execução. Misturar fontes gera inconsistência visual entre criativos do mesmo batch.

---

## Erros de Copy para Ads Manager

### Nunca Fazer

1. **Primary text acima de 125 caracteres visíveis**: O Meta trunca com "ver mais" depois de 125 chars. O hook deve estar completo nos primeiros 125 caracteres.

2. **Headline desalinhada com o criativo**: Se o criativo usa ângulo de Prova Social e o headline diz "Emagreça Rápido", há dissonância cognitiva negativa. Headline deve reforçar o ângulo do criativo.

3. **Usar emoji excessivamente**: Mais de 2-3 emojis no primary text parece spam. Usar estrategicamente como separador visual ou marcador de lista.

4. **CTA button errado para o funnel stage**: Produto de R$10 com CTA "Saiba Mais" converte menos que "Comprar Agora" ou "Ver Oferta". Alinhar intensidade do CTA ao preço e urgência da oferta.

---

## Erros de Revisão

### Nunca Fazer

1. **Aprovar sem verificar alinhamento ângulo/visual/copy**: Os três elementos devem contar a mesma história emocional. Um criativo de medo com copy de desejo cria ruído mental.

2. **Rejeitar criativo inteiro por erro de copy**: Copy pode ser ajustada sem regerar a imagem. Separar revisão de imagem de revisão de copy.

3. **Aprovar criativo com texto cortado**: Bordas da imagem cortando headline ou CTA é erro técnico, não estético. Rejeitar e regerar.
