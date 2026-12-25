// Frames of the loop SVG (transparent), then MP4 / WebM / GIF. Usage: node render.mjs <work_dir>
import { createRequire } from 'node:module'; import fs from 'node:fs'; import { execFileSync as x } from 'node:child_process';
const { chromium } = createRequire(import.meta.url)('playwright');
const W = process.argv[2], OUT = 'out', LOOP = 5; fs.mkdirSync(W, { recursive: true });
const b = await chromium.launch();
async function frames(name, size, fps, dir) {
  fs.mkdirSync(dir, { recursive: true });
  const p = await b.newPage({ viewport: { width: size, height: size } });
  const svg = fs.readFileSync(`${OUT}/SayTamm_Logo_Loop_${name}.svg`, 'utf8').replace('width="600" height="721"', `height="${Math.round(size * .5)}"`);
  await p.setContent(`<body style="margin:0;height:100vh;display:grid;place-items:center;background:transparent">${svg}</body>`);
  const n = Math.round(LOOP * fps);
  for (let i = 0; i < n; i++) {
    await p.evaluate((t) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = t; }), i / fps * 1000);
    await p.screenshot({ path: `${dir}/${String(i).padStart(4, '0')}.png`, omitBackground: true });
  }
  await p.close(); if (fs.readdirSync(dir).length < n) throw new Error('missing frames ' + dir);
}
const ff = (...a) => x('ffmpeg', ['-y', '-v', 'error', ...a]);
for (const [name, bg] of [['OnDark', '0x09090D'], ['OnLight', '0xFFFFFF']]) {
  const d = `${W}/${name}`, g = `${W}/${name}_gif`;
  await frames(name, 1080, 60, d); await frames(name, 480, 100 / 3, g);
  ff('-f', 'lavfi', '-i', `color=${bg}:s=1080x1080:r=60`, '-stream_loop', '1', '-framerate', '60', '-i', `${d}/%04d.png`, '-filter_complex', '[0][1]overlay=shortest=1:format=auto,format=yuv420p', '-c:v', 'libx264', '-crf', '14', '-preset', 'slow', '-movflags', '+faststart', `${OUT}/SayTamm_Logo_Loop_${name}_1080.mp4`);
  ff('-framerate', '60', '-i', `${d}/%04d.png`, '-c:v', 'libvpx-vp9', '-pix_fmt', 'yuva420p', '-crf', '24', '-b:v', '0', '-auto-alt-ref', '0', `${OUT}/SayTamm_Logo_Loop_${name}_Alpha.webm`);
  ff('-f', 'lavfi', '-i', `color=${bg}:s=480x480:r=100/3`, '-framerate', '100/3', '-i', `${g}/%04d.png`, '-filter_complex', '[0][1]overlay=shortest=1:format=auto,split[a][b];[a]palettegen=max_colors=64[p];[b][p]paletteuse=dither=none:diff_mode=rectangle', '-loop', '0', `${OUT}/SayTamm_Logo_Loop_${name}_480.gif`);
}
await b.close(); console.log('done');
