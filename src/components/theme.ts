import {loadFont as loadAnton} from '@remotion/google-fonts/Anton';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';

export const {fontFamily: HEADLINE} = loadAnton('normal', {weights: ['400'], subsets: ['latin']});
export const {fontFamily: BODY} = loadInter('normal', {weights: ['600', '800'], subsets: ['latin']});

export const COLORS = {
  bg: '#0A0A0F',
  bgSoft: '#15151E',
  copper: '#E08A3C',
  copperLight: '#FFC48A',
  copperDark: '#8A4A16',
  red: '#FF3B3B',
  green: '#3BE38A',
  white: '#FFFFFF',
  muted: '#9A9AB0',
};
