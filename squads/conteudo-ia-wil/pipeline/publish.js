const fs = require('fs');
const path = require('path');
const FormData = require('form-data');
const fetch = require('node-fetch');

const API_KEY = fs.readFileSync(
  path.join(__dirname, '../../../_opensquad/_memory/upload-post-api-key.txt'), 'utf-8'
).trim();

const BASE = path.join(__dirname, 'output/instagram/images');
const CAPTION_IG = fs.readFileSync(path.join(__dirname, 'output/instagram/carrossel-sites-cinematograficos.md'), 'utf-8')
  .split('## CAPTION')[1]
  .split('## HASHTAGS')[0]
  .trim();

const HASHTAGS = '#claudecode #inteligenciaartificial #agentesia #siteprofissional #empreendedorismo #marketingdigital #negociosdigitais #tecnologiaparanegócios #automacaocomia #iapratica #openclaw #vercel #sitescomia #foundesBR #empreendedorBR';

const CAPTION_FULL = CAPTION_IG + '\n\n' + HASHTAGS;
const CAPTION_LI = CAPTION_IG; // sem hashtags — vão no first_comment
const CAPTION_X = 'Com Claude Code você constrói sites cinematográficos em minutos — veja como funciona\n\nExiste um agente de IA que faz isso em 8 minutos — e eu testei. 🧵';

const USER = 'Instagram';

function getSlides(prefix) {
  return fs.readdirSync(BASE)
    .filter(f => f.match(new RegExp(`^${prefix}-\\d+\\.png$`)))
    .sort((a, b) => {
      const n = s => parseInt(s.match(/(\d+)/)[1]);
      return n(a) - n(b);
    });
}

async function post(endpoint, form, label) {
  console.log(`\n⏳ ${label}...`);
  const res = await fetch(`https://api.upload-post.com/api/${endpoint}`, {
    method: 'POST',
    headers: { 'Authorization': `Apikey ${API_KEY}`, ...form.getHeaders() },
    body: form
  });
  const result = await res.json();
  if (res.status >= 400) {
    console.log(`✗ ${label} — ERRO ${res.status}:`, JSON.stringify(result));
    return { ok: false, status: res.status, result };
  }
  console.log(`✓ ${label} — ${res.status}:`, JSON.stringify(result));
  return { ok: true, status: res.status, result };
}

async function main() {
  const igSlides = getSlides('slide');
  const xSlides = getSlides('slide-x');
  console.log(`IG slides: ${igSlides.join(', ')}`);
  console.log(`X slides:  ${xSlides.join(', ')}`);

  // 1. Instagram + Facebook
  const igFbForm = new FormData();
  igFbForm.append('user', USER);
  igFbForm.append('platform[]', 'instagram');
  igFbForm.append('platform[]', 'facebook');
  igFbForm.append('facebook_user', USER);
  igFbForm.append('instagram_title', CAPTION_FULL);
  igFbForm.append('title', CAPTION_FULL);
  for (const f of igSlides) igFbForm.append('photos[]', fs.createReadStream(path.join(BASE, f)));
  const igFbRes = await post('upload_photos', igFbForm, 'Instagram + Facebook');
  if (!igFbRes.ok) { console.log('Parando — erro no IG/FB'); process.exit(1); }

  // 2. LinkedIn
  const liForm = new FormData();
  liForm.append('user', USER);
  liForm.append('platform[]', 'linkedin');
  liForm.append('linkedin_title', CAPTION_LI);
  liForm.append('title', CAPTION_LI);
  liForm.append('visibility', 'PUBLIC');
  liForm.append('first_comment', HASHTAGS);
  for (const f of igSlides) liForm.append('photos[]', fs.createReadStream(path.join(BASE, f)));
  const liRes = await post('upload_photos', liForm, 'LinkedIn');
  if (!liRes.ok) console.log('⚠️  LinkedIn falhou — continuando...');

  // 3. X (Twitter) — 4 slides específicos
  const xForm = new FormData();
  xForm.append('user', USER);
  xForm.append('platform[]', 'x');
  xForm.append('x_title', CAPTION_X);
  xForm.append('title', CAPTION_X);
  xForm.append('x_long_text_as_post', 'true');
  xForm.append('first_comment', HASHTAGS);
  for (const f of xSlides) xForm.append('photos[]', fs.createReadStream(path.join(BASE, f)));
  const xRes = await post('upload_photos', xForm, 'X (Twitter)');
  if (!xRes.ok) console.log('⚠️  X falhou — continuando...');

  // 4. YouTube Short
  const videoDir = path.join(__dirname, 'output/instagram');
  const videoFile = fs.readdirSync(videoDir).find(f => f.endsWith('.mp4') && !f.includes('sem-audio'));
  if (videoFile) {
    const ytForm = new FormData();
    ytForm.append('user', USER);
    ytForm.append('platform[]', 'youtube');
    ytForm.append('title', 'Site cinematográfico com IA em 8 minutos — Claude Code + OpenClaw');
    ytForm.append('description', CAPTION_LI);
    ytForm.append('youtube_shorts', 'true');
    ytForm.append('video', fs.createReadStream(path.join(videoDir, videoFile)));
    await post('upload_video', ytForm, 'YouTube Short');
  } else {
    console.log('\n⏭  YouTube Short — nenhum .mp4 encontrado, pulado');
  }

  console.log('\n✅ Publicação concluída.');
}

main().catch(err => { console.error('Erro fatal:', err); process.exit(1); });
