// Builds public/shorts/venus-v5-voice.mp3 = old voice parts + one new line (or silence if the line is not recorded yet).
// New line file: public/shorts/venus-line-day.mp3  ("That full spin is the 'day' in our title.")
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';

const keeps = JSON.parse(readFileSync('src/videos/shorts/cuts-v2.json', 'utf8'))['venus-loop'];
const line = 'public/shorts/venus-line-day.mp3';
const has = existsSync(line);
const dur = (f) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
const lineMs = has ? Math.round(dur(line) * 1000) + 150 : 2800;
const fade = 0.012;
const seg = (a, b, i) => `[0:a]atrim=start=${a / 1000}:end=${b / 1000},asetpts=PTS-STARTPTS,afade=t=in:d=${fade},afade=t=out:st=${((b - a) / 1000 - fade).toFixed(3)}:d=${fade}[p${i}]`;
const parts = keeps.map(([a, b], i) => seg(a, b, i));
const lineSrc = has ? `[1:a]aresample=44100,apad=pad_dur=0.15,asetpts=PTS-STARTPTS[ln]` : `anullsrc=r=44100:cl=mono,atrim=duration=${lineMs / 1000}[ln]`;
const order = ['[p0]', '[p1]', '[p2]', '[ln]', ...keeps.slice(3).map((_, i) => `[p${i + 3}]`)];
// format every input to mono 44.1k before concat
const fmt = order.map((o, i) => `${o}aformat=sample_rates=44100:channel_layouts=mono[q${i}]`).join(';');
const full = `${parts.join(';')};${lineSrc};${fmt};${order.map((_, i) => `[q${i}]`).join('')}concat=n=${order.length}:v=0:a=1[out]`;
const args = ['-y', '-v', 'error', '-i', 'public/shorts/venus-voice.mp3'];
if (has) args.push('-i', line);
args.push('-filter_complex', full, '-map', '[out]', '-ar', '44100', '-b:a', '192k', 'public/shorts/venus-v5-voice.mp3');
execFileSync('ffmpeg', args, {stdio: 'inherit'});
writeFileSync('src/videos/shorts/venus-v5.json', JSON.stringify({lineMs, recorded: has, line: "That full spin is the day in our title."}, null, 2) + '\n');
console.log({lineMs, recorded: has});
