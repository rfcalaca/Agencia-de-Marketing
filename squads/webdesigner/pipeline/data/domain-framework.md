# Domain Framework — Landing Page Studio

## Framework Operacional: Criação de Landing Pages

### Fase 1 — Brief & UX Research
1. **Entrevista de cliente** — coletar: objetivo da LP, produto/serviço, público-alvo, concorrentes, diferenciais, prazo, orçamento, URL do produto/site existente
2. **Mapeamento de público** — identificar: dores principais, objeções comuns, vocabulário do cliente, jornada de compra, nível de consciência (frio/morno/quente)
3. **Análise competitiva** — mapear: estrutura das LPs concorrentes, headlines, CTAs, diferenciais usados, gaps a explorar
4. **Definição de objetivo de conversão** — escolher: lead capture, trial, compra direta, agendamento — UN único objetivo por LP
5. **Seleção de framework de copy** — PAS para público consciente do problema, AIDA para público frio, AICPBSAWN para LP longa

### Fase 2 — Copy de Conversão
1. **Headline** — benefício claro, máx. 10 palavras, voz ativa, sem jargão
2. **Subheadline** — expande headline com contexto específico em 1-2 linhas
3. **Seções da LP** — seguir framework escolhido (PAS/AIDA): problema → agitação → solução → features → prova social → preço → FAQ → CTA final
4. **CTAs** — verbo de ação + benefício, contraste visual máximo, repetir a cada scroll de tela
5. **Revisão de copy** — checklist: clareza, especificidade, sem jargão, voz do cliente, leitura fluida em voz alta

### Fase 3 — Design UI/UX (Google Stitch)
1. **Wireframe de baixa fidelidade** — esboçar estrutura de seções, hierarquia visual, posicionamento de CTAs
2. **Design System** — definir: cores (hex), tipografia (família + escala), espaçamento (unidade base), grid, border-radius, sombras
3. **Projeto no Google Stitch** — inserir brief + wireframe como prompt, usar modo Thinking (Gemini 2.5 Pro) para maior qualidade
4. **Iteração de design** — revisar output, usar modo Redesign para ajustes específicos, validar contraste WCAG AA
5. **Export para Firebase Studio** — exportar projeto completo com assets e código

### Fase 4 — Desenvolvimento (Firebase Studio)
1. **Setup do projeto** — criar workspace no Firebase Studio com o export do Stitch
2. **Refinamento de código** — usar Gemini para ajustes de responsividade, animações, performance
3. **Integração de formulários** — conectar formulário ao Firebase/Firestore ou webhook externo
4. **QA técnico** — testar: mobile, desktop, velocidade (Core Web Vitals), formulários, links
5. **Deploy** — publicar no Firebase Hosting e entregar URL final ao cliente

### Fase 5 — Revisão & Aprovação
1. **Revisão de UX** — navegação intuitiva, hierarquia visual, mobile-first
2. **Revisão de copy** — clareza, conversão, ausência de jargão
3. **Revisão de design** — consistência com design system, contraste, alinhamento
4. **Revisão técnica** — velocidade, responsividade, formulários funcionais
5. **Entrega** — URL do Firebase Hosting + assets e código-fonte

## Critérios de Qualidade de LP

| Critério | Threshold mínimo |
|---|---|
| Headline clareza | Entendível em 3 segundos |
| Mobile responsivo | 100% funcional em 375px |
| Velocidade (LCP) | < 2.5 segundos |
| Contraste WCAG | AA mínimo (4.5:1) |
| CTAs visíveis | Mín. 1 por viewport de scroll |
| Prova social | Mín. 3 depoimentos com nome e cargo |
| Formulário | Máx. 3 campos no fold inicial |
