"""Cut whole phrases out of a Short's voiceover and shift its captions to match.
Usage: python3 -I scripts/cut-short.py <id>   (reads public/shorts/<id>-full-voice.mp3 + captions/<id>-full.json,
writes public/shorts/<id>-voice.mp3 + captions/<id>.json). Phrases to drop are in CUTS below.
Each cut runs from just before its first word to just before the next kept word, so the pause before the cut stays."""
import json, re, subprocess, sys

CUTS = {
    'secret': ['in 1901', 'tilt it the 20 turns copper to green'],
    'yap': ['in the pacific', 'when a stone gets a new owner', 'about 250 miles away', 'so next time you tap your card think about it'],
    'eagle': ['double eagles', 'out of circulation', 'in new york', 'to the government'],
}
FIX = {'secret': {' and': [(' a', ' wallet')]}, 'yap': {}, 'eagle': {}}

n = sys.argv[1]
caps = json.load(open(f'src/videos/shorts/captions/{n}-full.json'))
norm = lambda t: re.sub(r'[^a-z0-9]', '', t.lower())
# word list: (normalized word, index of first token, index of last token)
words = []
for i, c in enumerate(caps):
    if not norm(c['text']):
        continue
    if words and not c['text'].startswith(' ') and not c['text'].startswith('"'):
        words[-1][0] += norm(c['text']); words[-1][2] = i
    else:
        words.append([norm(c['text']), i, i])
W = [w[0] for w in words]
cuts = []
for ph in CUTS[n]:
    seq = [norm(x) for x in re.split(r'[\s-]+', ph) if norm(x)]
    # numbers may be split by whisper ("20" stays, "445,500" -> "445","500"): match on joined text
    found = None
    for i in range(len(W)):
        acc = ''; j = i
        while j < len(W) and len(acc) < len(''.join(seq)):
            acc += W[j]; j += 1
        if acc == ''.join(seq):
            found = (i, j); break
    if not found:
        sys.exit(f'[{n}] phrase not found: {ph}')
    i, j = found
    a = caps[words[i][1]]['startMs'] - 30
    b = caps[words[j][1]]['startMs'] - 30 if j < len(words) else None
    cuts.append((a, b))
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'public/shorts/{n}-full-voice.mp3']).decode()) * 1000
keeps = []; pos = 0
for a, b in sorted(cuts):
    keeps.append((pos, a)); pos = b if b is not None else dur
keeps.append((pos, dur))
fade = 0.012
parts = [f"[0:a]atrim=start={a/1000}:end={b/1000},asetpts=PTS-STARTPTS,afade=t=in:d={fade},afade=t=out:st={(b-a)/1000-fade:.3f}:d={fade}[p{k}]" for k, (a, b) in enumerate(keeps)]
filt = ';'.join(parts) + ';' + ''.join(f'[p{k}]' for k in range(len(keeps))) + f'concat=n={len(keeps)}:v=0:a=1[out]'
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'public/shorts/{n}-full-voice.mp3', '-filter_complex', filt, '-map', '[out]', '-ar', '44100', '-b:a', '192k', f'public/shorts/{n}-voice.mp3'], check=True)
out = []; off = 0
for a, b in keeps:
    first = True
    for c in caps:
        if a <= c['startMs'] < b:
            if first and not norm(c['text']):
                continue
            first = False
            s = c['startMs'] - a + off; e = min(c['endMs'], b) - a + off
            out.append({**c, 'startMs': round(s), 'endMs': round(max(s + 40, e)), 'timestampMs': round(s)})
    off += b - a
json.dump(out, open(f'src/videos/shorts/captions/{n}.json', 'w'), indent=2)
print(n, 'keeps', [(round(a), round(b)) for a, b in keeps], 'new length %.1fs' % (off / 1000))
