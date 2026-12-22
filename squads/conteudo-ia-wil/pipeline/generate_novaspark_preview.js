const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.resolve(__dirname);
const assetDir = path.join(root, 'output/instagram/assets');
const cropsDir = path.join(assetDir, 'crops');
const htmlPath = path.join(assetDir, 'novaspark-preview-source.html');
const pngPath = path.join(assetDir, 'novaspark-home.png');

fs.mkdirSync(assetDir, { recursive: true });
fs.mkdirSync(cropsDir, { recursive: true });

const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1080px;
      height: 1920px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      color: white;
      background:
        radial-gradient(circle at 20% 24%, rgba(97, 20, 255, 0.32), transparent 26%),
        radial-gradient(circle at 78% 66%, rgba(97, 20, 255, 0.18), transparent 24%),
        linear-gradient(180deg, #06060a 0%, #090910 100%);
      position: relative;
      overflow: hidden;
    }
    .noise {
      position: absolute;
      inset: 0;
      opacity: 0.06;
      background-image:
        linear-gradient(to right, rgba(255,255,255,.06) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255,255,255,.06) 1px, transparent 1px);
      background-size: 34px 34px;
    }
    .phone {
      position: absolute;
      inset: 34px;
      border-radius: 44px;
      border: 1px solid rgba(255,255,255,.08);
      overflow: hidden;
      box-shadow: 0 30px 120px rgba(0,0,0,.5);
      background:
        radial-gradient(circle at 18% 26%, rgba(108, 13, 242, 0.32), transparent 28%),
        radial-gradient(circle at 75% 70%, rgba(108, 13, 242, 0.16), transparent 25%),
        linear-gradient(180deg, #050507 0%, #0a0a0f 100%);
    }
    .status {
      height: 46px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 26px;
      font-size: 14px;
      color: rgba(255,255,255,.86);
    }
    .nav {
      height: 92px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 34px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      font-size: 24px;
    }
    .logo {
      width: 30px;
      height: 30px;
      border-radius: 8px;
      background: #6c0df2;
      display: grid;
      place-items: center;
      box-shadow: 0 0 22px rgba(108,13,242,.5);
      font-size: 16px;
    }
    .menu {
      width: 38px;
      height: 38px;
      border-radius: 999px;
      background: rgba(255,255,255,.05);
      display: grid;
      place-items: center;
      font-size: 18px;
    }
    .hero {
      padding: 42px 44px 0 44px;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 10px 14px;
      border: 1px solid rgba(255,255,255,.1);
      border-radius: 999px;
      background: rgba(255,255,255,.04);
      color: #ddddec;
      font-size: 12px;
      letter-spacing: .12em;
      text-transform: uppercase;
    }
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 999px;
      background: #6c0df2;
      box-shadow: 0 0 18px rgba(108,13,242,.75);
    }
    h1 {
      margin-top: 30px;
      font-size: 92px;
      line-height: .94;
      letter-spacing: -4px;
      font-weight: 900;
    }
    .gradient {
      background: linear-gradient(90deg, #ffffff 0%, #d1d1dc 54%, #7c3aed 100%);
      -webkit-background-clip: text;
      color: transparent;
    }
    p {
      margin-top: 26px;
      font-size: 28px;
      line-height: 1.42;
      color: #a8a8b3;
      max-width: 860px;
    }
    .cta {
      display: flex;
      gap: 14px;
      margin-top: 28px;
    }
    .primary, .secondary {
      padding: 16px 22px;
      border-radius: 12px;
      font-size: 18px;
      font-weight: 800;
    }
    .primary {
      background: #6c0df2;
      box-shadow: 0 0 24px rgba(108,13,242,.35);
    }
    .secondary {
      background: rgba(255,255,255,.05);
      border: 1px solid rgba(255,255,255,.08);
      color: #d6d6e0;
    }
    .panel {
      margin: 38px 34px 0 34px;
      border-radius: 28px;
      border: 1px solid rgba(255,255,255,.1);
      background: linear-gradient(180deg, rgba(255,255,255,.08), rgba(255,255,255,.03));
      padding: 18px;
      box-shadow: 0 24px 60px rgba(0,0,0,.32);
    }
    .panel-inner {
      border-radius: 22px;
      min-height: 520px;
      padding: 22px;
      background:
        radial-gradient(circle at top right, rgba(108,13,242,.24), transparent 36%),
        linear-gradient(180deg, #0d0d14 0%, #141421 100%);
      border: 1px solid rgba(255,255,255,.06);
    }
    .panel-title {
      font-size: 22px;
      font-weight: 700;
      margin-bottom: 18px;
    }
    .chart {
      height: 220px;
      border-radius: 18px;
      background: linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,.02));
      position: relative;
      overflow: hidden;
    }
    .chart::before {
      content: '';
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(to right, rgba(255,255,255,.05) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255,255,255,.05) 1px, transparent 1px);
      background-size: 32px 32px;
    }
    .curve {
      position: absolute;
      left: 24px;
      right: 24px;
      bottom: 30px;
      height: 124px;
      border-bottom: 4px solid #7c3aed;
      border-right: 4px solid transparent;
      border-radius: 0 0 140px 0;
      transform: skewX(-28deg);
      box-shadow: 0 0 24px rgba(124,58,237,.45);
    }
    .stats {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
      margin-top: 16px;
    }
    .stat {
      border-radius: 16px;
      background: rgba(255,255,255,.05);
      border: 1px solid rgba(255,255,255,.06);
      padding: 18px;
    }
    .stat strong {
      display: block;
      font-size: 34px;
      margin-bottom: 6px;
    }
    .stat span {
      font-size: 14px;
      color: #aaaab6;
    }
  </style>
</head>
<body>
  <div class="noise"></div>
  <div class="phone">
    <div class="status"><span>9:41</span><span>5G 100%</span></div>
    <div class="nav">
      <div class="brand"><div class="logo">✦</div><div>NovaSpark</div></div>
      <div class="menu">≡</div>
    </div>
    <div class="hero">
      <div class="badge"><div class="dot"></div><span>A Nova Era da Prospecção B2B</span></div>
      <h1>DOMINE<br>O MERCADO<br><span class="gradient">COM DADOS</span></h1>
      <p>Descubra leads qualificados, analise regiões com inteligência demográfica e automatize a conversa via WhatsApp usando Inteligência Artificial treinada para vender.</p>
      <div class="cta">
        <div class="primary">Vire Spark</div>
        <div class="secondary">Demo</div>
      </div>
    </div>
    <div class="panel">
      <div class="panel-inner">
        <div class="panel-title">Pipeline de Prospecção Inteligente</div>
        <div class="chart"><div class="curve"></div></div>
        <div class="stats">
          <div class="stat"><strong>+42%</strong><span>Conversão estimada</span></div>
          <div class="stat"><strong>24/7</strong><span>Operação ativa</span></div>
          <div class="stat"><strong>3x</strong><span>Mais velocidade</span></div>
          <div class="stat"><strong>IA</strong><span>WhatsApp automatizado</span></div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;

fs.writeFileSync(htmlPath, html);
execFileSync('/usr/bin/qlmanage', ['-t', '-s', '1080', '-o', assetDir, htmlPath], { stdio: 'ignore' });
const generated = path.join(assetDir, `${path.basename(htmlPath)}.png`);
if (fs.existsSync(generated)) fs.renameSync(generated, pngPath);

execFileSync('ffmpeg', ['-y', '-i', pngPath, '-vf', 'crop=560:940:260:70', '-frames:v', '1', path.join(cropsDir, 'novaspark-hero-crop.png')], { stdio: 'ignore' });
execFileSync('ffmpeg', ['-y', '-i', pngPath, '-vf', 'crop=420:620:330:390', '-frames:v', '1', path.join(cropsDir, 'novaspark-panel-crop.png')], { stdio: 'ignore' });
execFileSync('ffmpeg', ['-y', '-i', pngPath, '-vf', 'crop=860:360:110:150', '-frames:v', '1', path.join(cropsDir, 'novaspark-headline-crop.png')], { stdio: 'ignore' });

console.log('novaspark-mobile-preview-ready');
