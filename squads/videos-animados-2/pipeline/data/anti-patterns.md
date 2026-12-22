# Anti-Patterns — Vídeos Animados 2.0

## Prompts de Vídeo

### Nunca Fazer

1. **Dois movimentos de câmera simultâneos**
   "dolly in + orbit + zoom" em um prompt resulta em movimento errático e incontrolável. O modelo não tem hierarquia entre instruções de câmera conflitantes.
   ❌ `"A câmera gira em torno dela enquanto faz dolly in e zoom out"`
   ✅ `"Slow dolly in"`

2. **Termos vagos sem especificidade visual**
   "Cinematic", "dynamic", "epic", "beautiful" não dizem ao modelo como se mover. Resulta em interpretação aleatória.
   ❌ `"cinematic epic dramatic"`
   ✅ `"dolly in, teal-and-orange grading, chiaroscuro"`

3. **Stacking de estilos conflitantes**
   "anime + hyperrealistic + oil painting + cyberpunk" produz resultado genérico sem identidade.
   ❌ `"anime style, photorealistic, oil painting, cyberpunk neon"`
   ✅ `"cyberpunk neon aesthetic, photorealistic"`

4. **Prompt abaixo de 40 palavras para cenas complexas**
   Cenas com personagem + ambiente + ação + iluminação específica precisam de 60–100 palavras para serem reprodutíveis.
   ❌ `"Woman walking in city at night, cinematic"`
   ✅ `"32-year-old woman with short dark hair... [60+ palavras]"`

5. **Confundir movimento de câmera com movimento de sujeito**
   "A câmera gira rapidamente" quando se quer "ela se vira rapidamente". O modelo trata como a mesma instrução e produz resultado trêmulo.

6. **Prompt em português para APIs de imagem**
   Grok Aurora e Flux fal.ai produzem resultados inferiores com prompts em português. Sempre inglês para APIs de geração.

7. **Usar "fast" ou "rapid" sem contexto**
   Reduz qualidade visual. Substituir por `"quick cut to"`, `"snap zoom"` ou descrever a impressão emocional.

### Sempre Fazer

1. **Especificar `9:16 aspect ratio` em todo prompt de vídeo**
   Higgsfield gera 16:9 por padrão. Sem essa instrução, o conteúdo é inutilizável para Reels/TikTok.

2. **Uma instrução de câmera primária por prompt**
   Escolher o movimento mais importante e comprometer-se com ele.

3. **Incluir constraints explícitas**
   Pelo menos 2: "No text", "No cuts", "No music", "No hands visible", etc.

4. **Bloquear identidade antes do movimento**
   Descrever sujeito completo (idade, roupa, traços) antes de qualquer instrução de câmera ou ação.

---

## Browser / Playwright

### Nunca Fazer

1. **Usar seletor de imagem na página de vídeo**
   `[id="hf:tour-image-prompt"]` NÃO funciona na página de vídeo. Usar `[id="hf:tour-video-prompt"]`.

2. **Pular a limpeza da barra de prompt via JS**
   Sem limpeza, o texto anterior se mistura com o próximo prompt. Todo o lote falha silenciosamente.

3. **Iniciar próxima geração antes do download completo**
   Higgsfield pode sobrescrever o estado da geração anterior. Sempre aguardar download confirmado.

4. **Usar `waitForTimeout` fixo como estratégia de espera**
   Se o vídeo demora mais que o timeout, o script quebra. Usar polling condicional (a cada 15s, timeout 8min).

5. **Ignorar confirmação visual de barra vazia**
   Sempre fazer screenshot após JS clear e verificar visualmente antes de digitar.

### Sempre Fazer

1. **Confirmar settings ANTES de gerar**
   Model: Seedance 2.0 Fast, Ratio: 9:16, Duration: 8s, Resolution: 720p.

2. **Atualizar SESSION-RESUME.md após cada vídeo**
   Não ao final do lote — após cada download individual.

3. **Renomear arquivo imediatamente após download**
   `[keyword-do-prompt]-[NN].mp4` antes de passar para o próximo.

---

## Gestão de Sessão

### Nunca Fazer

1. **Deixar SESSION-RESUME.md vazio ou desatualizado**
   Sem ele, uma sessão travada força recomeço total.

2. **Registrar apenas sucesso — ignorar falhas**
   Vídeos com falha devem ter status "❌ Falhou" com motivo no campo de observação.

3. **Gerar todos os prompts sem revisão intermediária**
   Prompts aprovados em checkpoint poupam tokens de regeneração por erros evitáveis.

---

## Geração de Imagens

### Nunca Fazer

1. **Prompt de imagem sem sufixo de qualidade**
   Sempre adicionar: `cinematic, ultra detailed, 9:16 vertical, no text, no watermark`

2. **Usar placeholder sem registrar no relatório**
   Todo placeholder deve ser documentado com o motivo da falha.

3. **Mais de 2 tentativas por imagem sem pausar**
   Após 2 falhas: usar placeholder + registrar + informar ao usuário.
