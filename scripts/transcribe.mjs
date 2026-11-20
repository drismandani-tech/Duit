// Turns a voiceover into word-by-word timings for subtitles.
// Usage: node scripts/transcribe.mjs public/penny-voice.mp3 src/videos/penny/captions.json
import {execSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {downloadWhisperModel, installWhisperCpp, toCaptions, transcribe} from '@remotion/install-whisper-cpp';

const [input, output] = process.argv.slice(2);
const whisperPath = path.join(process.cwd(), 'whisper.cpp');
const version = '1.5.5';
const model = 'medium.en';

await installWhisperCpp({to: whisperPath, version});
await downloadWhisperModel({model, folder: whisperPath});

const wav = path.join(whisperPath, 'input-16k.wav');
execSync(`ffmpeg -y -i "${input}" -ar 16000 -ac 1 "${wav}"`, {stdio: 'inherit'});

const whisperCppOutput = await transcribe({
  model,
  whisperPath,
  whisperCppVersion: version,
  inputPath: wav,
  tokenLevelTimestamps: true,
});
const {captions} = toCaptions({whisperCppOutput});
fs.writeFileSync(output, JSON.stringify(captions, null, 2));
console.log(captions.map((c) => `${(c.startMs / 1000).toFixed(2)} ${c.text}`).join('\n'));
