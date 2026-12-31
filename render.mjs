import { bundle } from '@remotion/bundler';
import { selectComposition, renderMedia, renderStill, openBrowser } from '@remotion/renderer';
import { resolve } from 'node:path';
import { mkdirSync } from 'node:fs';

const serveUrl = await bundle({ entryPoint: resolve('src/index.tsx') });
const argv = process.argv.slice(2);
const [mode = 'all', ...rest] = argv;
const id = mode === '--test-base' ? 'Antes' : 'Metropia';
const sample = mode === '--test-base' || mode === '--test';
mkdirSync('output', { recursive: true });
const browserExecutable = process.env.CHROME_PATH || null;
const chromiumOptions = { gl: null, enableMultiProcessOnLinux: false };
const puppeteerInstance = await openBrowser('chrome', { browserExecutable, chromiumOptions });
const shared = {
  serveUrl,
  puppeteerInstance,
  browserExecutable,
  chromiumOptions,
  timeoutInMilliseconds: 90000,
};
try {
  const composition = await selectComposition({ ...shared, id });
  const opt = { ...shared, composition };
  if (mode === '--stills') {
    for (const frame of rest.length
      ? rest.map(Number)
      : [
          15, 174, 275, 367, 515, 675, 786, 923, 1095, 1236, 1320, 1510, 1700, 1870, 1963, 2170, 2350, 2470,
          2540, 2688, 3291, 4480, 9209, 14108, 16945, 21670, 24902, 29780, 36557, 39123,
        ]) {
      await renderStill({
        ...opt,
        frame,
        imageFormat: 'jpeg',
        jpegQuality: 94,
        output: 'output/f' + frame + '.jpg',
        scale: Number(process.env.SCALE || 1),
      });
      console.log('OK', frame);
    }
  } else {
    const fps = 60;
    const span = sample ? [170, 184] : mode === '--frames' ? rest.map(Number) : [0, 39502];
    const out = sample
      ? 'output/test-' + id + '.mp4'
      : mode === '--frames'
        ? 'output/p' + span[0] + '.mp4'
        : 'output/Ray_Gunn_V3_Com_Musicas_1080p60.mp4';
    const start = Date.now();
    let last = -5;
    await renderMedia({
      ...opt,
      frameRange: span,
      codec: 'h264',
      pixelFormat: 'yuv420p',
      audioCodec: 'aac',
      audioBitrate: '320k',
      sampleRate: 48000,
      crf: 16,
      x264Preset: 'veryfast',
      jpegQuality: 96,
      imageFormat: 'jpeg',
      colorSpace: 'bt709',
      muted: mode === '--frames',
      outputLocation: out,
      concurrency: Number(process.env.JOBS || 1),
      onProgress: ({ renderedFrames, progress }) => {
        const pc = Math.floor(progress * 100);
        if (pc >= last + 5) {
          last = pc;
          console.log(pc + '%', renderedFrames, 'frames', ((Date.now() - start) / 1000).toFixed(2) + 's');
        }
      },
    });
    console.log(out, (span[1] - span[0] + 1) / fps, 's');
  }
} finally {
  await puppeteerInstance.close({ silent: true });
}
