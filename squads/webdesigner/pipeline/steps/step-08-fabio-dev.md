---
execution: inline
agent: fabio-firebase
inputFile: squads/webdesigner/output/design-system.md
outputFile: squads/webdesigner/output/landing-page-url.md
---

# Step 08: Fábio Firebase — Desenvolvimento no Firebase Studio

## Context Loading

Load these files before executing:
- `squads/webdesigner/output/design-system.md` — design system, URL do projeto no Stitch e workspace no Firebase Studio
- `squads/webdesigner/output/copy-landing-page.md` — copy completa aprovada para implementação
- `squads/webdesigner/output/brief-completo.md` — objetivo de conversão e CTA principal

## Instructions

### Process

1. **Acesse o workspace no Firebase Studio** (URL documentado pelo Davi no design-system.md):
   - Abrir o Firebase Studio no URL do workspace
   - Verificar que o export do Stitch foi importado corretamente
   - Abrir DevTools e confirmar zero erros de console na estrutura importada

2. **Implemente a copy aprovada** usando o Gemini do Firebase Studio:
   - Substituir textos placeholder pelo copy real da Clara (copy-landing-page.md)
   - Implementar todas as seções: hero, problema, solução, features, depoimentos, pricing (se houver), FAQ, CTA final
   - Usar o design system do Davi para garantir consistência (cores hex, fontes, espaçamentos)

3. **Implemente o formulário de conversão**:
   - Criar formulário com os campos definidos no brief (mínimo: nome + email; máximo: 3 campos no fold inicial)
   - Implementar validações de client-side (campo obrigatório, formato de email)
   - Configurar destino dos dados: Firebase Firestore (preferencial) ou webhook externo (se cliente tiver CRM)
   - Implementar mensagem de confirmação após submit bem-sucedido
   - Testar submit com dados reais — confirmar que dados chegam ao destino

4. **Otimize performance**:
   - Converter todas as imagens para WebP com lazy loading
   - Verificar que nenhuma imagem excede 200KB
   - Usar Gemini para sugerir otimizações de CSS/JS se necessário
   - Garantir que não há JavaScript bloqueante no critical path

5. **Teste responsividade** nos 3 breakpoints obrigatórios:
   - 375px (mobile): layout, CTA acima do fold, textos legíveis, botões tocáveis (mín. 44px de altura)
   - 768px (tablet): layout intermediário funcional
   - 1280px (desktop): layout completo sem elementos quebrados

6. **Rode Lighthouse** no Firebase Studio ou via Chrome DevTools:
   - Score mínimo: 80 em Performance (mobile)
   - Documentar LCP, CLS e INP no output

7. **Faça o deploy no Firebase Hosting**:
   - Deploy via Firebase Studio (botão de deploy ou `firebase deploy` no terminal integrado)
   - Confirmar URL de acesso público funcionando
   - Testar URL final no browser (não localhost)

8. **Entregue os artefatos** no formato de output abaixo.

## Output Format

```markdown
# Landing Page Entregue — [Nome do Cliente]

## URL de Acesso
**URL Firebase Hosting:** [https://...]
**Firebase Console:** [https://console.firebase.google.com/project/...]

## Checklist de Entrega
- [ ] Copy implementada (todas as seções)
- [ ] Formulário funcional (submit → dados chegam ao destino)
- [ ] Mobile 375px ✅
- [ ] Tablet 768px ✅
- [ ] Desktop 1280px ✅
- [ ] Zero erros de console ✅
- [ ] Imagens em WebP com lazy loading ✅
- [ ] Deploy realizado no Firebase Hosting ✅

## Relatório de Performance (Lighthouse Mobile)
| Métrica | Valor | Status |
|---|---|---|
| LCP | [X.Xs] | ✅/⚠️ |
| CLS | [X.XX] | ✅/⚠️ |
| INP | [Xms] | ✅/⚠️ |
| Score Performance | [XX/100] | ✅/⚠️ |

## Formulário
- **Campos:** [lista de campos]
- **Destino dos dados:** [Firebase Firestore / webhook URL]
- **Teste de submit:** ✅ Confirmado — dados chegam ao destino

## Screenshots
[Descrever ou incluir paths para screenshots de confirmação]

## Observações Técnicas
[Qualquer decisão técnica relevante ou limitação identificada]
```

## Output Example

```markdown
# Landing Page Entregue — TechFlow CRM

## URL de Acesso
**URL Firebase Hosting:** https://techflow-lp.web.app
**Firebase Console:** https://console.firebase.google.com/project/techflow-lp

## Checklist de Entrega
- [x] Copy implementada (hero, problema, solução, features, depoimentos, FAQ, CTA final)
- [x] Formulário funcional (nome + email + empresa → Firestore coleção "leads")
- [x] Mobile 375px ✅
- [x] Tablet 768px ✅
- [x] Desktop 1280px ✅
- [x] Zero erros de console ✅
- [x] Imagens em WebP com lazy loading ✅
- [x] Deploy realizado no Firebase Hosting ✅

## Relatório de Performance
| Métrica | Valor | Status |
|---|---|---|
| LCP | 1.8s | ✅ |
| CLS | 0.02 | ✅ |
| INP | 180ms | ✅ |
| Score Performance | 91/100 | ✅ |

## Formulário
- **Campos:** Nome completo, E-mail corporativo, Empresa
- **Destino:** Firebase Firestore — coleção "techflow-leads"
- **Teste:** ✅ Submit testado com 3 entradas diferentes, dados chegaram ao Firestore

## Observações
- Hero usa vídeo de background leve (2MB) com fallback de imagem para conexões lentas
- FAQ implementado com accordion nativo CSS (zero JavaScript) para performance máxima
```

## Veto Conditions

Reject and redo if ANY are true:
1. Formulário de submit não funcional (dados não chegam ao destino configurado)
2. LCP acima de 4 segundos no Lighthouse mobile
3. Layout quebrado em 375px (mobile)
4. URL de deploy não acessível publicamente

## Quality Criteria

- [ ] Copy implementada em todas as seções da LP
- [ ] Formulário com submit funcional e dados chegando ao destino
- [ ] Responsividade confirmada em 375px, 768px e 1280px
- [ ] Zero erros de JavaScript no console
- [ ] Lighthouse mobile score ≥ 80 em Performance
- [ ] LCP < 2.5 segundos
- [ ] Todas as imagens em WebP com lazy loading
- [ ] URL de deploy no Firebase Hosting funcionando publicamente
