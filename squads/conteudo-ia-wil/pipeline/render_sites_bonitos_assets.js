const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.resolve(__dirname);
const handle = '@wil';

const dirs = {
  igSlides: path.join(root, 'output/instagram/slides'),
  igImages: path.join(root, 'output/instagram/images'),
  ytSlides: path.join(root, 'output/youtube/slides'),
  ytImages: path.join(root, 'output/youtube/images'),
  assetDir: path.join(root, 'output/instagram/assets'),
};

for (const dir of Object.values(dirs)) fs.mkdirSync(dir, { recursive: true });

function dataUri(file) {
  return `data:image/png;base64,${fs.readFileSync(file).toString('base64')}`;
}

const imgMobile = dataUri(path.join(dirs.assetDir, 'novaspark-home.png'));

const palette = {
  paper: '#fffaf5',
  paperAlt: '#fff7ed',
  ink: '#18181b',
  text: '#3f3f46',
  border: '#fed7aa',
  orange: '#f97316',
  orangeDeep: '#ea580c',
  orangeSoft: '#fdba74',
};

const slides = [
  {
    file: 'slide-1.html',
    png: 'slide-1.png',
    variant: 'cover',
    title: 'Criar um site e dificil, demorado ou caro demais?',
    image: imgMobile,
  },
  {
    file: 'slide-2.html',
    png: 'slide-2.png',
    variant: 'problem-cards',
    title: 'Agora um site bonito pode nascer de 1 prompt.',
    body: 'Voce descreve o que quer. O Stitch do Google cuida do design. O Claude Code transforma isso em site funcional. O foco aqui nao e trabalhar mais. E colocar uma pagina bonita no ar em minutos.',
  },
  {
    file: 'slide-3.html',
    png: 'slide-3.png',
    variant: 'split-image-right',
    title: 'O Stitch faz o design do site.',
    body: 'Voce passa um prompt com o estilo, a estrutura e a ideia da pagina. O Stitch organiza a direcao visual, propõe layout e ja entrega uma base muito mais bonita do que começar do zero.',
    image: imgMobile,
  },
  {
    file: 'slide-4.html',
    png: 'slide-4.png',
    variant: 'accent-feature',
    title: 'Resultado: visual moderno sem voce desenhar nada.',
    body: 'Em vez de abrir Figma, escolher fonte, pensar grid e testar composicao, voce so descreve o que quer. A IA monta a aparencia do site para voce.',
  },
  {
    file: 'slide-5.html',
    png: 'slide-5.png',
    variant: 'split-image-left',
    title: 'Depois o Claude Code desenvolve tudo.',
    body: 'Com o design resolvido, o Claude Code pega essa direcao e constroi a pagina. Nao e voce fazendo o trabalho inteiro. E voce guiando a IA para ela montar o site por voce.',
    image: imgMobile,
  },
  {
    file: 'slide-6.html',
    png: 'slide-6.png',
    variant: 'proof',
    title: 'E sim, da para sair com cara de site premium.',
    body: 'Usei a NovaSpark como referencia visual porque ela mostra exatamente o tipo de acabamento que chama atencao: tela limpa, impacto forte e aparencia de produto serio.',
    image: imgMobile,
  },
  {
    file: 'slide-7.html',
    png: 'slide-7.png',
    variant: 'usage',
    title: 'Melhor uso: landing page bonita em minutos.',
    body: 'Esse fluxo brilha quando voce quer subir pagina de campanha, validar oferta, criar pagina de espera ou colocar um produto no ar rapido com aparencia profissional.',
  },
  {
    file: 'slide-8.html',
    png: 'slide-8.png',
    variant: 'accent-summary',
    title: 'Resumo: 1 prompt. Design com Stitch. Site com Claude Code.',
    body: 'O foco e esse: site bonito, feito em minutos usando IA, sem voce precisar fazer tudo na mao.',
  },
  {
    file: 'slide-9.html',
    png: 'slide-9.png',
    variant: 'cta',
    title: 'Quer que eu mostre esse fluxo na pratica?',
    body: 'Salva esse post e comenta SITE que eu monto o passo a passo completo com Stitch + Claude Code.',
  },
];

const xSlides = [
  { file: 'slide-x-1.html', png: 'slide-x-1.png', variant: 'x-cover', title: 'Site e dificil ou caro demais?', image: imgMobile },
  { file: 'slide-x-2.html', png: 'slide-x-2.png', variant: 'x-card', title: '1 prompt e o Stitch desenha', body: 'Voce descreve a ideia e a IA monta o visual', image: imgMobile },
  { file: 'slide-x-3.html', png: 'slide-x-3.png', variant: 'x-card', title: 'Claude Code constroi', body: 'O site sai em minutos sem voce fazer tudo', image: imgMobile },
  { file: 'slide-x-4.html', png: 'slide-x-4.png', variant: 'x-cta', title: 'Quer o passo a passo?', body: 'Comenta SITE e eu mostro o fluxo completo', image: imgMobile },
];

const ytCta = {
  file: 'slide-yt-cta.html',
  png: 'slide-yt-cta.png',
  variant: 'x-cta',
  title: 'Quer o passo a passo?',
  body: 'Comenta aqui embaixo · Se inscreve · Ativa o sininho · Compartilha',
  image: imgMobile,
};

function esc(text) {
  return (text || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function baseCss() {
  return `
    *{box-sizing:border-box;margin:0;padding:0}
    body{
      width:1080px;height:1080px;overflow:hidden;position:relative;
      font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;
      background:${palette.paper};color:${palette.ink};
    }
    .bg-grid{
      position:absolute;inset:0;pointer-events:none;opacity:.32;
      background-image:
        linear-gradient(to right, rgba(249,115,22,.07) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(249,115,22,.07) 1px, transparent 1px);
      background-size:40px 40px;
    }
    .glow-a,.glow-b{
      position:absolute;border-radius:999px;filter:blur(90px);pointer-events:none;
    }
    .glow-a{width:420px;height:420px;left:-120px;top:-80px;background:rgba(249,115,22,.16)}
    .glow-b{width:360px;height:360px;right:-120px;bottom:-60px;background:rgba(251,146,60,.16)}
    .frame{
      position:relative;width:100%;height:100%;padding:74px;
      display:flex;flex-direction:column;justify-content:space-between;
    }
    .eyebrow{
      display:inline-flex;align-items:center;gap:10px;
      padding:10px 14px;border:1px solid ${palette.border};border-radius:999px;
      color:${palette.orangeDeep};font-size:14px;font-weight:700;background:rgba(255,255,255,.74);
      width:max-content;
    }
    .dot{width:10px;height:10px;border-radius:999px;background:${palette.orange};box-shadow:0 0 20px rgba(249,115,22,.45)}
    .title{
      font-size:74px;line-height:.98;letter-spacing:-3.2px;font-weight:900;max-width:620px;
    }
    .body{
      margin-top:22px;max-width:520px;font-size:28px;line-height:1.4;color:${palette.text};font-weight:500;
    }
    .accent{color:${palette.orangeDeep}}
    .footer{
      display:flex;justify-content:space-between;align-items:center;
      color:#a1a1aa;font-size:18px;font-weight:700;
    }
    .card{
      background:rgba(255,255,255,.72);border:1px solid ${palette.border};border-radius:32px;
      box-shadow:0 18px 60px rgba(249,115,22,.08);
    }
    .img-card{
      overflow:hidden;background-size:contain;background-position:center;background-repeat:no-repeat;background-color:#0b0b10;
    }
    .mini{
      font-size:18px;line-height:1.25;color:${palette.text}
    }
  `;
}

function shell(content, extraCss = '') {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>${baseCss()}${extraCss}</style></head><body><div class="bg-grid"></div><div class="glow-a"></div><div class="glow-b"></div>${content}</body></html>`;
}

function renderSlide(slide, index, total) {
  if (slide.variant === 'cover') {
    return shell(`
      <div class="frame">
        <div style="display:flex;gap:42px;align-items:stretch;height:100%">
          <div style="flex:.92;display:flex;flex-direction:column;justify-content:center">
            <div class="eyebrow"><div class="dot"></div><span>Stitch + Claude Code</span></div>
            <div class="title" style="margin-top:26px;max-width:520px">${esc(slide.title).replace('dificil, demorado ou caro demais?', '<span class="accent">dificil, demorado</span><br>ou <span class="accent">caro demais</span>?')}</div>
            <div class="body" style="max-width:470px">Agora da para construir paginas bonitas com visual moderno sem depender do processo inteiro do jeito antigo.</div>
          </div>
          <div class="card img-card" style="flex:1.08;background-image:url('${slide.image}');padding:20px"></div>
        </div>
        <div class="footer"><div>${handle}</div><div>${index}/${total}</div></div>
      </div>
    `);
  }

  if (slide.variant === 'problem-cards') {
    return shell(`
      <div class="frame">
        <div>
          <div class="title" style="max-width:780px;font-size:68px">${esc(slide.title)}</div>
          <div class="body" style="max-width:720px">${esc(slide.body)}</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:42px">
            <div class="card" style="padding:26px"><div style="font-size:20px;color:${palette.orangeDeep};font-weight:800">01</div><div style="font-size:34px;line-height:1.05;font-weight:900;margin-top:16px">Voce so escreve o prompt</div><div class="mini" style="margin-top:14px">Nada de comecar do zero no layout.</div></div>
            <div class="card" style="padding:26px"><div style="font-size:20px;color:${palette.orangeDeep};font-weight:800">02</div><div style="font-size:34px;line-height:1.05;font-weight:900;margin-top:16px">O Stitch monta o design</div><div class="mini" style="margin-top:14px">Estrutura, visual e cara moderna.</div></div>
            <div class="card" style="padding:26px"><div style="font-size:20px;color:${palette.orangeDeep};font-weight:800">03</div><div style="font-size:34px;line-height:1.05;font-weight:900;margin-top:16px">O Claude Code constroi</div><div class="mini" style="margin-top:14px">Pagina funcional em minutos.</div></div>
          </div>
        </div>
        <div class="footer"><div>${handle}</div><div>${index}/${total}</div></div>
      </div>
    `);
  }

  if (slide.variant === 'split-image-right') {
    return shell(`
      <div class="frame">
        <div style="display:flex;gap:28px;align-items:stretch;height:100%">
          <div style="flex:1.1;display:flex;flex-direction:column;justify-content:center">
            <div class="title" style="font-size:64px;max-width:560px">${esc(slide.title).replace('visual', '<span class="accent">visual</span>').replace('desenvolvimento', '<span class="accent">desenvolvimento</span>')}</div>
            <div class="body">${esc(slide.body)}</div>
          </div>
          <div class="card img-card" style="flex:1;background-image:url('${slide.image}')"></div>
        </div>
        <div class="footer"><div>${handle}</div><div>${index}/${total}</div></div>
      </div>
    `);
  }

  if (slide.variant === 'accent-feature') {
    return shell(`
      <div class="frame" style="background:linear-gradient(135deg, ${palette.orange} 0%, ${palette.orangeDeep} 100%);color:white">
        <div>
          <div class="eyebrow" style="background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.2);color:white"><div class="dot" style="background:white;box-shadow:none"></div><span>Design Direction</span></div>
          <div class="title" style="margin-top:26px;max-width:760px">${esc(slide.title)}</div>
          <div class="body" style="color:#fff7ed;max-width:740px">${esc(slide.body)}</div>
        </div>
        <div class="card" style="padding:28px;background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.18)">
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px">
            <div style="padding:18px;border-radius:22px;background:rgba(255,255,255,.14)"><div style="font-size:18px;font-weight:700">Estrutura</div><div class="mini" style="color:#ffedd5;margin-top:10px">hero, secoes e fluxo</div></div>
            <div style="padding:18px;border-radius:22px;background:rgba(255,255,255,.14)"><div style="font-size:18px;font-weight:700">Hierarquia</div><div class="mini" style="color:#ffedd5;margin-top:10px">texto, ritmo e contraste</div></div>
            <div style="padding:18px;border-radius:22px;background:rgba(255,255,255,.14)"><div style="font-size:18px;font-weight:700">Variacoes</div><div class="mini" style="color:#ffedd5;margin-top:10px">opcoes mais rapido</div></div>
          </div>
        </div>
        <div class="footer" style="color:#ffedd5"><div>${handle}</div><div>${index}/${total}</div></div>
      </div>
    `);
  }

  if (slide.variant === 'split-image-left') {
    return shell(`
      <div class="frame">
        <div style="display:flex;gap:28px;align-items:stretch;height:100%">
          <div class="card img-card" style="flex:.9;background-image:url('${slide.image}')"></div>
          <div style="flex:1.05;display:flex;flex-direction:column;justify-content:center">
            <div class="title" style="font-size:64px;max-width:560px">${esc(slide.title).replace('Claude Code', '<span class="accent">Claude Code</span>')}</div>
            <div class="body">${esc(slide.body)}</div>
          </div>
        </div>
        <div class="footer"><div>${handle}</div><div>${index}/${total}</div></div>
      </div>
    `);
  }

  if (slide.variant === 'proof') {
    return shell(`
      <div class="frame">
        <div>
          <div class="title" style="max-width:700px;font-size:68px">${esc(slide.title)}</div>
          <div class="body" style="max-width:700px">${esc(slide.body)}</div>
        </div>
        <div class="card" style="display:grid;grid-template-columns:1.08fr .92fr;gap:20px;padding:20px">
          <div class="img-card" style="height:330px;border-radius:24px;background-image:url('${slide.image}')"></div>
          <div style="display:flex;flex-direction:column;gap:16px">
            <div class="card" style="padding:22px;height:100%"><div style="font-size:18px;color:${palette.orangeDeep};font-weight:800">O que chama atencao</div><div class="mini" style="margin-top:16px">Tipografia grande<br><br>Contraste forte<br><br>Interface limpa<br><br>Blocos com cara de produto</div></div>
          </div>
        </div>
        <div class="footer"><div>${handle}</div><div>${index}/${total}</div></div>
      </div>
    `);
  }

  if (slide.variant === 'usage') {
    return shell(`
      <div class="frame">
        <div>
          <div class="title" style="max-width:700px;font-size:68px">${esc(slide.title)}</div>
          <div class="body" style="max-width:760px">${esc(slide.body)}</div>
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:18px;margin-top:38px">
            <div class="card" style="padding:24px"><div style="font-size:20px;font-weight:800;color:${palette.orangeDeep}">Melhor encaixe</div><div class="mini" style="margin-top:14px">Landing page<br>Pagina de campanha<br>Pagina de espera</div></div>
            <div class="card" style="padding:24px"><div style="font-size:20px;font-weight:800;color:${palette.orangeDeep}">Maior ganho</div><div class="mini" style="margin-top:14px">Validar oferta rapido<br>Subir pagina sem travar<br>Chegar em nivel visual melhor</div></div>
          </div>
        </div>
        <div class="footer"><div>${handle}</div><div>${index}/${total}</div></div>
      </div>
    `);
  }

  if (slide.variant === 'accent-summary') {
    return shell(`
      <div class="frame" style="background:linear-gradient(135deg, ${palette.orange} 0%, ${palette.orangeDeep} 100%);color:white">
        <div>
          <div class="title" style="max-width:760px">${esc(slide.title).replace('Clareza', '<span style="color:#fff7ed">Clareza</span>')}</div>
          <div class="body" style="color:#fff7ed;max-width:760px">${esc(slide.body)}</div>
        </div>
        <div class="card" style="padding:22px;background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.18)">
          <div style="display:flex;gap:18px;align-items:center">
            <div style="flex:1;padding:18px;border-radius:22px;background:rgba(255,255,255,.14)"><div style="font-size:18px;font-weight:800">Visual</div><div class="mini" style="color:#ffedd5;margin-top:8px">chama atencao</div></div>
            <div style="flex:1;padding:18px;border-radius:22px;background:rgba(255,255,255,.14)"><div style="font-size:18px;font-weight:800">Oferta</div><div class="mini" style="color:#ffedd5;margin-top:8px">convence</div></div>
            <div style="flex:1;padding:18px;border-radius:22px;background:rgba(255,255,255,.14)"><div style="font-size:18px;font-weight:800">Execucao</div><div class="mini" style="color:#ffedd5;margin-top:8px">vai pro ar</div></div>
          </div>
        </div>
        <div class="footer" style="color:#ffedd5"><div>${handle}</div><div>${index}/${total}</div></div>
      </div>
    `);
  }

  if (slide.variant === 'cta') {
    return shell(`
      <div class="frame">
        <div style="display:flex;gap:26px;align-items:stretch;height:100%">
          <div style="flex:1.02;display:flex;flex-direction:column;justify-content:center">
            <div class="title" style="max-width:560px">${esc(slide.title)}</div>
            <div class="body" style="max-width:520px">${esc(slide.body)}</div>
            <div class="card" style="margin-top:28px;padding:18px 22px;width:max-content;background:${palette.orange};border-color:${palette.orange};color:white;font-size:24px;font-weight:900">Comenta SITE</div>
          </div>
          <div class="card img-card" style="flex:.95;background-image:url('${imgMobile}')"></div>
        </div>
        <div class="footer"><div>${handle}</div><div>${index}/${total}</div></div>
      </div>
    `);
  }

  if (slide.variant === 'x-cover') {
    return shell(`
      <div class="frame" style="padding:66px">
        <div style="display:flex;flex-direction:column;justify-content:space-between;height:100%">
          <div class="card img-card" style="height:500px;background-image:url('${slide.image}')"></div>
          <div>
            <div class="title" style="font-size:76px;max-width:860px">${esc(slide.title).replace('dificil', '<span class="accent">dificil</span>').replace('caro', '<span class="accent">caro</span>')}</div>
          </div>
          <div class="footer"><div>${handle}</div><div>X</div></div>
        </div>
      </div>
    `);
  }

  if (slide.variant === 'x-card') {
    return shell(`
      <div class="frame" style="padding:66px">
        <div style="display:flex;flex-direction:column;justify-content:space-between;height:100%">
          <div class="card img-card" style="height:360px;background-image:url('${slide.image}')"></div>
          <div class="card" style="padding:28px">
            <div class="title" style="font-size:70px;max-width:900px">${esc(slide.title)}</div>
            <div class="body" style="max-width:760px">${esc(slide.body)}</div>
          </div>
          <div class="footer"><div>${handle}</div><div>X</div></div>
        </div>
      </div>
    `);
  }

  if (slide.variant === 'x-cta') {
    return shell(`
      <div class="frame" style="background:linear-gradient(135deg, ${palette.orange} 0%, ${palette.orangeDeep} 100%);color:white;padding:66px">
        <div style="display:flex;flex-direction:column;justify-content:space-between;height:100%">
          <div class="card img-card" style="height:320px;background-image:url('${slide.image}');border-color:rgba(255,255,255,.18)"></div>
          <div>
            <div class="title" style="font-size:76px;max-width:860px">${esc(slide.title)}</div>
            <div class="body" style="color:#fff7ed;max-width:760px">${esc(slide.body)}</div>
          </div>
          <div class="footer" style="color:#ffedd5"><div>${handle}</div><div>X</div></div>
        </div>
      </div>
    `);
  }

  throw new Error(`Unknown variant: ${slide.variant}`);
}

function writeAndRender(htmlPath, pngPath, html) {
  fs.writeFileSync(htmlPath, html);
  const outDir = path.dirname(pngPath);
  execFileSync('/usr/bin/qlmanage', ['-t', '-s', '1080', '-o', outDir, htmlPath], { stdio: 'ignore' });
  const generated = path.join(outDir, `${path.basename(htmlPath)}.png`);
  if (fs.existsSync(generated)) fs.renameSync(generated, pngPath);
}

slides.forEach((slide, i) => {
  writeAndRender(path.join(dirs.igSlides, slide.file), path.join(dirs.igImages, slide.png), renderSlide(slide, i + 1, slides.length));
});

xSlides.forEach((slide, i) => {
  writeAndRender(path.join(dirs.igSlides, slide.file), path.join(dirs.igImages, slide.png), renderSlide(slide, i + 1, xSlides.length));
});

writeAndRender(path.join(dirs.ytSlides, ytCta.file), path.join(dirs.ytImages, ytCta.png), renderSlide(ytCta, 4, 4));

for (let i = 1; i <= 3; i += 1) {
  fs.copyFileSync(path.join(dirs.igImages, `slide-x-${i}.png`), path.join(dirs.ytImages, `slide-yt-${i}.png`));
}

function kb(file) {
  return Math.round(fs.statSync(file).size / 1024);
}

const igList = slides.map((slide) => `- ${slide.png} — ${kb(path.join(dirs.igImages, slide.png))} KB`).join('\n');
const xList = xSlides.map((slide) => `- ${slide.png} — ${kb(path.join(dirs.igImages, slide.png))} KB`).join('\n');
const ytList = ['slide-yt-1.png', 'slide-yt-2.png', 'slide-yt-3.png', 'slide-yt-cta.png']
  .map((file) => `- ${file} — ${kb(path.join(dirs.ytImages, file))} KB`)
  .join('\n');

const report = `# Relatorio de Exportacao\n\n## Instagram\n${igList}\n\n## X\n${xList}\n\n## YouTube\n${ytList}\n\n## Instrucoes de publicacao\n- Ordem do carrossel: slide-1.png ate slide-9.png\n- Ordem do X: slide-x-1.png ate slide-x-4.png\n- Ordem do YouTube: slide-yt-1.png, slide-yt-2.png, slide-yt-3.png, slide-yt-cta.png\n- Caption base: usar o arquivo carrossel-sites-bonitos-stitch-claude-code.md\n`;

fs.writeFileSync(path.join(dirs.igImages, 'export-report.md'), report);
console.log('render-complete');
