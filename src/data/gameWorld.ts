import {
  ActiveEnemy,
  HeroSaveState,
  MonsterTemplate,
  StartingTierPreset,
  TierProgress,
} from '../types/game';
import { TIERS } from './mathCurriculum';

export const GAME_IMAGES = {
  hero: '/src/assets/images/hero_knight_portrait_1796811679717.jpg',
  slime: '/src/assets/images/monster_slime_addition_1796811680622.jpg',
  automaton: '/src/assets/images/monster_automaton_algebra_1796811681395.jpg',
  dragon: '/src/assets/images/monster_dragon_boss_1796811682927.jpg',
  arena: '/src/assets/images/arena_dungeon_backdrop_1796811681308.jpg',
};

export const MONSTERS: MonsterTemplate[] = [
  // sd_1
  {
    id: 'sd1_slime',
    name: 'Slime Kristal Lumut',
    title: 'Penghuni Lembah',
    tierId: 'sd_1',
    isBoss: false,
    baseHp: 45,
    baseAtk: 7,
    goldReward: 18,
    xpReward: 24,
    image: GAME_IMAGES.slime,
    lore: 'Makhluk lembah yang menggabungkan kristal dengan penjumlahan dasar.',
    spriteKind: 'slime',
  },
  {
    id: 'sd1_golem',
    name: 'Golem Batu Muda',
    title: 'Penjaga Jembatan',
    tierId: 'sd_1',
    isBoss: false,
    baseHp: 60,
    baseAtk: 9,
    goldReward: 24,
    xpReward: 30,
    image: GAME_IMAGES.slime,
    lore: 'Retak hanya bila diserang dengan selisih bilangan yang akurat.',
    spriteKind: 'golem',
  },
  {
    id: 'sd1_boss',
    name: 'Raja Slime Zamrud',
    title: 'Penjaga Gerbang Lembah',
    tierId: 'sd_1',
    isBoss: true,
    baseHp: 130,
    baseAtk: 13,
    goldReward: 90,
    xpReward: 95,
    image: GAME_IMAGES.dragon,
    lore: 'Penguasa Lembah Dasar yang menguji penjumlahan puluhan dan suku hilang.',
    spriteKind: 'dragon',
  },

  // sd_2
  {
    id: 'sd2_beetle',
    name: 'Kumbang Faktor',
    title: 'Penghuni Hutan',
    tierId: 'sd_2',
    isBoss: false,
    baseHp: 85,
    baseAtk: 12,
    goldReward: 34,
    xpReward: 44,
    image: GAME_IMAGES.slime,
    lore: 'Berlipat ganda mengikuti deret perkalian bila dibiarkan terlalu lama.',
    spriteKind: 'slime',
  },
  {
    id: 'sd2_knight',
    name: 'Ksatria Pengali',
    title: 'Patroli Hutan Faktor',
    tierId: 'sd_2',
    isBoss: false,
    baseHp: 110,
    baseAtk: 15,
    goldReward: 42,
    xpReward: 52,
    image: GAME_IMAGES.automaton,
    lore: 'Perisainya ditempa dari bilangan bulat negatif dan faktor pembagi.',
    spriteKind: 'automaton',
  },
  {
    id: 'sd2_boss',
    name: 'Naga Akar Tunggal',
    title: 'Penguasa Hutan Faktor',
    tierId: 'sd_2',
    isBoss: true,
    baseHp: 220,
    baseAtk: 19,
    goldReward: 150,
    xpReward: 165,
    image: GAME_IMAGES.dragon,
    lore: 'Menguji penguasaan FPB, KPK, dan operasi bilangan bulat.',
    spriteKind: 'dragon',
  },

  // sd_3
  {
    id: 'sd3_sentinel',
    name: 'Sentinel Kurung',
    title: 'Penjaga Ngarai',
    tierId: 'sd_3',
    isBoss: false,
    baseHp: 145,
    baseAtk: 18,
    goldReward: 58,
    xpReward: 70,
    image: GAME_IMAGES.automaton,
    lore: 'Menghukum petualang yang melanggar prioritas KABATAKU.',
    spriteKind: 'automaton',
  },
  {
    id: 'sd3_warden',
    name: 'Arsitek Rasio',
    title: 'Pengawal Persentase',
    tierId: 'sd_3',
    isBoss: false,
    baseHp: 175,
    baseAtk: 21,
    goldReward: 72,
    xpReward: 86,
    image: GAME_IMAGES.automaton,
    lore: 'Mengukur kekuatan lawan lewat perbandingan senilai dan persentase.',
    spriteKind: 'golem',
  },
  {
    id: 'sd3_boss',
    name: 'Wyrm KABATAKU',
    title: 'Tuan Ngarai Campuran',
    tierId: 'sd_3',
    isBoss: true,
    baseHp: 320,
    baseAtk: 25,
    goldReward: 240,
    xpReward: 260,
    image: GAME_IMAGES.dragon,
    lore: 'Penjaga gerbang menuju wilayah Menengah SMP.',
    spriteKind: 'wyrm',
  },

  // smp_4
  {
    id: 'smp4_pytha',
    name: 'Golem Siku-Siku',
    title: 'Penjaga Benteng',
    tierId: 'smp_4',
    isBoss: false,
    baseHp: 215,
    baseAtk: 24,
    goldReward: 95,
    xpReward: 110,
    image: GAME_IMAGES.automaton,
    lore: 'Tubuh geometrisnya tunduk pada Teorema Pythagoras.',
    spriteKind: 'golem',
  },
  {
    id: 'smp4_linear',
    name: 'Pengawal Variabel',
    title: 'Menara Gradien',
    tierId: 'smp_4',
    isBoss: false,
    baseHp: 245,
    baseAtk: 27,
    goldReward: 112,
    xpReward: 130,
    image: GAME_IMAGES.automaton,
    lore: 'Menyerang sepanjang garis lurus bergradien konstan.',
    spriteKind: 'automaton',
  },
  {
    id: 'smp4_boss',
    name: 'Naga Aljabar Tengah',
    title: 'Penjaga Gerbang SMA/SMK',
    tierId: 'smp_4',
    isBoss: true,
    baseHp: 440,
    baseAtk: 31,
    goldReward: 340,
    xpReward: 360,
    image: GAME_IMAGES.dragon,
    lore: 'Mengalahkannya membuka seluruh jalur Matematika Wajib, SMA Lanjut, dan SMK.',
    spriteKind: 'dragon',
  },

  // sma_w1
  {
    id: 'smaw1_log',
    name: 'Automaton Logaritma',
    title: 'Menara Pangkat',
    tierId: 'sma_w1',
    isBoss: false,
    baseHp: 290,
    baseAtk: 30,
    goldReward: 135,
    xpReward: 155,
    image: GAME_IMAGES.automaton,
    lore: 'Energinya berlipat secara eksponensial di menara Kelas 10.',
    spriteKind: 'automaton',
  },
  {
    id: 'smaw1_spldv',
    name: 'Golem Dua Variabel',
    title: 'Penjaga Deret',
    tierId: 'sma_w1',
    isBoss: false,
    baseHp: 325,
    baseAtk: 33,
    goldReward: 155,
    xpReward: 180,
    image: GAME_IMAGES.automaton,
    lore: 'Menyembunyikan inti x dan y di balik barisan aritmatika.',
    spriteKind: 'golem',
  },
  {
    id: 'smaw1_boss',
    name: 'Wyvern Eksponen',
    title: 'Penguasa Menara Wajib 1',
    tierId: 'sma_w1',
    isBoss: true,
    baseHp: 580,
    baseAtk: 38,
    goldReward: 450,
    xpReward: 480,
    image: GAME_IMAGES.dragon,
    lore: 'Menguji penguasaan logaritma, SPLDV, dan barisan tingkat SMA.',
    spriteKind: 'wyrm',
  },

  // sma_w2
  {
    id: 'smaw2_trig',
    name: 'Sentinel Sinus',
    title: 'Kubah Sudut',
    tierId: 'sma_w2',
    isBoss: false,
    baseHp: 390,
    baseAtk: 37,
    goldReward: 185,
    xpReward: 215,
    image: GAME_IMAGES.automaton,
    lore: 'Bergerak mengikuti gelombang sudut istimewa trigonometri.',
    spriteKind: 'automaton',
  },
  {
    id: 'smaw2_matrix',
    name: 'Golem Matriks',
    title: 'Penjaga Determinan',
    tierId: 'sma_w2',
    isBoss: false,
    baseHp: 430,
    baseAtk: 40,
    goldReward: 210,
    xpReward: 245,
    image: GAME_IMAGES.automaton,
    lore: 'Strukturnya tersusun dalam baris dan kolom determinan 2×2.',
    spriteKind: 'golem',
  },
  {
    id: 'smaw2_boss',
    name: 'Naga Trigonometri',
    title: 'Penguasa Kubah Wajib 2',
    tierId: 'sma_w2',
    isBoss: true,
    baseHp: 740,
    baseAtk: 45,
    goldReward: 620,
    xpReward: 650,
    image: GAME_IMAGES.dragon,
    lore: 'Memadukan persamaan kuadrat, matriks, dan sudut istimewa.',
    spriteKind: 'dragon',
  },

  // sma_w3
  {
    id: 'smaw3_stat',
    name: 'Pengawas Distribusi',
    title: 'Puncak Data',
    tierId: 'sma_w3',
    isBoss: false,
    baseHp: 510,
    baseAtk: 44,
    goldReward: 240,
    xpReward: 280,
    image: GAME_IMAGES.automaton,
    lore: 'Menghitung mean, median, dan peluang setiap langkah lawan.',
    spriteKind: 'automaton',
  },
  {
    id: 'smaw3_comb',
    name: 'Golem Kombinatorika',
    title: 'Penjaga Pencacahan',
    tierId: 'sma_w3',
    isBoss: false,
    baseHp: 560,
    baseAtk: 48,
    goldReward: 270,
    xpReward: 315,
    image: GAME_IMAGES.automaton,
    lore: 'Menguji permutasi dan kombinasi sebelum menuju puncak wajib.',
    spriteKind: 'golem',
  },
  {
    id: 'smaw3_boss',
    name: 'Archon Statistika Agung',
    title: 'Boss Akhir Matematika Wajib',
    tierId: 'sma_w3',
    isBoss: true,
    baseHp: 960,
    baseAtk: 54,
    goldReward: 900,
    xpReward: 950,
    image: GAME_IMAGES.dragon,
    lore: 'Ujian tertinggi jalur Matematika Wajib Kelas 12.',
    spriteKind: 'dragon',
  },

  // sma_s1
  {
    id: 'smas1_poly',
    name: 'Automaton Polinomial',
    title: 'Observatorium Suku Banyak',
    tierId: 'sma_s1',
    isBoss: false,
    baseHp: 350,
    baseAtk: 35,
    goldReward: 165,
    xpReward: 195,
    image: GAME_IMAGES.automaton,
    lore: 'Menyisakan residu energi menurut Teorema Sisa.',
    spriteKind: 'automaton',
  },
  {
    id: 'smas1_vec',
    name: 'Golem Vektor',
    title: 'Penjaga Orbit Lingkaran',
    tierId: 'sma_s1',
    isBoss: false,
    baseHp: 390,
    baseAtk: 39,
    goldReward: 190,
    xpReward: 225,
    image: GAME_IMAGES.automaton,
    lore: 'Menembakkan proyektil berarah dot product di lingkaran.',
    spriteKind: 'golem',
  },
  {
    id: 'smas1_boss',
    name: 'Wyrm Lingkaran Emas',
    title: 'Penguasa SMA Lanjut 1',
    tierId: 'sma_s1',
    isBoss: true,
    baseHp: 680,
    baseAtk: 44,
    goldReward: 560,
    xpReward: 600,
    image: GAME_IMAGES.dragon,
    lore: 'Penjaga gerbang menuju puncak Kalkulus Kelas 12 SMA.',
    spriteKind: 'wyrm',
  },

  // sma_s2
  {
    id: 'smas2_lim',
    name: 'Sentinel Limit',
    title: 'Ambang Tak Hingga',
    tierId: 'sma_s2',
    isBoss: false,
    baseHp: 530,
    baseAtk: 46,
    goldReward: 255,
    xpReward: 295,
    image: GAME_IMAGES.automaton,
    lore: 'Mendekati titik x tanpa pernah benar-benar menyentuhnya.',
    spriteKind: 'automaton',
  },
  {
    id: 'smas2_deriv',
    name: 'Golem Diferensial',
    title: 'Penjaga Integral',
    tierId: 'sma_s2',
    isBoss: false,
    baseHp: 590,
    baseAtk: 50,
    goldReward: 290,
    xpReward: 335,
    image: GAME_IMAGES.automaton,
    lore: 'Mengubah laju perubahan turunan menjadi luas kurva integral.',
    spriteKind: 'golem',
  },
  {
    id: 'smas2_boss',
    name: 'Ignis Kalkulus Agung',
    title: 'Boss Akhir SMA Peminatan',
    tierId: 'sma_s2',
    isBoss: true,
    baseHp: 1050,
    baseAtk: 58,
    goldReward: 1100,
    xpReward: 1200,
    image: GAME_IMAGES.dragon,
    lore: 'Naga tertinggi jalur SMA Lanjut: limit, turunan, dan integral tentu.',
    spriteKind: 'dragon',
  },

  // smk_k1
  {
    id: 'smkk1_interest',
    name: 'Kolektor Bunga',
    title: 'Bursa Niaga',
    tierId: 'smk_k1',
    isBoss: false,
    baseHp: 320,
    baseAtk: 32,
    goldReward: 160,
    xpReward: 175,
    image: GAME_IMAGES.automaton,
    lore: 'Menghitung bunga tunggal dan majemuk setiap putaran waktu.',
    spriteKind: 'automaton',
  },
  {
    id: 'smkk1_tax',
    name: 'Golem Diskon',
    title: 'Gudang Logistik',
    tierId: 'smk_k1',
    isBoss: false,
    baseHp: 360,
    baseAtk: 36,
    goldReward: 185,
    xpReward: 205,
    image: GAME_IMAGES.automaton,
    lore: 'Melapisi zirah dengan potongan harga bertingkat dan pajak.',
    spriteKind: 'golem',
  },
  {
    id: 'smkk1_boss',
    name: 'Naga Kapital Niaga',
    title: 'Penguasa SMK Niaga',
    tierId: 'smk_k1',
    isBoss: true,
    baseHp: 620,
    baseAtk: 41,
    goldReward: 540,
    xpReward: 550,
    image: GAME_IMAGES.dragon,
    lore: 'Menguji ketepatan aritmatika bisnis dan bunga majemuk.',
    spriteKind: 'dragon',
  },

  // smk_k2
  {
    id: 'smkk2_lp',
    name: 'Automaton Optimum',
    title: 'Bengkel Teknik',
    tierId: 'smk_k2',
    isBoss: false,
    baseHp: 480,
    baseAtk: 43,
    goldReward: 235,
    xpReward: 270,
    image: GAME_IMAGES.automaton,
    lore: 'Mencari titik pojok maksimum pada kendala produksi.',
    spriteKind: 'automaton',
  },
  {
    id: 'smkk2_logic',
    name: 'Golem Logika',
    title: 'Menara Skala',
    tierId: 'smk_k2',
    isBoss: false,
    baseHp: 540,
    baseAtk: 47,
    goldReward: 265,
    xpReward: 305,
    image: GAME_IMAGES.automaton,
    lore: 'Menyaring serangan melalui tabel implikasi dan skala gambar teknik.',
    spriteKind: 'golem',
  },
  {
    id: 'smkk2_boss',
    name: 'Titan Rekayasa SMK',
    title: 'Boss Akhir Matematika SMK',
    tierId: 'smk_k2',
    isBoss: true,
    baseHp: 940,
    baseAtk: 53,
    goldReward: 950,
    xpReward: 1000,
    image: GAME_IMAGES.dragon,
    lore: 'Ujian puncak jalur Matematika Terapan SMK Kelas 12.',
    spriteKind: 'dragon',
  },
];

export interface UpgradeDefinition {
  key: 'sword' | 'armor' | 'wisdom' | 'crit';
  name: string;
  effectLabel: string;
  description: string;
  baseCost: number;
  costMultiplier: number;
  maxLevel: number;
}

export const UPGRADES: UpgradeDefinition[] = [
  {
    key: 'sword',
    name: 'Pedang Aritmatika',
    effectLabel: '+8 Serangan Dasar per tingkat',
    description: 'Meningkatkan kerusakan setiap jawaban benar ke monster.',
    baseCost: 25,
    costMultiplier: 1.4,
    maxLevel: 40,
  },
  {
    key: 'armor',
    name: 'Zirah Ketahanan',
    effectLabel: '+30 HP Maksimum per tingkat',
    description: 'Menambah daya tahan pahlawan terhadap serangan balik monster.',
    baseCost: 20,
    costMultiplier: 1.36,
    maxLevel: 40,
  },
  {
    key: 'wisdom',
    name: 'Jimat Kebijaksanaan',
    effectLabel: '+18% Emas & XP per tingkat',
    description: 'Mempercepat grinding hadiah setiap mengalahkan monster.',
    baseCost: 35,
    costMultiplier: 1.46,
    maxLevel: 25,
  },
  {
    key: 'crit',
    name: 'Fokus Kritis',
    effectLabel: '+4% Peluang Serangan Kritis',
    description: 'Memberikan 1.75x kerusakan saat serangan kritis aktif.',
    baseCost: 40,
    costMultiplier: 1.48,
    maxLevel: 15,
  },
];

export function getUpgradeCost(def: UpgradeDefinition, currentLevel: number): number {
  return Math.round(def.baseCost * Math.pow(def.costMultiplier, currentLevel));
}

export function getHeroStats(save: HeroSaveState) {
  const maxHp = 100 + (save.level - 1) * 20 + save.upgrades.armor * 30;
  const baseAtk = 20 + (save.level - 1) * 5 + save.upgrades.sword * 8;
  const critChance = Math.min(0.75, 0.08 + save.upgrades.crit * 0.04);
  const rewardMultiplier = 1 + save.upgrades.wisdom * 0.18;
  return { maxHp, baseAtk, critChance, rewardMultiplier };
}

export function createInitialSaveState(preset: StartingTierPreset = 'sd'): HeroSaveState {
  const tierProgress: Record<string, TierProgress> = {};
  for (const tier of TIERS) {
    let unlocked = tier.id === 'sd_1';
    if (preset === 'smp') {
      unlocked = ['sd_1', 'sd_2', 'sd_3', 'smp_4'].includes(tier.id);
    } else if (preset === 'sma') {
      unlocked = ['sd_1', 'sd_2', 'sd_3', 'smp_4', 'sma_w1', 'sma_s1', 'smk_k1'].includes(tier.id);
    }

    tierProgress[tier.id] = {
      unlocked,
      killsInTier: 0,
      bossDefeated: false,
      correctCount: 0,
      attemptCount: 0,
      bestiaryKills: {},
    };
  }

  const startLevel = preset === 'sma' ? 9 : preset === 'smp' ? 6 : 1;
  const startGold = preset === 'sma' ? 280 : preset === 'smp' ? 120 : 0;
  const startSword = preset === 'sma' ? 5 : preset === 'smp' ? 3 : 0;
  const startArmor = preset === 'sma' ? 4 : preset === 'smp' ? 2 : 0;
  const currentTierId = preset === 'sma' ? 'sma_w1' : preset === 'smp' ? 'smp_4' : 'sd_1';

  const baseState: HeroSaveState = {
    level: startLevel,
    xp: 0,
    xpToNext: Math.round(70 * Math.pow(1.25, startLevel - 1)),
    gold: startGold,
    currentHp: 100,
    mana: 3,
    maxMana: 5,
    currentTierId,
    streak: 0,
    bestStreak: 0,
    totalSolved: 0,
    totalCorrect: 0,
    upgrades: {
      sword: startSword,
      armor: startArmor,
      wisdom: 0,
      crit: 0,
    },
    tierProgress,
    soundEnabled: true,
    timedMode: false,
    inputMode: 'choices',
  };

  baseState.currentHp = getHeroStats(baseState).maxHp;
  return baseState;
}

export function spawnEnemyForTier(
  tierId: string,
  isBoss: boolean,
  heroLevel: number,
  preferredTemplateId?: string
): ActiveEnemy {
  const pool = MONSTERS.filter((m) => m.tierId === tierId && m.isBoss === isBoss);
  const template =
    (preferredTemplateId && pool.find((m) => m.id === preferredTemplateId)) ||
    pool[Math.floor(Math.random() * pool.length)] ||
    MONSTERS[0];
  const tierIdx = Math.max(1, TIERS.findIndex((t) => t.id === tierId) + 1);
  const scaleFactor = isBoss ? 1 : 1 + Math.max(0, heroLevel - tierIdx * 2) * 0.04;
  const maxHp = Math.round(template.baseHp * scaleFactor);
  const atk = Math.round(template.baseAtk * (1 + Math.max(0, heroLevel - tierIdx * 2) * 0.025));

  return {
    template,
    currentHp: maxHp,
    maxHp,
    atk,
    goldReward: template.goldReward,
    xpReward: template.xpReward,
    level: isBoss ? tierIdx * 2 + 2 : tierIdx * 2 + Math.floor(Math.random() * 2),
  };
}
