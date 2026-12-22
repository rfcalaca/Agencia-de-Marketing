---
task: "Setup Project"
order: 1
input: |
  - stitch_export: URL do workspace no Firebase Studio (do design-system.md)
output: |
  - project_ready: Workspace configurado, estrutura verificada, pronto para desenvolvimento
---

# Setup Project

Acessa o workspace exportado pelo Davi no Firebase Studio, verifica a estrutura importada e prepara o ambiente para desenvolvimento.

## Process

1. Acesse o Firebase Studio no URL do workspace (do design-system.md)
2. Abra o DevTools (F12) e verifique que não há erros de console na estrutura importada
3. Verifique a estrutura de arquivos: HTML principal, CSS, assets/imagens
4. Teste a responsividade inicial no simulador de mobile (375px) antes de qualquer modificação
5. Documente o estado inicial: o que o export do Stitch já inclui e o que precisa ser desenvolvido

## Output Format

```yaml
workspace_url: "studio.firebase.google.com/..."
estado_inicial:
  html_estrutura: "ok | precisa_ajuste"
  css_design_system: "ok | precisa_ajuste"
  assets: ["imagem1.png", "logo.svg"]
  erros_console: "nenhum | [lista de erros]"
  responsividade_375px: "ok | quebrado"
  secoes_presentes: ["hero", "features", "..."]
  secoes_ausentes: ["pricing", "faq"] # precisa implementar manualmente
proximos_passos: "Descrição do que precisa ser feito no desenvolvimento"
```

## Output Example

```yaml
workspace_url: "studio.firebase.google.com/u/0/project/techflow-lp-studio"
estado_inicial:
  html_estrutura: "ok"
  css_design_system: "ok — design system do Stitch presente, cores e tipografia alinhadas"
  assets:
    - "hero-background.webp"
    - "logo-techflow.svg"
    - "screenshot-dashboard.png"
  erros_console: "nenhum"
  responsividade_375px: "ok — hero e nav testados, CTA visível acima do fold"
  secoes_presentes:
    - "hero"
    - "logos clientes"
    - "features"
    - "depoimentos"
  secoes_ausentes:
    - "pricing — Stitch não gerou, implementar manualmente"
    - "FAQ accordion — implementar com CSS puro"
proximos_passos: "Implementar seções de pricing e FAQ manualmente, depois substituir todos os textos placeholder pela copy aprovada da Clara. Configurar formulário conectando ao Firebase Firestore."
```

## Quality Criteria

- [ ] Workspace acessado e estrutura verificada
- [ ] Zero erros críticos de console documentados (warnings aceitáveis com nota)
- [ ] Estado inicial documentado (o que existe vs. o que falta)
- [ ] Responsividade 375px testada no estado inicial

## Veto Conditions

Reject and redo if ANY are true:
1. Workspace não acessível ou export do Stitch corrompido — escalar para o Davi
2. Estrutura HTML completamente inutilizável (erro de parsing, arquivo vazio)
