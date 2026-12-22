# Quality Criteria — Landing Page Studio

## Critérios de Avaliação por Dimensão

### 1. UX & Estratégia (peso 20%)
- [ ] Objetivo de conversão único e claro definido
- [ ] Público-alvo documentado com dores e objeções
- [ ] Framework de copy adequado ao nível de consciência do público
- [ ] Jornada do usuário mapeada (frio → consideração → ação)
- [ ] Proposta de valor diferenciada dos concorrentes

**Score mínimo para aprovação:** 7/10
**Trigger de rejeição automática:** objetivo de conversão indefinido ou múltiplos CTAs conflitantes

---

### 2. Copy de Conversão (peso 25%)
- [ ] Headline compreensível em menos de 3 segundos
- [ ] Subheadline expande com contexto específico (não repetição da headline)
- [ ] Sem jargão corporativo ("solução inovadora", "plataforma robusta", "ecossistema")
- [ ] CTAs com verbo de ação + benefício (não apenas "Enviar" ou "Clique aqui")
- [ ] Prova social com dados reais ou citações atribuídas (nome + cargo + empresa)
- [ ] FAQ responde às 3 principais objeções identificadas no brief
- [ ] Leitura fluida em voz alta sem tropeços

**Score mínimo para aprovação:** 7/10
**Trigger de rejeição automática:** jargão corporativo em headline/subheadline OU CTA sem verbo de ação

---

### 3. UI Design (peso 25%)
- [ ] Design system completo e consistente (cores, tipografia, espaçamento, grid)
- [ ] Contraste WCAG AA mínimo 4.5:1 para todo texto
- [ ] Hierarquia visual clara: hero → supporting → detalhes
- [ ] Mobile-first: layout testado em 375px de largura
- [ ] Sem texto menor que 14px em mobile
- [ ] CTA com contraste máximo (botão principal sempre visível)
- [ ] Espaçamento consistente entre seções (múltiplos da unidade base)

**Score mínimo para aprovação:** 7/10
**Trigger de rejeição automática:** contraste abaixo de WCAG AA OU layout quebrado em 375px

---

### 4. Desenvolvimento Técnico (peso 20%)
- [ ] LCP (Largest Contentful Paint) < 2.5 segundos
- [ ] 100% funcional em mobile (375px), tablet (768px) e desktop (1280px)
- [ ] Formulário funcional: campos validados, submit funcional, feedback de confirmação
- [ ] Sem erros de console JavaScript
- [ ] Imagens otimizadas (WebP, lazy loading)
- [ ] Deploy no Firebase Hosting com URL de acesso funcional

**Score mínimo para aprovação:** 7/10
**Trigger de rejeição automática:** formulário não funcional OU LCP > 4 segundos

---

### 5. Alinhamento com Brief do Cliente (peso 10%)
- [ ] Tom de voz alinhado com a marca do cliente
- [ ] Cores e identidade visual respeitadas
- [ ] Todos os elementos do brief endereçados
- [ ] Diferenciais do cliente comunicados claramente

**Score mínimo para aprovação:** 7/10
**Trigger de rejeição automática:** identidade visual ignorada ou produto/serviço descrito incorretamente

---

## Rubrica de Decisão

| Condição | Veredicto |
|---|---|
| Média geral ≥ 7/10, nenhum critério abaixo de 4/10 | APROVADO |
| Média ≥ 7/10, critério não-crítico entre 4-6/10 | APROVADO COM REVISÕES MENORES |
| Média < 7/10 | REJEITADO |
| Qualquer trigger de rejeição automática ativo | REJEITADO (independente da média) |
| 3+ ciclos de revisão com os mesmos problemas | ESCALAR para o Wil |
