---
task: "Mapear Diferenciais"
order: 1
input: |
  - analise_criativos_md: Análise completa de Íris
  - company_md: Perfil de Wil (_opensquad/_memory/company.md)
output: |
  - sobreposicao_publico: Onde Wil e o concorrente disputam o mesmo público
  - vantagem_wil: O que Wil tem que o concorrente não tem
  - o_que_adaptar: Tabela de padrões com adaptações para voz de Wil
  - o_que_evitar: Lista de elementos incompatíveis com Wil
  - gaps: Lista de oportunidades não exploradas pelo concorrente
---

# Mapear Diferenciais

Compara os padrões do concorrente com o perfil de Wil para identificar o que adaptar, evitar e explorar.

## Process

1. **Ler company.md** para ter o perfil completo de Wil: nicho (IA), tom de voz (acessível, inspirador, técnico-prático), público (devs, empreendedores tech brasileiros), plataformas (Instagram, YouTube).

2. **Identificar sobreposição de público**: onde o concorrente e Wil falam com o mesmo público? Quem está em disputa direta?

3. **Mapear a vantagem de Wil**: o que Wil tem que o concorrente não tem?
   - Foco específico em IA (Claude Code, Antigravity, Open Claw)
   - Perfil de empreendedor tech (MultiChatApp, NovaSpark)
   - Credibilidade prática — não é teórico, usa as ferramentas

4. **Filtrar o que adaptar**: para cada padrão do concorrente que funciona, avaliar se é compatível com o tom de Wil. Criar adaptação específica com a voz de Wil.

5. **Listar o que evitar**: padrões do concorrente que seriam incongruentes com o posicionamento de Wil (linguagem de guru, promessas sem prova, etc.).

6. **Identificar gaps reais**: o que o concorrente NÃO faz em nenhum dos N ads analisados? Esses são os espaços de diferenciação.

## Output Format

```yaml
sobreposicao_publico: "<descrição da sobreposição>"

vantagem_wil: "<o que Wil tem que o concorrente não tem>"

o_que_adaptar:
  - elemento: "<padrão do concorrente>"
    como_concorrente_usa: "<descrição>"
    adaptacao_wil: "<como Wil usa com sua voz>"
  - ...

o_que_evitar:
  - elemento: "<padrão>"
    motivo: "<por que não funciona para Wil>"
  - ...

gaps:
  - oportunidade: "<ângulo/formato/público não explorado>"
    evidencia: "<ausente em N de N ads analisados>"
    potencial: "<por que isso funciona para Wil>"
  - ...
```

## Output Example

```yaml
sobreposicao_publico: "Ambos falam com profissionais de marketing/tráfego e empreendedores digitais brasileiros. Concorrente foca em quem compra tráfego; Wil pode focar em quem quer amplificar tráfego com IA."

vantagem_wil: "Wil é o único no espaço criando conteúdo sobre IA aplicada ao tráfego. Tem credibilidade prática como fundador de SaaS (MultiChatApp, NovaSpark) — não é só criador de conteúdo."

o_que_adaptar:
  - elemento: "Hook com número específico (ex: 'reduza CPL em 40%')"
    como_concorrente_usa: "Resultado de tráfego tradicional com percentual"
    adaptacao_wil: "'Como a IA reduziu meu CPL em 3x sem aumentar budget' — mesmo padrão, resultado específico de IA"
  - elemento: "Vídeo talking head 15-30s"
    como_concorrente_usa: "Fundo neutro, fala direto para câmera, sem edição pesada"
    adaptacao_wil: "Manter o formato curto, mas mostrar a tela do Claude ao fundo ou como B-roll — diferencial visual"

o_que_evitar:
  - elemento: "Linguagem de 'método exclusivo' ou 'segredo'"
    motivo: "Tom de guru — distância o público técnico de Wil que prefere autenticidade e prova concreta"
  - elemento: "Promessas de resultado sem contexto ('100% de aumento garantido')"
    motivo: "Público de Wil é mais técnico e cético — prefere mostrar o processo, não prometer o resultado"

gaps:
  - oportunidade: "IA como ferramenta de tráfego"
    evidencia: "Ausente em 10 de 10 ads analisados"
    potencial: "Primeiro a ocupar esse espaço antes que outros descubram — vantagem de first mover"
  - oportunidade: "Screen recording de IA em ação"
    evidencia: "100% dos vídeos são talking head — nenhum screen recording"
    potencial: "Diferencial visual imediato — audiência técnica responde bem a ver a ferramenta funcionando"
```

## Quality Criteria

- [ ] Vantagem de Wil especificamente ancorada em dados de company.md (não genérica)
- [ ] Pelo menos 3 elementos na tabela "O Que Adaptar" com adaptações específicas
- [ ] Pelo menos 3 gaps com evidência de ausência nos dados (N de N ads)
- [ ] O Que Evitar tem pelo menos 2 itens com justificativa clara

## Veto Conditions

Rejeitar e refazer se:
1. Os gaps não citarem o número de ads onde o padrão está ausente ("ausente em N de N ads")
2. As adaptações não mencionarem IA ou Claude Code como diferenciador
