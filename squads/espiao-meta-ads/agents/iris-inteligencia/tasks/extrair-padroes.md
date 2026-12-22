---
task: "Extrair Padrões Estratégicos"
order: 2
input: |
  - analise_criativos: Output da task anterior (analisar-criativos)
  - insights_md: Arquivo insights.md da skill (contém análise Gemini)
output: |
  - angulos_psicologicos: Tabela de ângulos com frequência e exemplo
  - estrategia_funil: Hipótese sobre estratégia de funil do concorrente
  - insights_principais: Lista de 3-5 insights acionáveis
  - analise_completa_md: Arquivo markdown completo da análise
---

# Extrair Padrões Estratégicos

Combina os dados da análise de criativos com os insights do Gemini para identificar padrões estratégicos.

## Process

1. **Ler insights.md** gerado pela skill: extrair os padrões identificados pela IA (Gemini analisou todos os ads).

2. **Classificar ângulos psicológicos**: para cada ad, classificar o ângulo dominante:
   - Medo/urgência: "se não fizer X, vai perder Y"
   - Oportunidade: "janela aberta agora para quem aproveitar"
   - Autoridade/prova: "já ajudei N pessoas a..."
   - Curiosidade: "o método que ninguém ensina"
   - Pertencimento: "quem usa isso já está na frente"
   Contar frequência de cada ângulo.

3. **Identificar estratégia de funil aparente**: com base nos CTAs e ofertas (lead magnet, trial, produto pago), inferir em qual estágio do funil a maioria dos ads opera.

4. **Sintetizar insights acionáveis**: identificar 3-5 insights que têm implicação direta para a estratégia de Wil.

5. **Gerar o arquivo analise-criativos.md** combinando os resultados desta task e da anterior.

## Output Format

```yaml
angulos_psicologicos:
  - angulo: medo/urgência
    frequencia: N
    exemplo: "<trecho do ad>"
  - angulo: oportunidade
    frequencia: N
    exemplo: "<trecho>"
  - ...

estrategia_funil:
  estagio_dominante: awareness | consideração | conversão
  oferta_implicita: lead magnet | trial | produto direto
  remarketing_detectado: sim | não

insights_principais:
  - "<insight acionável com dado que o suporta>"
  - "<insight 2>"
  - "<insight 3>"
```

## Output Example

```yaml
angulos_psicologicos:
  - angulo: medo/urgência
    frequencia: 4
    exemplo: "Quem não se adaptar vai perder para a IA"
  - angulo: oportunidade
    frequencia: 3
    exemplo: "Essa janela vai fechar em breve"
  - angulo: autoridade/prova
    frequencia: 2
    exemplo: "Já ajudei 1.200 gestores a..."
  - angulo: curiosidade
    frequencia: 1
    exemplo: "O método que ninguém ensina nos cursos"

estrategia_funil:
  estagio_dominante: consideração
  oferta_implicita: lead magnet (conteúdo gratuito)
  remarketing_detectado: não

insights_principais:
  - "Hooks com número específico (%) aparecem nos 3 ads mais longevos — sinal de que convertem melhor"
  - "100% dos vídeos têm ≤35s — formato curto é padrão do concorrente, não exceção"
  - "Nenhum ad menciona IA em 10 ads analisados — gap claro para Wil"
  - "CTAs sempre suaves (sem 'compre agora') — público em estágio de consideração, não pronto para compra"
  - "Todos os talking heads têm fundo neutro e iluminação frontal — produção simples, sem estúdio"
```

## Quality Criteria

- [ ] Pelo menos 3 ângulos psicológicos classificados com frequência e exemplo literal
- [ ] Estratégia de funil fundamentada nos CTAs e ofertas observados
- [ ] Pelo menos 3 insights acionáveis com dado que os suporta
- [ ] Arquivo analise-criativos.md gerado e salvo em output/

## Veto Conditions

Rejeitar e refazer se:
1. Os exemplos de ângulo psicológico forem inventados em vez de citados do index.json/transcrições
2. Os insights não tiverem dado específico que os suporte (ex: "parece que" sem número)
