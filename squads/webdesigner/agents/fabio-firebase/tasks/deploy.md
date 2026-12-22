---
task: "Deploy"
order: 3
input: |
  - landing_developed: LP desenvolvida e testada (develop-landing.md output)
output: |
  - landing_page_url: URL pública do Firebase Hosting + credenciais do projeto
---

# Deploy

Publica a LP no Firebase Hosting e entrega o URL público com relatório de performance e credenciais de acesso para o Wil e o cliente.

## Process

1. **Deploy no Firebase Hosting**:
   - Usar o botão de deploy do Firebase Studio OU terminal integrado com `firebase deploy`
   - Aguardar confirmação de deploy bem-sucedido
   - Verificar que o URL gerado (formato: https://projeto.web.app) está acessível publicamente

2. **Teste o URL de produção** (não localhost):
   - Abrir o URL do Firebase Hosting no browser
   - Verificar layout em mobile e desktop
   - Testar o formulário de submit na URL de produção (não apenas localhost)
   - Confirmar que dados chegam ao destino (Firestore ou webhook)

3. **Rode Lighthouse final no URL de produção**:
   - URL de produção pode ter performance ligeiramente diferente de localhost
   - Documentar scores finais de produção

4. **Tirar screenshots de confirmação**:
   - Screenshot mobile (375px) da LP em produção
   - Screenshot desktop (1280px) da LP em produção
   - Incluir no output para a Renata revisar visualmente

5. **Compile o relatório de entrega** com URLs e credenciais

## Output Format

```markdown
# Landing Page Entregue — [Nome do Cliente]

## URLs de Acesso
- **LP (produção):** https://[projeto].web.app
- **Firebase Console:** https://console.firebase.google.com/project/[projeto]
- **Firestore (leads):** https://console.firebase.google.com/project/[projeto]/firestore

## Checklist de Entrega
- [ ] Copy completa implementada ✅
- [ ] Formulário funcional — submit testado em produção ✅
- [ ] Mobile 375px ✅
- [ ] Tablet 768px ✅
- [ ] Desktop 1280px ✅
- [ ] Zero erros de console ✅
- [ ] Imagens WebP + lazy loading ✅
- [ ] Deploy no Firebase Hosting ✅

## Lighthouse (Produção)
| Métrica | Valor | Status |
|---|---|---|
| Performance | XX/100 | ✅/⚠️ |
| LCP | X.Xs | ✅/⚠️ |
| CLS | X.XX | ✅/⚠️ |
| Accessibility | XX/100 | ✅/⚠️ |

## Formulário
- Campos: [lista]
- Destino: [Firestore ou webhook]
- Teste produção: ✅

## Observações
[Qualquer detalhe técnico relevante para o Wil ou para o cliente]
```

## Output Example

```markdown
# Landing Page Entregue — TechFlow CRM

## URLs de Acesso
- **LP (produção):** https://techflow-lp.web.app
- **Firebase Console:** https://console.firebase.google.com/project/techflow-lp
- **Firestore (leads):** https://console.firebase.google.com/project/techflow-lp/firestore

## Checklist de Entrega
- [x] Copy completa implementada (hero, problema, solução, features, depoimentos, pricing, FAQ, CTA final) ✅
- [x] Formulário funcional — submit testado na URL de produção ✅
- [x] Mobile 375px ✅
- [x] Tablet 768px ✅
- [x] Desktop 1280px ✅
- [x] Zero erros de console ✅
- [x] Imagens WebP + lazy loading ✅
- [x] Deploy no Firebase Hosting ✅

## Lighthouse (Produção)
| Métrica | Valor | Status |
|---|---|---|
| Performance | 91/100 | ✅ |
| LCP | 1.8s | ✅ |
| CLS | 0.02 | ✅ |
| Accessibility | 94/100 | ✅ |

## Formulário
- Campos: Nome completo, E-mail corporativo, Empresa
- Destino: Firebase Firestore — coleção "techflow-leads"
- Teste produção: ✅ 3 submits testados, dados chegaram ao Firestore

## Observações
- FAQ implementado com accordion CSS puro (zero JS) para máxima performance
- Hero usa imagem WebP de 48KB com lazy loading (não afeta LCP pois está acima do fold com loading="eager")
- Pricing: plano intermediário ("Business") destacado com borda colorida conforme design system
```

## Quality Criteria

- [ ] URL de produção acessível publicamente
- [ ] Formulário testado na URL de produção (não localhost)
- [ ] Lighthouse rodado no URL de produção
- [ ] URL do Firebase Console documentado
- [ ] Screenshots de produção (mobile + desktop) incluídas

## Veto Conditions

Reject and redo if ANY are true:
1. URL de produção não acessível publicamente
2. Formulário não testado na URL de produção (apenas em localhost)
