import React, { useEffect, useRef } from 'react';
import { ActiveEnemy, FloatingEvent, MapTheme, MonsterTemplate } from '../types/game';

interface PixelBattleStageProps {
  theme: MapTheme;
  enemy: ActiveEnemy;
  heroLevel: number;
  heroAnim: 'idle' | 'lunge' | 'hit';
  enemyAnim: 'idle' | 'hit';
  doubleStrikeActive: boolean;
  floatingEvents: FloatingEvent[];
}

const W = 320;
const H = 148;

interface PixelParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

const SCENE_PALETTES: Record<
  MapTheme,
  { skyTop: string; skyBot: string; distant: string; groundTop: string; groundBot: string; accent: string }
> = {
  valley: { skyTop: '#0f1d2e', skyBot: '#1c3542', distant: '#172e28', groundTop: '#244736', groundBot: '#15291f', accent: '#10b981' },
  forest: { skyTop: '#0b161c', skyBot: '#132824', distant: '#0e201b', groundTop: '#1c3b2c', groundBot: '#0f2119', accent: '#34d399' },
  canyon: { skyTop: '#1a1114', skyBot: '#2e1d19', distant: '#241714', groundTop: '#4a352b', groundBot: '#291d18', accent: '#f59e0b' },
  fortress: { skyTop: '#0c121e', skyBot: '#182235', distant: '#131b2b', groundTop: '#2d3748', groundBot: '#1a202c', accent: '#38bdf8' },
  citadel: { skyTop: '#0b0d1a', skyBot: '#1b1f38', distant: '#131629', groundTop: '#2a304d', groundBot: '#171a2b', accent: '#f59e0b' },
  observatory: { skyTop: '#07111f', skyBot: '#10243d', distant: '#0c1b30', groundTop: '#21354d', groundBot: '#111d2b', accent: '#0ea5e9' },
  workshop: { skyTop: '#14110f', skyBot: '#26201a', distant: '#1c1713', groundTop: '#42382e', groundBot: '#241e18', accent: '#fbbf24' },
};

// Helper to draw scaled pixel rectangles from an ASCII sprite map
function drawPixelMatrix(
  ctx: CanvasRenderingContext2D,
  matrix: string[],
  palette: Record<string, string>,
  ox: number,
  oy: number,
  pxSize = 2,
  flashWhite = false
) {
  for (let r = 0; r < matrix.length; r++) {
    const row = matrix[r];
    for (let c = 0; c < row.length; c++) {
      const ch = row[c];
      if (ch === '.') continue;
      const color = flashWhite ? '#ffffff' : palette[ch];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(ox + c * pxSize), Math.round(oy + r * pxSize), pxSize, pxSize);
    }
  }
}

const HERO_SPRITE: string[] = [
  '.....KKKKK......',
  '....KKKKKKK.....',
  '....KKSSSSK.....',
  '....KSSSSSS.....',
  '....KSEESSS.....',
  '.....SSSSS......',
  '...CCAAAAACC....',
  '..CCCAAAAACCC...',
  '..CCAAAGAAACCC..',
  '..CCAAAAAAAA.W..',
  '..CCAAAGGAAA.W..',
  '...CAAAAAAAA.W..',
  '...CCAAAAAAGWW..',
  '....AAAAAAA.G...',
  '....AA...AA.....',
  '....AA...AA.....',
  '...BBB...BBB....',
  '...BBB...BBB....',
];

const HERO_PALETTE: Record<string, string> = {
  K: '#1e293b', // Dark hair
  S: '#fcd34d', // Skin warm
  E: '#0f172a', // Eyes
  C: '#b45309', // Cloak
  A: '#475569', // Slate armor
  G: '#f59e0b', // Gold trim / hilt
  W: '#e2e8f0', // Sword blade
  B: '#334155', // Boots
};

const SLIME_SPRITE: string[] = [
  '......GGGG......',
  '....GGGGGGGG....',
  '...GGLLLLLLGG...',
  '..GGLLLGGLLLGG..',
  '..GLLGGGGGGLLG..',
  '.GGGMMMMMMMMGGG.',
  '.GMMMMMMMMMMMMG.',
  'GMMMYYMMMMYYMMMG',
  'GMMMYYMMMMYYMMMG',
  'GMMMMMMMMMMMMMMG',
  'GMMMMDDDDDDMMMMG',
  '.GDDDDDDDDDDDDG.',
  '..GGGGGGGGGGGG..',
];

const SLIME_PALETTE: Record<string, string> = {
  G: '#065f46',
  L: '#34d399',
  M: '#10b981',
  D: '#047857',
  Y: '#fef08a',
};

const AUTOMATON_SPRITE: string[] = [
  '....GG....GG....',
  '....GGGGGGGG....',
  '...BBBBBBBBBB...',
  '...BBCCBBCCBB...',
  '...BBBBBBBBBB...',
  '..GGGGGGGGGGGG..',
  '.GGBBBBBBBBBBGG.',
  '.GBBBCCCCCCBBBG.',
  'WGBBCCCCCCCCBBG.',
  'WGBBBCCCCCCBBBG.',
  'W.BBBBBBBBBBBB..',
  'W..BBBB..BBBB...',
  '....BBB..BBB....',
  '....GGG..GGG....',
  '...BBBB..BBBB...',
];

const AUTOMATON_PALETTE: Record<string, string> = {
  G: '#d97706',
  B: '#475569',
  C: '#38bdf8',
  W: '#cbd5e1',
};

const GOLEM_SPRITE: string[] = [
  '....SSSSSSSS....',
  '...SSDDDDDDSS...',
  '..SDDRRDDDRRDS..',
  '..SDDDDDDDDDDS..',
  '.SSDDDDDDDDDDSS.',
  'SSDDDDAAAADDDDSS',
  'SDDDDAAAAAAADDDS',
  'SDDDDAAAAAAADDDS',
  'SDDDDDAAAADDDDDS',
  '.SSDDDDDDDDDDSS.',
  '..SDDD....DDDS..',
  '..SDDD....DDDS..',
  '.SSDD......DDSS.',
];

const GOLEM_PALETTE: Record<string, string> = {
  S: '#64748b',
  D: '#334155',
  R: '#ef4444',
  A: '#f59e0b',
};

const DRAGON_SPRITE: string[] = [
  '..GG........GG....',
  '...GGG....GGG.....',
  '..WWGGGGGGGG......',
  '.WWWWGGGGGGGGG....',
  'WWWWWGGDDDDDDDG...',
  'WWWWWGDDDRRDDDDG..',
  '.WWWWGDDDDDDDDDDG.',
  '..WWWGDDDGGGGDDDG.',
  '....GDDDDDDDDDDG..',
  '...GDDDDGGGGDDD...',
  '..GDDDDDGGGGDDDG..',
  '..GDDDDDDDDDDDDG..',
  '...GDDDD..DDDDG...',
  '...GDDD....DDDG...',
  '..GGGG......GGGG..',
];

const DRAGON_PALETTE: Record<string, string> = {
  G: '#f59e0b',
  D: '#1e293b',
  R: '#ef4444',
  W: '#78350f',
};

function getSpriteForMonster(kind: MonsterTemplate['spriteKind']) {
  switch (kind) {
    case 'slime':
      return { matrix: SLIME_SPRITE, palette: SLIME_PALETTE, scale: 3 };
    case 'golem':
      return { matrix: GOLEM_SPRITE, palette: GOLEM_PALETTE, scale: 3 };
    case 'automaton':
      return { matrix: AUTOMATON_SPRITE, palette: AUTOMATON_PALETTE, scale: 3 };
    case 'wyrm':
    case 'dragon':
      return { matrix: DRAGON_SPRITE, palette: DRAGON_PALETTE, scale: 3 };
  }
}

export const PixelBattleStage: React.FC<PixelBattleStageProps> = ({
  theme,
  enemy,
  heroAnim,
  enemyAnim,
  doubleStrikeActive,
  floatingEvents,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<PixelParticle[]>([]);
  const slashTimerRef = useRef(0);
  const prevHeroAnimRef = useRef(heroAnim);
  const prevEnemyAnimRef = useRef(enemyAnim);

  // Trigger pixel slash & spark bursts on animation state changes
  useEffect(() => {
    if (heroAnim === 'lunge' && prevHeroAnimRef.current !== 'lunge') {
      slashTimerRef.current = 18;
      for (let i = 0; i < 16; i++) {
        particlesRef.current.push({
          x: 222 + (Math.random() - 0.5) * 20,
          y: 86 + (Math.random() - 0.5) * 24,
          vx: (Math.random() - 0.5) * 3.2,
          vy: (Math.random() - 0.7) * 3.0,
          life: 22 + Math.random() * 12,
          maxLife: 34,
          color: doubleStrikeActive || i % 2 === 0 ? '#fbbf24' : '#f8fafc',
          size: i % 3 === 0 ? 3 : 2,
        });
      }
    }
    if (heroAnim === 'hit' && prevHeroAnimRef.current !== 'hit') {
      for (let i = 0; i < 14; i++) {
        particlesRef.current.push({
          x: 78 + (Math.random() - 0.5) * 18,
          y: 90 + (Math.random() - 0.5) * 20,
          vx: (Math.random() - 0.5) * 2.8,
          vy: (Math.random() - 0.7) * 2.6,
          life: 20 + Math.random() * 10,
          maxLife: 30,
          color: i % 2 === 0 ? '#ef4444' : '#fca5a5',
          size: 2,
        });
      }
    }
    prevHeroAnimRef.current = heroAnim;
  }, [heroAnim, doubleStrikeActive]);

  useEffect(() => {
    if (enemyAnim === 'hit' && prevEnemyAnimRef.current !== 'hit') {
      // Extra hit sparks already triggered on lunge; keep synced
    }
    prevEnemyAnimRef.current = enemyAnim;
  }, [enemyAnim]);

  useEffect(() => {
    let rafId = 0;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const render = (time: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.imageSmoothingEnabled = false;
          const pal = SCENE_PALETTES[theme];
          const tick = reducedMotion ? 0 : Math.floor(time / 160);

          // Sky Gradient bands (pixel style)
          ctx.fillStyle = pal.skyTop;
          ctx.fillRect(0, 0, W, 54);
          ctx.fillStyle = pal.skyBot;
          ctx.fillRect(0, 54, W, 48);

          // Pixel stars / embers in sky
          for (let i = 0; i < 14; i++) {
            const sx = (i * 47 + 19) % W;
            const sy = (i * 23 + 9) % 48;
            ctx.fillStyle = (tick + i) % 4 === 0 ? '#fde68a' : 'rgba(226, 232, 240, 0.35)';
            ctx.fillRect(sx, sy, 2, 2);
          }

          // Distant pixel silhouette ruins / mountains
          ctx.fillStyle = pal.distant;
          for (let x = 0; x < W; x += 16) {
            const mh = 18 + ((x * 7) % 24);
            ctx.fillRect(x, 102 - mh, 16, mh);
          }

          // Stone pillars framing the battle stage
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(10, 26, 16, 76);
          ctx.fillRect(294, 26, 16, 76);
          ctx.fillStyle = '#334155';
          ctx.fillRect(12, 28, 12, 72);
          ctx.fillRect(296, 28, 12, 72);

          // Flickering pixel torches on pillars
          const torchFlicker = tick % 2 === 0 ? 0 : 1;
          for (const tx of [18, 302]) {
            ctx.fillStyle = '#f59e0b';
            ctx.fillRect(tx - 3, 42 - torchFlicker, 6, 7);
            ctx.fillStyle = '#fef08a';
            ctx.fillRect(tx - 1, 44 - torchFlicker, 2, 4);
          }

          // Arena Pixel Floor
          ctx.fillStyle = pal.groundTop;
          ctx.fillRect(0, 102, W, 16);
          ctx.fillStyle = pal.groundBot;
          ctx.fillRect(0, 118, W, H - 118);

          // Pixel floor brick lines
          ctx.fillStyle = 'rgba(0,0,0,0.22)';
          ctx.fillRect(0, 102, W, 2);
          for (let x = 0; x < W; x += 24) {
            ctx.fillRect(x, 104, 2, 14);
            ctx.fillRect(x + 12, 118, 2, 30);
          }

          // Hero Position & Animation offsets
          let heroX = 62;
          let heroY = 74 + (tick % 2 === 0 ? 0 : 1);
          if (heroAnim === 'lunge') {
            heroX = 128;
            heroY = 72;
          } else if (heroAnim === 'hit') {
            heroX = 52;
          }

          // Hero shadow
          ctx.fillStyle = 'rgba(0,0,0,0.45)';
          ctx.fillRect(heroX + 4, 112, 26, 5);

          // Double-Strike Golden Pixel Aura
          if (doubleStrikeActive) {
            ctx.strokeStyle = tick % 2 === 0 ? '#fbbf24' : '#fde68a';
            ctx.lineWidth = 2;
            ctx.strokeRect(heroX - 3, heroY - 3, 38, 42);
          }

          drawPixelMatrix(ctx, HERO_SPRITE, HERO_PALETTE, heroX, heroY, 2, heroAnim === 'hit');

          // Enemy Position & Animation offsets
          const spriteInfo = getSpriteForMonster(enemy.template.spriteKind);
          const spriteW = spriteInfo.matrix[0].length * spriteInfo.scale;
          const spriteH = spriteInfo.matrix.length * spriteInfo.scale;
          let enemyX = 228 - Math.floor(spriteW / 2);
          let enemyY = 114 - spriteH + (tick % 2 === 0 ? -1 : 1);

          if (enemyAnim === 'hit') {
            enemyX += 7;
          }

          // Enemy shadow
          ctx.fillStyle = 'rgba(0,0,0,0.5)';
          ctx.fillRect(enemyX + 4, 112, spriteW - 8, 5);

          // Boss ground rune glow
          if (enemy.template.isBoss) {
            ctx.fillStyle = tick % 2 === 0 ? 'rgba(245,158,11,0.35)' : 'rgba(239,68,68,0.3)';
            ctx.fillRect(enemyX - 2, 111, spriteW + 4, 7);
          }

          drawPixelMatrix(
            ctx,
            spriteInfo.matrix,
            spriteInfo.palette,
            enemyX,
            enemyY,
            spriteInfo.scale,
            enemyAnim === 'hit'
          );

          // Pixel Sword Slash Arc during lunge
          if (slashTimerRef.current > 0) {
            slashTimerRef.current -= 1;
            const prog = 1 - slashTimerRef.current / 18;
            ctx.fillStyle = doubleStrikeActive ? '#fde047' : '#ffffff';
            for (let i = 0; i < 6; i++) {
              const sx = 202 + i * 6;
              const sy = 64 + i * 6 + Math.round(prog * 6);
              ctx.fillRect(sx, sy, 6, 4);
            }
          }

          // Update & draw pixel particles
          particlesRef.current = particlesRef.current.filter((p) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.12;
            p.life -= 1;
            if (p.life <= 0) return false;
            ctx.fillStyle = p.color;
            ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
            return true;
          });
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [theme, enemy.template.spriteKind, enemy.template.isBoss, heroAnim, enemyAnim, doubleStrikeActive]);

  return (
    <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        className="w-full h-auto block pixelated"
      />

      {/* Crisp Floating Damage / Heal / Gold Numbers */}
      {floatingEvents.map((ev) => (
        <div
          key={ev.id}
          style={{ left: ev.target === 'hero' ? '26%' : '72%', top: '26%' }}
          className={`animate-float-damage pointer-events-none absolute z-20 font-mono tabular-nums font-bold text-base sm:text-xl drop-shadow-[0_2px_2px_rgba(0,0,0,0.95)] ${
            ev.tone === 'crit'
              ? 'text-amber-300'
              : ev.tone === 'gold'
                ? 'text-amber-400'
                : ev.tone === 'heal'
                  ? 'text-emerald-400'
                  : ev.tone === 'miss'
                    ? 'text-red-400'
                    : 'text-white'
          }`}
        >
          {ev.text}
        </div>
      ))}
    </div>
  );
};
