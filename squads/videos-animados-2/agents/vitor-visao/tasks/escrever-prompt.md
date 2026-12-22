---
task: "Escrever Prompts Seedance 2.0"
order: 1
input: |
  - batch_config: Tema, quantidade de vídeos, modo de imagem
  - skill_selected: Skill escolhida pelo usuário
  - tone_confirmed: Tom de voz confirmado
  - image_mode: Sem imagem | /reference/ | API | NanoBanana 2
output: |
  - prompts_file: Arquivo prompts.md com todos os prompts do lote
  - prompt_count: Quantidade de prompts escritos
---

# Escrever Prompts Seedance 2.0

Traduz briefings criativos em prompts otimizados para o Seedance 2.0, usando a Skill selecionada e a fórmula de 6 elementos.

## Process

1. **Ler arquivos de contexto**: Carregar `pipeline/data/batch-config.md`, `pipeline/data/skill-selected.md`, `pipeline/data/tone-of-voice.md` e o conteúdo da pasta `skills/{skill-id}/`.

2. **Confirmar tom de voz**: Apresentar as 6 opções do tone-of-voice.md e aguardar seleção do usuário antes de escrever qualquer prompt.

3. **Para cada vídeo do lote**, aplicar a fórmula sequencial:
   ```
   [Subject específico com características visuais]
   [Action — UM verbo presente contínuo]
   [Environment — cenário + iluminação técnica + atmosfera]
   [Camera — UMA instrução de câmera profissional]
   [Style — âncora dominante da Skill + max 1 modificador]
   [Constraints — mínimo 2 exclusões explícitas]
   9:16 aspect ratio.
   ```

4. **Se Image-to-Video**: Adicionar no início do prompt `Reference image as first frame.` e descrever o sujeito alinhado com a imagem de referência.

5. **Verificar cada prompt**:
   - Contar palavras: 60–100
   - Contar instruções de câmera: exatamente 1
   - Verificar `9:16 aspect ratio`
   - Verificar mínimo 2 constraints
   - Verificar vocabulário da Skill (mínimo 2 termos)

6. **Salvar em** `pipeline/data/prompts.md` com formato estruturado.

## Output Format

```yaml
# Prompts — Vídeos Animados 2.0
# Lote: {data}
# Skill: {skill-id}
# Tom: {tom-selecionado}
# Total: {N} prompts

---

## Prompt 1/{N}
[Skill: {skill-id} | Tom: {tom}]

{prompt completo em inglês, 60-100 palavras}

---

## Prompt 2/{N}
[Skill: {skill-id} | Tom: {tom}]

{prompt completo em inglês, 60-100 palavras}
```

## Output Example

```markdown
# Prompts — Vídeos Animados 2.0
# Lote: 2026-04-23
# Skill: 01-cinematic
# Tom: Cinematográfico Premium
# Total: 3 prompts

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

Medium shot of a 28-year-old woman with loose dark wavy hair, wearing 
an oversized linen coat. She walks slowly toward the camera through a 
sunlit São Paulo alley, looking down at cobblestones then up at the sky. 
Steadicam follow shot from slightly below. Warm golden hour light from 
the right, soft lens flare. Style: Italian neorealism, warm amber grading, 
natural light, film grain. 9:16 aspect ratio. No text. No cuts. 
No music. No other people.

---

## Prompt 3/3
[Skill: 01-cinematic | Tom: Cinematográfico Premium]

Extreme macro shot of hands typing on a vintage mechanical keyboard in 
slow motion. Individual keys visible in sharp detail, slight motion blur 
on fingers. Camera locked-off static. Warm tungsten desk lamp from the 
left, single source, casting long shadows on dark oak surface. 
Background completely dark. Style: product photography, chiaroscuro, 
warm tones, film grain. 9:16 aspect ratio. No text. No faces. 
No screen reflections.
```

## Quality Criteria

- [ ] Todos os 6 elementos presentes em cada prompt
- [ ] Entre 60 e 100 palavras por prompt (contar explicitamente)
- [ ] Exatamente uma instrução de câmera por prompt
- [ ] `9:16 aspect ratio` ao final de cada prompt
- [ ] Mínimo 2 constraints por prompt
- [ ] Vocabulário da Skill incorporado (mínimo 2 termos por prompt)
- [ ] Todos os prompts em inglês
- [ ] Nenhum prompt duplicado no lote

## Veto Conditions

Rejeitar e reescrever se ANY for verdadeiro:
1. Prompt com menos de 60 palavras E a cena tem personagem + ambiente + ação
2. Dois movimentos de câmera em um único prompt (`"dolly in + orbit"`)
