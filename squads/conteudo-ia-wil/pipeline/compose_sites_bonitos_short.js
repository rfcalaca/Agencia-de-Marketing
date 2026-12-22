const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.resolve(__dirname);
const ytRoot = path.join(root, 'output/youtube');
const ytImages = path.join(ytRoot, 'images');
const verticalDir = path.join(ytRoot, 'slides_vertical');
const musicFile = path.join(root, 'assets/music/Yarin Primak - NO CAP - Short version.mp3');
const outputBase = path.join(ytRoot, 'short-sites-bonitos-stitch-claude-code');

fs.mkdirSync(verticalDir, { recursive: true });

const files = ['slide-yt-1.png', 'slide-yt-2.png', 'slide-yt-3.png', 'slide-yt-cta.png'];
const durationPerSlide = 4.5;

for (const file of files) {
  const input = path.join(ytImages, file);
  const output = path.join(verticalDir, file.replace('.png', '-vertical.png'));
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-i',
      input,
      '-vf',
      'scale=1080:1080,pad=1080:1920:0:420:black',
      output,
    ],
    { stdio: 'ignore' }
  );
}

const concatLines = [];
for (const file of files) {
  const vertical = file.replace('.png', '-vertical.png');
  concatLines.push(`file '${path.join(verticalDir, vertical)}'`);
  concatLines.push(`duration ${durationPerSlide}`);
}
concatLines.push(`file '${path.join(verticalDir, files[files.length - 1].replace('.png', '-vertical.png'))}'`);
fs.writeFileSync(path.join(verticalDir, 'concat.txt'), concatLines.join('\n') + '\n');

execFileSync(
  'ffmpeg',
  [
    '-y',
    '-f',
    'concat',
    '-safe',
    '0',
    '-i',
    path.join(verticalDir, 'concat.txt'),
    '-vf',
    'fps=30,format=yuv420p',
    '-c:v',
    'libx264',
    '-preset',
    'medium',
    '-crf',
    '23',
    `${outputBase}-sem-audio.mp4`,
  ],
  { stdio: 'ignore' }
);

execFileSync(
  'ffmpeg',
  [
    '-y',
    '-i',
    `${outputBase}-sem-audio.mp4`,
    '-stream_loop',
    '-1',
    '-i',
    musicFile,
    '-filter_complex',
    '[1:a]aformat=sample_fmts=fltp:sample_rates=44100:channel_layouts=stereo,volume=1.8,loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=out:st=19:d=3[a]',
    '-map',
    '0:v',
    '-map',
    '[a]',
    '-c:v',
    'copy',
    '-c:a',
    'aac',
    '-b:a',
    '192k',
    '-shortest',
    `${outputBase}.mp4`,
  ],
  { stdio: 'ignore' }
);

const probe = execFileSync(
  'ffprobe',
  [
    '-v',
    'quiet',
    '-print_format',
    'json',
    '-show_streams',
    `${outputBase}.mp4`,
  ],
  { encoding: 'utf8' }
);

const sizeMb = (fs.statSync(`${outputBase}.mp4`).size / (1024 * 1024)).toFixed(2);
const report = `# Relatorio de Composicao — Sites bonitos com Stitch + Claude Code
Data: 2026-04-02

## Configuracao
- Slides utilizados: 4
- Estilo de transicao: corte seco
- Justificativa do estilo: o tema e tutorial direto, entao ritmo limpo e objetivo funciona melhor
- Duracao por slide: ${durationPerSlide}s
- Duracao total: ~18s
- Musica: Yarin Primak - NO CAP - Short version.mp3

## Output
- Arquivo: pipeline/output/youtube/short-sites-bonitos-stitch-claude-code.mp4
- Tamanho: ${sizeMb} MB

## Validacao ffprobe
\`\`\`json
${probe}
\`\`\`
`;

fs.writeFileSync(path.join(ytRoot, 'video-export-report.md'), report);
console.log('video-complete');
