# Research Brief — Vídeos Animados 2.0
Compilado pelo Arquiteto com base em pesquisa de domínio.

---

## Domínio 1: AI Video Prompt Engineering (Seedance 2.0 / Higgsfield)

### Fórmula Sequencial Obrigatória (6 Passos)

```
Subject → Action → Environment → Camera → Style → Constraints
```

- **Subject**: Específico. Nunca genérico. Incluir idade, material, tipo, quantidade.
- **Action**: UM único verbo concreto no presente contínuo.
- **Environment**: Cenário + iluminação + atmosfera.
- **Camera**: UMA instrução primária. Nunca duas simultâneas.
- **Style**: Uma âncora visual dominante + no máximo um modificador.
- **Constraints**: O que excluir explicitamente ("sem texto", "sem cortes").
- **Extensão**: 60–100 palavras. Abaixo de 40 gera inconsistência.

### Framework de Camadas Higgsfield

1. **Keyframe/Composição** — ângulo, luz, fundo, lente, tom emocional
2. **Identidade** — rosto, idade, figurino, traços (bloqueado antes de animar)
3. **Movimento** — ação do personagem, movimento de câmera (descrito por último)

Regra: "Lock the keyframe before animating."

### Hierarquia de Impacto dos Elementos

1. Iluminação (maior impacto isolado)
2. Movimento de câmera (define se parece "dirigido")
3. Especificidade do sujeito (resolve consistência)
4. Estilo visual (amplifica ou destrói coerência)

### Movimentos de Câmera Profissionais

- `Dolly in/out` — câmera se move fisicamente
- `Orbit / Arc shot` — câmera circula o sujeito
- `Handheld shake` — micro-vibração humana
- `FPV/Drone view` — perspectiva aérea em primeira pessoa
- `Tracking shot` — acompanha o sujeito lateralmente
- `Pan left/right` — rotação horizontal
- `Push-in / Pull-out` — zoom óptico
- `Steadicam long take` — plano contínuo fluido
- `Locked-off / Static frame` — câmera completamente estática

### Iluminação Essencial

- `Golden hour` — luz solar quente a 45°, sombras longas
- `Rim light / Backlit` — contorno luminoso atrás do sujeito
- `Chiaroscuro` — contraste dramático luz/sombra
- `Soft diffused` — sem sombras duras
- `Neon reflections` — reflexos coloridos em superfícies molhadas
- `Studio soft-box` — luz artificial controlada

### Erros Críticos a Evitar

1. Confundir movimento de câmera com movimento de sujeito
2. Dois movimentos de câmera simultâneos
3. Termos vagos sem especificidade: "cinematic", "dynamic", "epic"
4. "Fast/rapid" sem contexto — reduz qualidade visual
5. Stacking de estilos conflitantes
6. Prompt abaixo de 40 palavras para cenas complexas

---

## Domínio 2: Browser Automation com Playwright

### Hierarquia de Wait Strategies

```
Auto-wait nativo (locators)
  → Web-first assertions (expect.toBeVisible)
    → waitForSelector com state
      → waitForFunction (polling customizado)
        → waitForResponse
          → waitForTimeout (NUNCA usar como estratégia principal)
```

### Padrão para Geração de IA (botão dinâmico)

```javascript
// Nível 1 — waitForSelector com timeout estendido
await page.waitForSelector('[download-button]', {
  state: 'visible',
  timeout: 480000 // 8 minutos para vídeo
});

// Nível 2 — polling a cada 15s (conforme guia Higgsfield)
await page.waitForFunction(() => {
  const btn = document.querySelector('[data-testid="download-btn"]');
  return btn && !btn.disabled;
}, { timeout: 480000, polling: 15000 });
```

### Limpeza de contenteditable (Higgsfield — Página de Vídeo)

```javascript
// SELETOR ESPECÍFICO PARA PÁGINA DE VÍDEO
const editor = document.querySelector('[id="hf:tour-video-prompt"][contenteditable]')
  || document.querySelector('[contenteditable="true"]');
editor.innerHTML = '<p><br></p>';
editor.dispatchEvent(new Event('input', { bubbles: true }));
```

### Fluxo Completo por Prompt (conforme guia)

1. Executar JS de limpeza (seletor de vídeo)
2. Screenshot para confirmar barra vazia
3. Se não vazia: limpar novamente e re-verificar
4. Digitar prompt com `slowly: true`
5. Clicar em Gerar
6. Executar JS clear imediatamente após clicar
7. Poll a cada 15s até botão de download aparecer
8. Clicar download, confirmar salvamento
9. Renomear: `[keyword-prompt]-[index].mp4`
10. Atualizar SESSION-RESUME.md

### Settings Seedance 2.0

```
URL: higgsfield.ai/create/video/
Model: Seedance 2.0 Fast
Aspect ratio: 9:16
Duration: 8s
Resolution: 720p
Reference image: OFF por padrão
```

---

## Domínio 3: Video Content Strategy (9:16 Format)

### Framework HPSPC

| Segmento | Duração | Função |
|---|---|---|
| Hook | 0–3s | Parar o scroll — única função |
| Problem | 3–8s | Validar a dor do espectador |
| Solution | 8–18s | Apresentar a resolução |
| Proof | 18–35s | Evidência de resultado |
| CTA | últimos 3–5s | Uma única ação clara |

### 5 Tipos de Hook

1. **Pattern Interrupt** — primeiro frame visualmente dissonante
2. **Curiosity Gap** — resultado sem a causa, tensão cognitiva
3. **Prova Social** — número no primeiro frame
4. **Agitação de Dor** — nomear a dor exata antes da solução
5. **Bastidores** — câmera real, sem preparação aparente

### Composição Vertical (9:16)

- Sujeito posicionado entre 15% e 75% da altura vertical
- Terço inferior coberto por botões de interação na plataforma
- Legendas/text overlays obrigatórios (70% assiste sem som)
- Especificar `9:16 aspect ratio` tanto no prompt quanto na interface

### Métricas de Qualidade

- `3-second hold rate` > 65% = hook funcionou
- `Completion rate` = métrica primária dos algoritmos
- `Creative fatigue` ocorre em 5–7 dias — produzir variações sistematicamente
