// Cut a Short's voiceover down to the kept ranges in src/videos/shorts/cuts-v2.json.
// Usage: node scripts/cut-voice.mjs venus   ->  public/shorts/venus-v2-voice.mp3
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';

const id = process.argv[2];
const keeps = JSON.parse(readFileSync('src/videos/shorts/cuts-v2.json', 'utf8'))[id];
if (!keeps) throw new Error(`No cuts for "${id}"`);
const fade = 0.012; // tiny fades so the joins do not click
const parts = keeps.map(([a, b], i) => {
  const d = (b - a) / 1000;
  return `[0:a]atrim=start=${a / 1000}:end=${b / 1000},asetpts=PTS-STARTPTS,afade=t=in:d=${fade},afade=t=out:st=${(d - fade).toFixed(3)}:d=${fade}[p${i}]`;
});
const filter = `${parts.join(';')};${keeps.map((_, i) => `[p${i}]`).join('')}concat=n=${keeps.length}:v=0:a=1[out]`;
execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', `public/shorts/${id}-voice.mp3`, '-filter_complex', filter, '-map', '[out]', '-ar', '44100', '-b:a', '192k', `public/shorts/${id}-v2-voice.mp3`], {stdio: 'inherit'});
console.log(`public/shorts/${id}-v2-voice.mp3`);
