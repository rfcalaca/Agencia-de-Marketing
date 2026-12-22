---
task: "Brief do Cliente"
order: 1
input: |
  - client_input: Respostas do checkpoint inicial (client-brief-input.md)
output: |
  - client_brief_structured: Brief estruturado com produto, objetivo, público e identidade visual extraídos
---

# Brief do Cliente

Lê e estrutura as respostas do cliente coletadas no checkpoint, transformando informações brutas em um brief organizado pronto para pesquisa.

## Process

1. Leia o arquivo `squads/webdesigner/pipeline/data/client-brief-input.md` completamente
2. Extraia e organize cada campo: nome do cliente, produto/serviço, objetivo de conversão, público-alvo, diferenciais, concorrentes, identidade visual, prazo
3. Identifique lacunas ou ambiguidades no brief do cliente — documentar o que está vago ou faltando
4. Estruture o brief em formato padronizado para uso nas tarefas seguintes

## Output Format

```yaml
cliente: "Nome do Cliente"
produto: "Descrição do produto/serviço"
objetivo_conversao: "trial | lead | compra | agendamento"
cta_solicitado: "Texto do CTA pedido pelo cliente (se especificado)"
publico:
  descricao: "Perfil do público-alvo"
  dores_informadas: ["dor 1", "dor 2"]
diferenciais: ["diferencial 1", "diferencial 2"]
concorrentes:
  - nome: "Concorrente 1"
    url: "url ou N/A"
identidade_visual:
  url_site: "url ou N/A"
  cores: "hex ou descrição ou N/A"
  estilo: "dark/tech | clean | vibrante | corporativo"
lacunas: ["campo vago ou faltando", "..."]
```

## Output Example

```yaml
cliente: "TechFlow CRM"
produto: "CRM para times de vendas com automação de follow-up via WhatsApp"
objetivo_conversao: "trial"
cta_solicitado: "Quero que diga algo sobre trial grátis"
publico:
  descricao: "Gestores de vendas de PMEs brasileiras, 5-50 vendedores"
  dores_informadas: ["perdem follow-ups", "não têm visibilidade do pipeline"]
diferenciais:
  - "Follow-up automático nativo no WhatsApp Business"
  - "Configuração em 30 minutos sem TI"
concorrentes:
  - nome: "Pipedrive"
    url: "pipedrive.com"
  - nome: "RD Station"
    url: "rdstation.com.br"
identidade_visual:
  url_site: "techflow.com.br"
  cores: "Azul #1A73E8"
  estilo: "clean/tech"
lacunas:
  - "Prazo não especificado"
  - "Preço dos planos não informado — não poderá ser incluído na LP sem confirmação"
```

## Quality Criteria

- [ ] Todos os campos obrigatórios extraídos (cliente, produto, objetivo, público, diferenciais, concorrentes)
- [ ] Lacunas identificadas e documentadas (não ignoradas)
- [ ] Objetivo de conversão classificado em categoria específica (trial/lead/compra/agendamento)

## Veto Conditions

Reject and redo if ANY are true:
1. Objetivo de conversão não identificado ou classificado como "outro" sem especificação
2. Concorrentes não extraídos (mesmo que o cliente não tenha informado — documentar como "não informado")
