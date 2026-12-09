export type GameScreenState = 'TITLE_MENU' | 'PLAYING' | 'TIER_VICTORY' | 'GAME_OVER';

export type ActiveTab = 'arena' | 'forge' | 'curriculum' | 'bestiary';

export type AnswerInputMode = 'choices' | 'typing';

export type CurriculumTrack = 'foundation' | 'smp' | 'sma_wajib' | 'sma_lanjut' | 'smk';

export type StartingTierPreset = 'sd' | 'smp' | 'sma';

export type MapTheme = 'valley' | 'forest' | 'canyon' | 'fortress' | 'citadel' | 'observatory' | 'workshop';

export interface MathQuestion {
  id: string;
  tierId: string;
  subStage: number;
  conceptLabel: string;
  question: string;
  answer: string;
  numericAnswer: number | null;
  choices: string[];
  hint: string;
  explanation: string;
  allowsTyping: boolean;
}

export interface MonsterTemplate {
  id: string;
  name: string;
  title: string;
  tierId: string;
  isBoss: boolean;
  baseHp: number;
  baseAtk: number;
  goldReward: number;
  xpReward: number;
  image: string;
  lore: string;
  spriteKind: 'slime' | 'golem' | 'automaton' | 'wyrm' | 'dragon';
}

export interface ActiveEnemy {
  template: MonsterTemplate;
  currentHp: number;
  maxHp: number;
  atk: number;
  goldReward: number;
  xpReward: number;
  level: number;
  mapEntityId?: string;
}

export interface TierConfig {
  id: string;
  orderLabel: string;
  name: string;
  gradeLevel: string;
  track: CurriculumTrack;
  trackLabel: string;
  topic: string;
  shortDesc: string;
  recommendedLevel: number;
  killsToBoss: number;
  prerequisites: string[];
  unlocks: string[];
  mapTheme: MapTheme;
  concepts: string[];
  guideSummary: string;
  exampleProblem: string;
  exampleSteps: string[];
}

export interface TierProgress {
  unlocked: boolean;
  killsInTier: number;
  bossDefeated: boolean;
  correctCount: number;
  attemptCount: number;
  bestiaryKills: Record<string, number>;
}

export interface UpgradeLevels {
  sword: number;
  armor: number;
  wisdom: number;
  crit: number;
}

export interface HeroSaveState {
  level: number;
  xp: number;
  xpToNext: number;
  gold: number;
  currentHp: number;
  mana: number;
  maxMana: number;
  currentTierId: string;
  streak: number;
  bestStreak: number;
  totalSolved: number;
  totalCorrect: number;
  upgrades: UpgradeLevels;
  tierProgress: Record<string, TierProgress>;
  soundEnabled: boolean;
  timedMode: boolean;
  inputMode: AnswerInputMode;
}

export interface FloatingEvent {
  id: string;
  target: 'enemy' | 'hero';
  text: string;
  tone: 'damage' | 'crit' | 'heal' | 'gold' | 'miss';
}
