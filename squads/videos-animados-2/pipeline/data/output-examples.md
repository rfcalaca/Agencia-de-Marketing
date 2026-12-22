# Output Examples — Vídeos Animados 2.0

## Exemplo 1: Prompt Cinematic (Skill 01-cinematic)

**Briefing:** Cena de abertura dramática, personagem em ambiente urbano noturno

```
Extreme close-up of a 32-year-old man's face, sharp jawline, short dark 
hair, wearing a black turtleneck. He stares directly at the camera — 
expression intense, unreadable. Slow dolly in. Environment: rain-soaked 
Tokyo alley at midnight, distant neon reflections on wet pavement, thin 
fog. Rim light from the right, cold blue temperature. Style: cinematic 
noir, teal-and-orange grading, shallow depth of field, film grain. 
9:16 aspect ratio. No text. No cuts. No music.
```

**Por que funciona:** Sujeito com 6 características visuais, ação singular (stare), ambiente técnico completo, dolly in como câmera única, noir como âncora dominante, constraints explícitas, 87 palavras.

---

## Exemplo 2: Prompt Social Hook (Skill 11-social-hook)

**Briefing:** Hook de vídeo UGC para produto SaaS, tom autêntico

```
Handheld medium shot of a 26-year-old Brazilian woman with loose dark 
hair, wearing an oversized gray hoodie. She looks at her phone screen, 
eyebrows raised in surprise, then looks directly at camera — unposed, 
genuine reaction. Natural window light from left, warm morning temperature, 
soft diffused. Environment: blurred home office background, plants visible. 
Style: iPhone front-camera, candid UGC aesthetic, no color grading, 
authentic. 9:16 aspect ratio. No music. Ambient sound only.
```

**Por que funciona:** Identidade bloqueada (26 anos, cabelo, roupa), micro-sequência narrativa (olhar telefone → surpresa → câmera), câmera handheld alinhada ao estilo, iluminação matinal especificada, UGC como âncora.

---

## Exemplo 3: Prompt Ecommerce Ad (Skill 07-ecommerce-ad)

**Briefing:** Produto de beleza, close-up da embalagem com movimento suave

```
Extreme macro commercial shot. A sleek white serum bottle with gold cap 
sits on a white marble surface with subtle grey veining. Slow 180-degree 
orbit around the product. Single-source backlight from upper right, 
creating a warm specular highlight on the glass. Tiny condensation droplets 
on the bottle surface. Style: luxury beauty commercial, clean white 
aesthetic, soft diffused fill light, premium product photography. 
9:16 vertical format. No hands. No text. No background elements.
```

**Por que funciona:** Produto ultra-específico (branco, dourado, mármore), orbit como câmera única, luz única direcional com especular descrito, estética de beauty commercial, constraints de mãos e texto, formato vertical.

---

## Exemplo 4: SESSION-RESUME.md preenchido

```markdown
# Session Resume — Video
## Model: Seedance 2.0 Fast
## URL: higgsfield.ai/create/video/
## Skill: 11-social-hook
## Settings
- Aspect ratio: 9:16
- Duration: 8s
- Resolution: 720p
- Reference image: OFF

## Progress
| # | Prompt Description          | Ref Image        | Status    |
|---|-----------------------------|------------------|-----------|
| 1 | Woman surprised at phone    | none             | ✅ Done   |
| 2 | Man walking in neon alley   | none             | ✅ Done   |
| 3 | Product serum orbit shot    | reference/01.png | ⏳ Pending|
| 4 | Coffee pour macro slow-mo   | none             | ⏳ Pending|

## Next: #3
## Last known state: Browser open, on video page, settings confirmed.
## Output folder: squads/videos-animados-2/output/2026-04-23/
```

---

## Exemplo 5: Relatório de Sessão Completo

```markdown
# Session Report — 2026-04-23
Squad: Vídeos Animados 2.0
Skill: 01-cinematic
Total de vídeos planejados: 4
Total gerados com sucesso: 3
Total com falha: 1

## Resultados
| # | Arquivo              | Status    | Observação                     |
|---|----------------------|-----------|--------------------------------|
| 1 | tokyo-night-01.mp4   | ✅ Ok     | 42MB, gerado em 2min 15s       |
| 2 | office-hook-02.mp4   | ✅ Ok     | 38MB, gerado em 1min 55s       |
| 3 | product-orbit-03.mp4 | ❌ Falhou | Timeout após 8min — regenerar  |
| 4 | coffee-macro-04.mp4  | ✅ Ok     | 45MB, gerado em 2min 40s       |

## Próximos Passos
- Regenerar vídeo #3 na próxima sessão
- Leia SESSION-RESUME.md e continue de onde paramos
```
