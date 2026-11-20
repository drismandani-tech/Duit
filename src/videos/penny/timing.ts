import type {Caption} from '@remotion/captions';
import captionsJson from './captions.json';

export const FPS = 30;
export const CAPTIONS = captionsJson as Caption[];

// The first spoken word of each scene, in order. The scene starts just before that word.
const ANCHORS = ['america', 'right', 'ten', 'so', 'that', 'but', 'so'];

const norm = (t: string) => t.toLowerCase().replace(/[^a-z0-9]/g, '');

const findStarts = (): number[] => {
  const starts: number[] = [];
  let from = 0;
  for (const a of ANCHORS) {
    const idx = CAPTIONS.findIndex((c, i) => i >= from && norm(c.text) === a);
    if (idx === -1) throw new Error(`Could not find "${a}" in the subtitles`);
    starts.push(starts.length === 0 ? 0 : Math.max(0, Math.round((CAPTIONS[idx].startMs / 1000) * FPS) - 4));
    from = idx + 1;
  }
  return starts;
};

export const SCENE_STARTS = findStarts();
const lastMs = Math.max(...CAPTIONS.map((c) => c.endMs));
export const TOTAL_FRAMES = Math.round((lastMs / 1000) * FPS) + 36;
export const sceneLength = (i: number) => (SCENE_STARTS[i + 1] ?? TOTAL_FRAMES) - SCENE_STARTS[i];
