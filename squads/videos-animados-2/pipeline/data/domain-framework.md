# Domain Framework — Vídeos Animados 2.0

## Framework Operacional de Geração de Vídeos com IA

### Fase 1: Configuração do Lote

1. Receber tema/briefing do usuário
2. Definir quantidade de vídeos no lote
3. Determinar modo de imagem:
   - **Sem imagem**: text-to-video direto
   - **/reference/**: Wil fornece imagem pronta
   - **Gerar via API**: Grok Aurora → Flux fal.ai (fallback)
   - **Higgsfield NanoBanana 2**: gerar via browser
4. Selecionar Skill do Seedance 2.0:
   - `01-cinematic` — estética premium, câmera dramática
   - `07-ecommerce-ad` — anúncio de produto focado em venda
   - `09-product-360` — produto em múltiplos ângulos
   - `11-social-hook` — vídeos virais com abertura forte
   - `14-food-beverage` — comidas, bebidas, produtos de consumo
   - Outras Skills disponíveis na pasta `/skills/`
5. Inicializar SESSION-RESUME.md

### Fase 2: Geração de Imagens (se aplicável)

**Se modo API (Grok/Flux):**
1. Construir prompt de imagem em inglês
2. Adicionar sufixo de qualidade: `cinematic, ultra detailed, 9:16 vertical`
3. Chamar API na ordem: Grok Aurora → Flux fal.ai
4. Verificar arquivo gerado (> 50KB)
5. Salvar em `squads/videos-animados-2/output/YYYY-MM-DD/images/`

**Se modo Higgsfield NanoBanana 2:**
1. Navegar para `higgsfield.ai/image/nano_banana_2`
2. Confirmar settings (9:16, 2K unlimited ON)
3. Limpar barra via JS (seletor de imagem)
4. Digitar prompt, gerar, aguardar 7s
5. Salvar e mover para `/reference/`

### Fase 3: Escrita de Prompts (Vitor Visão)

Para cada vídeo no lote:

1. **Ler a Skill selecionada** — absorver vocabulário e estilo
2. **Aplicar fórmula sequencial**:
   ```
   [Subject específico] + [Action singular presente contínuo] +
   [Environment com iluminação] + [Camera UMA instrução] +
   [Style âncora dominante] + [Constraints explícitos]
   ```
3. **Verificar extensão**: 60–100 palavras
4. **Adicionar `9:16 aspect ratio`** sempre
5. **Verificar unicidade**: nenhum prompt igual a outro do lote
6. **Se Image-to-Video**: adicionar referência ao primeiro frame

### Fase 4: Execução no Browser (Bruno Browser)

Para cada prompt aprovado:

1. Verificar sessão ativa no Higgsfield
2. Confirmar settings Seedance 2.0 (modelo, ratio, duração, resolução)
3. Se Image-to-Video: fazer upload via botão de referência
4. **Limpar barra de prompt via JS** (seletor de vídeo):
   ```javascript
   const editor = document.querySelector('[id="hf:tour-video-prompt"][contenteditable]')
     || document.querySelector('[contenteditable="true"]');
   editor.innerHTML = '<p><br></p>';
   editor.dispatchEvent(new Event('input', { bubbles: true }));
   ```
5. Screenshot para confirmar barra vazia
6. Digitar prompt lentamente (`slowly: true`)
7. Clicar Gerar
8. Executar JS clear imediatamente após clicar
9. Poll a cada 15s, timeout 8 minutos
10. Ao aparecer botão de download: clicar e confirmar salvamento
11. Renomear: `[keyword]-[NN].mp4`
12. Mover para `squads/videos-animados-2/output/YYYY-MM-DD/`

### Fase 5: Gestão de Sessão (Sara Session)

Manter SESSION-RESUME.md atualizado:
```markdown
# Session Resume — Video
## Model: Seedance 2.0, URL: higgsfield.ai/create/video/
## Settings: Aspect ratio 9:16, Duration 8s, Resolution 720p
## Progress
| # | Prompt | Ref Image | Status |
|---|--------|-----------|--------|
| 1 | [desc] | none      | Done   |
| 2 | [desc] | img-01.png| Pending|
## Next: #2
## Last state: Browser open, settings confirmed.
```

Comando de recuperação: "Leia o SESSION-RESUME.md e continue de onde paramos."

### Fase 6: Revisão de Qualidade (Renata Revisão)

**Pré-geração (revisar prompts):**
- [ ] 6 elementos da fórmula presentes
- [ ] 60–100 palavras
- [ ] Uma instrução de câmera
- [ ] Estilo âncora dominante
- [ ] `9:16 aspect ratio` incluído
- [ ] Constraints explícitos

**Pós-geração (verificar outputs):**
- [ ] Arquivo `.mp4` existe e > 1MB
- [ ] Nomenclatura correta `[keyword]-[NN].mp4`
- [ ] Salvo na pasta de data correta
- [ ] SESSION-RESUME.md atualizado

### Estrutura de Saídas

```
squads/videos-animados-2/
└── output/
    └── YYYY-MM-DD/
        ├── keyword-01.mp4
        ├── keyword-02.mp4
        └── session-report.md
```
