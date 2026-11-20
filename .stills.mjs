const BE='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
const [,, outDir, ...frames] = process.argv;
const serveUrl = await bundle({entryPoint: process.cwd() + '/src/index.ts'});
const composition = await selectComposition({serveUrl, id: 'Money', browserExecutable: BE});
for (const f of frames) {
  const [name, frame] = f.split(':');
  await renderStill({composition, serveUrl, frame: Number(frame), output: `${outDir}/${name}.jpg`, imageFormat: 'jpeg', scale: 0.5, browserExecutable: BE});
  console.log('ok', name);
}
