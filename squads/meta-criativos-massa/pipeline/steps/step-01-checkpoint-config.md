---
type: checkpoint
outputFile: squads/meta-criativos-massa/pipeline/data/batch-config.md
---

# Step 01: Configuração do Lote

Bem-vindo ao **Meta Criativos em Massa**! Antes de começar, preciso de algumas informações.

## Pergunta 1 — Volume do Lote

Quantas variações de criativo quer gerar nesta execução?

1. **3 variações** — cobre os 3 ângulos principais (Dor, Desejo, Prova Social)
2. **5 variações** — cobre todos os 5 ângulos psicológicos (recomendado)
3. **10 variações** — batch completo, 2 hooks por ângulo (produção em massa)

Digite o número da opção escolhida:

---

## Pergunta 2 — Modo de Input

Como você vai fornecer as informações do produto?

1. **Texto** — Descreva o produto, a promessa, o preço e o público (eu faço o diagnóstico)
2. **Imagem de referência** — Envie um criativo que já tem e quero fazer variações dele
3. **Texto + Imagem** — Forneça o texto do produto E uma imagem de referência para o estilo visual

Se escolheu imagem: faça o upload ou informe o caminho do arquivo.

---

## Pergunta 3 — Modo de Geração de Imagens

Como quer gerar as imagens?

1. **Higgsfield via Browser** — Usa o NanoBanana 2 no Higgsfield.ai via controle de browser (requer sessão ativa)
2. **API direta NanoBanana Pro** — Chama a API do NanoBanana Pro (Gemini 3 Pro Image) via REST (requer NANOBANANA_API_KEY configurada)

---

## Pergunta 4 — Produto

Se o modo de input é Texto ou Texto + Imagem, descreva o produto agora:

- **Nome do produto ou método**: 
- **Promessa principal** (resultado que o cliente obtém, com número e prazo se possível): 
- **Preço atual**: 
- **Preço anterior / preço original** (se oferta com desconto): 
- **Público-alvo** (quem é o comprador ideal): 
- **Urgência ou escassez** (ex: "promoção por tempo limitado"): 

---

O Pipeline Runner salvará suas respostas em `pipeline/data/batch-config.md` antes de avançar para Bruno Brief.
