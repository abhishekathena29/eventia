export interface Theme {
  id: string;
  name: string;
  primary: string;
  background: string;
  surface: string;
  accent: string;
  text: string;
  muted: string;
  isDark: boolean;
}

export const THEMES: Theme[] = [
  {
    id: 'signature',
    name: 'Eventia Signature',
    primary: '#93032E',
    background: '#151515',
    surface: '#1E1E1E',
    accent: '#FFACBC',
    text: '#FFFFFF',
    muted: '#B3B3B3',
    isDark: true
  },
  {
    id: 'vanilla',
    name: 'Vanilla Moonstone',
    primary: '#D4AF37',
    background: '#FAF9F6',
    surface: '#F0EFEA',
    accent: '#4A5D4E',
    text: '#1C1C1C',
    muted: '#6E6D6A',
    isDark: false
  },
  {
    id: 'cherry',
    name: 'Cherry Cosmos',
    primary: '#E30B5D',
    background: '#0F0B13',
    surface: '#181220',
    accent: '#FF7FAD',
    text: '#F5F2F7',
    muted: '#A69FB1',
    isDark: true
  },
  {
    id: 'olive',
    name: 'Dark Olive',
    primary: '#8A9A5B',
    background: '#1B201A',
    surface: '#252B24',
    accent: '#E8D8A7',
    text: '#F1EFEB',
    muted: '#9CA69A',
    isDark: true
  },
  {
    id: 'violet',
    name: 'Lemon Violet',
    primary: '#E2E515',
    background: '#160C28',
    surface: '#22163E',
    accent: '#BB99FF',
    text: '#EFE9F4',
    muted: '#A594C1',
    isDark: true
  },
  {
    id: 'ice',
    name: 'Ice Black',
    primary: '#A5C4D4',
    background: '#0A0E12',
    surface: '#141A22',
    accent: '#3D86A3',
    text: '#F0F4F8',
    muted: '#8B9DAF',
    isDark: true
  },
  {
    id: 'matcha',
    name: 'Matcha Honey',
    primary: '#4C6A2E',
    background: '#FDFBF7',
    surface: '#F4EFE6',
    accent: '#D4A373',
    text: '#283618',
    muted: '#606C38',
    isDark: false
  },
  {
    id: 'midnight',
    name: 'Midnight Tea',
    primary: '#4E6E5D',
    background: '#0B131A',
    surface: '#131E28',
    accent: '#D6A363',
    text: '#ECF1F4',
    muted: '#8F9EAB',
    isDark: true
  },
  {
    id: 'jade',
    name: 'Soft Jade',
    primary: '#4CA18E',
    background: '#F2F7F5',
    surface: '#E3ECE9',
    accent: '#2D665D',
    text: '#1F3A34',
    muted: '#5F7D75',
    isDark: false
  },
  {
    id: 'teal',
    name: 'Dark Teal',
    primary: '#008080',
    background: '#061414',
    surface: '#0D2222',
    accent: '#20E9E9',
    text: '#FFFFFF',
    muted: '#80A2A2',
    isDark: true
  }
];
