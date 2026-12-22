# Anti-Patterns — Landing Page Studio

## Copy & Estratégia

### Nunca Faça
1. **Headline genérica com jargão**: "Solução inovadora para transformar seu negócio" — não diz nada, não converte, não diferencia. Headline deve nomear o benefício específico em linguagem do cliente.
2. **Múltiplos CTAs conflitantes no fold**: "Assine agora", "Saiba mais", "Fale com vendas" — paralisia de escolha. Cada LP tem UM objetivo e UM CTA principal.
3. **Features sem benefícios**: "Dashboard em tempo real com 47 métricas" → dizer o que é sem dizer o que resolve. Transformar: "Veja em 5 segundos se sua campanha está perdendo dinheiro".
4. **Depoimentos sem atribuição**: "Ótimo produto! — João" — sem credibilidade. Depoimento deve ter nome completo, cargo, empresa e idealmente foto ou logo da empresa.
5. **FAQ que evita as objeções reais**: incluir perguntas fáceis como "Qual o horário de atendimento?" e omitir "É muito caro para mim" ou "Não sei se funciona para o meu segmento".

### Sempre Faça
1. **Validar copy com o vocabulário do cliente**: usar as palavras exatas dos clientes (coletadas em entrevistas ou depoimentos) — nunca o vocabulário interno da empresa.
2. **Testar headline em 3 segundos**: mostrar para alguém não familiarizado e perguntar "O que esse produto faz?" — se não souber responder, reescrever.
3. **CTA como verbo de ação + benefício**: "Criar minha conta gratuita" é sempre melhor que "Registrar" ou "Enviar".

---

## UI Design

### Nunca Faça
1. **Design system improvisado**: criar cores, fontes ou espaçamentos ad-hoc a cada seção. O design system é definido ANTES de criar qualquer elemento visual e seguido rigorosamente.
2. **Texto sem verificação de contraste**: usar cinza claro sobre branco ou texto escuro sobre imagem complexa sem overlay. Mínimo WCAG AA (4.5:1) é inegociável.
3. **Layout quebrado em mobile**: projetar apenas para desktop e "adaptar depois". Mobile-first desde o wireframe — 375px é o ponto de partida.
4. **Hierarquia visual por cor apenas**: usar apenas cor para indicar importância (ex: "o vermelho é mais importante"). Hierarquia deve ser reforçada por tamanho, peso e espaçamento.

### Sempre Faça
1. **Definir design system completo antes de abrir o Stitch**: cores (hex), tipografia (família + escala), espaçamento (unidade base), grid — documentar antes de gerar.
2. **Verificar o primeiro output do Stitch antes de aprovar**: iterar com modo Redesign antes de exportar — catching problems cedo evita retrabalho no Firebase.

---

## Desenvolvimento (Firebase Studio)

### Nunca Faça
1. **Deploy sem testar formulário**: o formulário é o objetivo principal da LP — testar submit, validações, mensagem de confirmação e entrega de dados antes do deploy.
2. **Imagens sem otimização**: subir PNG de 5MB. Usar WebP, lazy loading e dimensões corretas — LCP acima de 2.5s mata conversão.
3. **Deploy sem testar em mobile real**: simulador não é suficiente — testar em dispositivo físico ou BrowserStack antes de entregar.

### Sempre Faça
1. **Testar Core Web Vitals antes de entregar**: LCP, CLS e INP — usar PageSpeed Insights ou Lighthouse. Score mínimo 80 em mobile.
2. **Documentar URL e credenciais do projeto**: sempre entregar ao Wil o URL do Firebase Hosting + acesso ao Firebase Console do projeto do cliente.
