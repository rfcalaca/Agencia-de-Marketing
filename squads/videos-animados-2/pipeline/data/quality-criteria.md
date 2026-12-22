# Quality Criteria — Vídeos Animados 2.0

## Critérios de Qualidade de Prompt (Vitor Visão)

| Critério | Limiar | Veto se falhar? |
|---|---|---|
| Fórmula 6 elementos completa | Todos presentes | Sim |
| Extensão do prompt | 60–100 palavras | Sim |
| Instruções de câmera | Exatamente 1 | Sim |
| Âncora de estilo | 1 dominante + max 1 modificador | Sim |
| `9:16 aspect ratio` incluído | Presente | Sim |
| Especificidade do sujeito | Nome + características visuais | Não |
| Iluminação descrita | Pelo menos 1 termo técnico | Não |

## Critérios de Qualidade de Geração (Bruno Browser)

| Critério | Limiar | Veto se falhar? |
|---|---|---|
| Settings confirmados antes de gerar | Todos corretos | Sim |
| Barra limpa via JS confirmada (screenshot) | Vazia visualmente | Sim |
| Poll até botão download | Máx 8 min / poll a cada 15s | Não |
| Arquivo salvo corretamente | .mp4 > 1MB | Sim |
| Nomenclatura correta | `[keyword]-[NN].mp4` | Sim |
| SESSION-RESUME atualizado | Após cada download | Sim |

## Critérios de Qualidade de Imagem Gerada (Iago Imagem)

| Critério | Limiar | Veto se falhar? |
|---|---|---|
| Arquivo gerado | > 50KB | Sim |
| Prompt em inglês | Obrigatório | Sim |
| Formato 9:16 ou vertical | Especificado no prompt | Sim |
| Coerência com briefing | Visualmente verificável | Não |
| Máx 2 tentativas por imagem | Placeholder se falhar | Não |

## Critérios de Qualidade de Sessão (Sara Session)

| Critério | Limiar |
|---|---|
| SESSION-RESUME atualizado | Após cada vídeo |
| Status de cada item registrado | Done / Pending / Failed |
| Last known state registrado | Após cada execução |
| Comando de recuperação funcional | Testado ao iniciar |

## Scoring de Revisão Final (Renata Revisão)

### Prompts — Score por elemento

| Elemento | Peso | Critério de 10/10 |
|---|---|---|
| Subject | 20% | Específico, descritivo, verificável |
| Action | 15% | Verbo singular, presente contínuo |
| Environment | 20% | Cenário + iluminação técnica |
| Camera | 20% | UMA instrução, vocabulário profissional |
| Style | 15% | Âncora dominante, sem stacking |
| Constraints | 10% | Pelo menos 2 exclusões explícitas |

**APROVAR** se score >= 7/10 E nenhum veto ativo
**REJEITAR** se score < 7/10 OU qualquer veto ativo

### Outputs — Score por arquivo

| Critério | Peso |
|---|---|
| Arquivo existe e > 1MB | 30% |
| Nomenclatura correta | 20% |
| Pasta de data correta | 20% |
| SESSION-RESUME atualizado | 30% |

**APROVAR** se todos os critérios de peso 30% passarem
