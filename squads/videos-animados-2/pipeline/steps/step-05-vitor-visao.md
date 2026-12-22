---
execution: inline
agent: vitor-visao
inputFile: squads/videos-animados-2/pipeline/data/batch-config.md
outputFile: squads/videos-animados-2/pipeline/data/prompts.md
---

# Step 05: Escrita de Prompts

## Context Loading

Carregar antes de executar:
- `squads/videos-animados-2/pipeline/data/batch-config.md` — tema, quantidade, instruções especiais
- `squads/videos-animados-2/pipeline/data/skill-selected.md` — Skill escolhida
- `squads/videos-animados-2/pipeline/data/tone-of-voice.md` — 6 tons disponíveis
- `squads/videos-animados-2/pipeline/data/image-mode.md` — se image-to-video, descrever primeiro frame
- `skills/{skill-id}/` — conteúdo completo da Skill selecionada
- `squads/videos-animados-2/agents/vitor-visao.agent.md` — persona e princípios

## Instructions

### Process

1. **Confirmar tom de voz**: Apresentar as 6 opções do tone-of-voice.md e aguardar seleção.

2. **Para cada vídeo do lote**, aplicar a fórmula Seedance 2.0:
   ```
   Subject → Action → Environment → Camera → Style → Constraints
   9:16 aspect ratio. [Se image-to-video: Reference image as first frame.]
   ```

3. **Verificar cada prompt**: 6 elementos, 60–100 palavras, 1 câmera, 9:16 presente, inglês.

4. **Salvar** em `pipeline/data/prompts.md` com numeração e contexto (Skill + tom).

5. **Apresentar ao usuário** para aprovação no próximo checkpoint.

## Output Format

```markdown
# Prompts — Vídeos Animados 2.0
# Lote: YYYY-MM-DD | Skill: {id} | Tom: {tom} | Total: N

---
## Prompt 1/N
[Skill: {id} | Tom: {tom}]

{prompt em inglês, 60-100 palavras, incluindo 9:16 aspect ratio}

---
## Prompt 2/N
[Skill: {id} | Tom: {tom}]

{prompt em inglês}
```

## Output Example

```markdown
# Prompts — Vídeos Animados 2.0
# Lote: 2026-04-23 | Skill: 01-cinematic | Tom: Cinematográfico Premium | Total: 3

---
## Prompt 1/3
[Skill: 01-cinematic | Tom: Cinematográfico Premium]

Extreme close-up of a 32-year-old man's face, sharp jawline, short dark 
hair, wearing a black turtleneck. He stares directly at the camera — 
expression intense, unreadable. Slow dolly in. Rain-soaked Tokyo alley 
at midnight, distant neon reflections on wet pavement, thin fog. Rim 
light from the right, cold blue temperature. Style: cinematic noir, 
teal-and-orange grading, shallow depth of field, film grain. 
9:16 aspect ratio. No text. No cuts. No music.

---
## Prompt 2/3
[Skill: 01-cinematic | Tom: Cinematográfico Premium]

Extreme macro commercial shot of a woman's hands pouring dark coffee 
in slow motion into a white ceramic cup. Individual coffee droplets 
suspended mid-fall, steam rising. Camera locked-off static overhead. 
Single warm tungsten backlight from behind, creating rim glow on the 
steam. Dark oak table surface, deep shadows. Style: luxury brand 
commercial, warm amber grading, shallow depth of field, film grain. 
9:16 aspect ratio. No faces. No text. No music.
```

## Veto Conditions

Rejeitar e reescrever se ANY for verdadeiro:
1. Dois movimentos de câmera no mesmo prompt
2. `9:16 aspect ratio` ausente

## Quality Criteria

- [ ] Tom de voz confirmado com usuário antes de escrever
- [ ] Todos os 6 elementos presentes em cada prompt
- [ ] 60–100 palavras por prompt
- [ ] Uma instrução de câmera por prompt
- [ ] `9:16 aspect ratio` em todos os prompts
- [ ] Mínimo 2 constraints por prompt
- [ ] Prompts em inglês
- [ ] Arquivo prompts.md salvo com numeração
