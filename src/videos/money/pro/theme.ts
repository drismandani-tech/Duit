import {loadFont as loadInterTight} from '@remotion/google-fonts/InterTight';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';
import {loadFont as loadSerif} from '@remotion/google-fonts/InstrumentSerif';

/** Editorial type system: heavy grotesk headlines, italic serif accents, mono data labels. */
export const {fontFamily: SANS} = loadInterTight('normal', {weights: ['500', '700', '800', '900'], subsets: ['latin']});
export const {fontFamily: SERIF} = loadSerif('italic', {weights: ['400'], subsets: ['latin']});
export const {fontFamily: MONO} = loadMono('normal', {weights: ['500', '700'], subsets: ['latin']});

export const P = {
  ink: '#06070B',
  navy: '#0B1220',
  panel: 'rgba(255,255,255,0.045)',
  line: 'rgba(255,255,255,0.12)',
  paper: '#F3EFE6',
  dim: 'rgba(243,239,230,0.55)',
  faint: 'rgba(243,239,230,0.28)',
  green: '#2FE39A',
  greenDeep: '#0E5C3F',
  gold: '#FFC857',
  goldDeep: '#8A5A00',
  copper: '#F08A4B',
  red: '#FF4D5E',
  blue: '#5AB2FF',
};

export const EASE = {
  out: [0.16, 1, 0.3, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
};
