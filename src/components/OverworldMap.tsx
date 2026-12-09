import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Crown,
  Flame,
  Hammer,
  Swords,
  X,
} from 'lucide-react';
import { MONSTERS } from '../data/gameWorld';
import { MapTheme, MonsterTemplate, TierConfig } from '../types/game';

const COLS = 18;
const ROWS = 11;
const TILE_PX = 48;

type TileKind = 'floor' | 'wall' | 'water' | 'path' | 'campfire' | 'study' | 'forge' | 'boss';

interface MapMonsterEntity {
  id: string;
  x: number;
  y: number;
  template: MonsterTemplate;
}

interface OverworldMapProps {
  tier: TierConfig;
  heroLevel: number;
  killsInTier: number;
  bossDefeated: boolean;
  onEncounterMonster: (template: MonsterTemplate, entityId: string) => void;
  onEncounterBoss: () => void;
  onCampHeal: () => void;
  onOpenForge: () => void;
}

const THEME_PALETTES: Record<
  MapTheme,
  {
    floorA: string;
    floorB: string;
    path: string;
    wallBase: string;
    wallTop: string;
    water: string;
    accent: string;
  }
> = {
  valley: {
    floorA: '#172b24',
    floorB: '#1b332b',
    path: '#3b332b',
    wallBase: '#0f1f1a',
    wallTop: '#244736',
    water: '#133a52',
    accent: '#10b981',
  },
  forest: {
    floorA: '#13221d',
    floorB: '#172922',
    path: '#332b24',
    wallBase: '#0b1511',
    wallTop: '#1c3b2c',
    water: '#102e42',
    accent: '#34d399',
  },
  canyon: {
    floorA: '#261d1a',
    floorB: '#2d221e',
    path: '#44352d',
    wallBase: '#18110f',
    wallTop: '#523c31',
    water: '#1e3547',
    accent: '#f59e0b',
  },
  fortress: {
    floorA: '#1c222e',
    floorB: '#212938',
    path: '#323d52',
    wallBase: '#0f141d',
    wallTop: '#3e4c63',
    water: '#132c46',
    accent: '#38bdf8',
  },
  citadel: {
    floorA: '#181b2a',
    floorB: '#1e2235',
    path: '#2f3550',
    wallBase: '#0d0f1a',
    wallTop: '#40486e',
    water: '#17274a',
    accent: '#f59e0b',
  },
  observatory: {
    floorA: '#121d2b',
    floorB: '#162334',
    path: '#253952',
    wallBase: '#09111c',
    wallTop: '#2b4769',
    water: '#0f2c4c',
    accent: '#0ea5e9',
  },
  workshop: {
    floorA: '#211f1c',
    floorB: '#272420',
    path: '#3f3830',
    wallBase: '#131210',
    wallTop: '#574c3e',
    water: '#1e303b',
    accent: '#fbbf24',
  },
};

function buildMapGrid(tierId: string): TileKind[][] {
  const grid: TileKind[][] = Array.from({ length: ROWS }, (_, y) =>
    Array.from({ length: COLS }, (_, x) => {
      if (x === 0 || y === 0 || x === COLS - 1 || y === ROWS - 1) return 'wall';
      return 'floor';
    })
  );

  // Horizontal main road & clearing
  for (let x = 2; x <= 15; x++) {
    grid[5][x] = 'path';
  }
  for (let y = 2; y <= 8; y++) {
    grid[y][5] = 'path';
    grid[y][11] = 'path';
  }

  // Scenic terrain obstacles varied slightly by tier hash
  const variant = tierId.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % 3;
  const obstacleCoords: [number, number, TileKind][] =
    variant === 0
      ? [
          [3, 2, 'wall'],
          [3, 3, 'wall'],
          [8, 2, 'water'],
          [9, 2, 'water'],
          [8, 3, 'water'],
          [9, 3, 'water'],
          [7, 7, 'wall'],
          [8, 8, 'wall'],
          [13, 3, 'wall'],
          [13, 7, 'wall'],
        ]
      : variant === 1
        ? [
            [4, 2, 'wall'],
            [7, 2, 'wall'],
            [8, 7, 'water'],
            [9, 7, 'water'],
            [8, 8, 'water'],
            [9, 8, 'water'],
            [3, 8, 'wall'],
            [13, 2, 'wall'],
            [14, 7, 'wall'],
          ]
        : [
            [3, 7, 'water'],
            [4, 7, 'water'],
            [3, 8, 'water'],
            [8, 3, 'wall'],
            [9, 3, 'wall'],
            [8, 7, 'wall'],
            [13, 3, 'wall'],
            [14, 8, 'wall'],
          ];

  for (const [cx, cy, kind] of obstacleCoords) {
    if (grid[cy]?.[cx]) grid[cy][cx] = kind;
  }

  // Interactive stations
  grid[5][2] = 'path'; // Hero spawn
  grid[3][3] = 'floor';
  grid[7][2] = 'campfire'; // Campfire heal
  grid[2][5] = 'study'; // Study pillar
  grid[8][5] = 'forge'; // Forge station
  grid[5][16] = 'boss'; // Boss altar on the far right

  return grid;
}

function isWalkable(grid: TileKind[][], x: number, y: number): boolean {
  if (x < 0 || y < 0 || x >= COLS || y >= ROWS) return false;
  const tile = grid[y][x];
  return tile !== 'wall' && tile !== 'water';
}

function findNextStepBFS(
  grid: TileKind[][],
  startX: number,
  startY: number,
  goalX: number,
  goalY: number
): [number, number][] {
  if (startX === goalX && startY === goalY) return [];
  const queue: [number, number, [number, number][]][] = [[startX, startY, []]];
  const visited = new Set<string>([`${startX},${startY}`]);

  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  while (queue.length > 0) {
    const [cx, cy, path] = queue.shift()!;
    for (const [dx, dy] of dirs) {
      const nx = cx + dx;
      const ny = cy + dy;
      const key = `${nx},${ny}`;
      if (visited.has(key)) continue;
      if (!isWalkable(grid, nx, ny)) continue;
      const nextPath = [...path, [nx, ny] as [number, number]];
      if (nx === goalX && ny === goalY) return nextPath;
      visited.add(key);
      queue.push([nx, ny, nextPath]);
    }
  }
  return [];
}

export const OverworldMap: React.FC<OverworldMapProps> = ({
  tier,
  heroLevel,
  killsInTier,
  bossDefeated,
  onEncounterMonster,
  onEncounterBoss,
  onCampHeal,
  onOpenForge,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gridRef = useRef<TileKind[][]>(buildMapGrid(tier.id));
  const heroPosRef = useRef({ x: 2, y: 5 });
  const heroVisualRef = useRef({ x: 2, y: 5 });
  const facingRef = useRef<'up' | 'down' | 'left' | 'right'>('right');
  const pathQueueRef = useRef<[number, number][]>([]);
  const monstersRef = useRef<MapMonsterEntity[]>([]);
  const lastMoveTimeRef = useRef(0);

  const [showStudySheet, setShowStudySheet] = useState(false);
  const [mapNotice, setMapNotice] = useState<string | null>(null);

  const bossReady = killsInTier >= tier.killsToBoss || bossDefeated;

  const spawnMapMonsters = (tierId: string, grid: TileKind[][]): MapMonsterEntity[] => {
    const pool = MONSTERS.filter((m) => m.tierId === tierId && !m.isBoss);
    const spawnSpots: [number, number][] = [
      [8, 5],
      [11, 3],
      [13, 7],
      [14, 4],
    ];
    const entities: MapMonsterEntity[] = [];
    spawnSpots.forEach(([sx, sy], idx) => {
      if (!isWalkable(grid, sx, sy)) return;
      const tpl = pool[idx % pool.length] || MONSTERS[0];
      entities.push({
        id: `ent_${tierId}_${idx}`,
        x: sx,
        y: sy,
        template: tpl,
      });
    });
    return entities;
  };

  // Reset map when Tier changes
  useEffect(() => {
    const newGrid = buildMapGrid(tier.id);
    gridRef.current = newGrid;
    heroPosRef.current = { x: 2, y: 5 };
    heroVisualRef.current = { x: 2, y: 5 };
    facingRef.current = 'right';
    pathQueueRef.current = [];
    monstersRef.current = spawnMapMonsters(tier.id, newGrid);
    setShowStudySheet(false);
    setMapNotice(`Memasuki ${tier.name} · Gunakan WASD, Panah, atau Klik Peta untuk bergerak.`);
  }, [tier.id, tier.name]);

  const showTempNotice = (msg: string) => {
    setMapNotice(msg);
  };

  const attemptStep = (dx: number, dy: number) => {
    const now = performance.now();
    if (now - lastMoveTimeRef.current < 115) return;

    if (dx > 0) facingRef.current = 'right';
    else if (dx < 0) facingRef.current = 'left';
    else if (dy > 0) facingRef.current = 'down';
    else if (dy < 0) facingRef.current = 'up';

    const cur = heroPosRef.current;
    const nx = cur.x + dx;
    const ny = cur.y + dy;

    if (!isWalkable(gridRef.current, nx, ny)) {
      pathQueueRef.current = [];
      return;
    }

    lastMoveTimeRef.current = now;
    heroPosRef.current = { x: nx, y: ny };

    // Check monster collision
    const hitMonster = monstersRef.current.find((m) => m.x === nx && m.y === ny);
    if (hitMonster) {
      pathQueueRef.current = [];
      onEncounterMonster(hitMonster.template, hitMonster.id);
      return;
    }

    // Check interactive tiles
    const tile = gridRef.current[ny][nx];
    if (tile === 'campfire') {
      pathQueueRef.current = [];
      onCampHeal();
      showTempNotice('Api Unggun: HP dan Mana dipulihkan penuh!');
    } else if (tile === 'study') {
      pathQueueRef.current = [];
      setShowStudySheet(true);
    } else if (tile === 'forge') {
      pathQueueRef.current = [];
      onOpenForge();
    } else if (tile === 'boss') {
      pathQueueRef.current = [];
      if (bossReady) {
        onEncounterBoss();
      } else {
        const sisa = Math.max(0, tier.killsToBoss - killsInTier);
        showTempNotice(
          `Gerbang Boss masih tersegel! Kalahkan ${sisa} monster lagi di peta ini untuk membukanya.`
        );
      }
    }
  };

  // Keyboard movement (WASD / Arrow Keys)
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (showStudySheet) {
        if (e.key === 'Escape') setShowStudySheet(false);
        return;
      }

      const key = e.key.toLowerCase();
      if (['arrowup', 'w'].includes(key)) {
        e.preventDefault();
        pathQueueRef.current = [];
        attemptStep(0, -1);
      } else if (['arrowdown', 's'].includes(key)) {
        e.preventDefault();
        pathQueueRef.current = [];
        attemptStep(0, 1);
      } else if (['arrowleft', 'a'].includes(key)) {
        e.preventDefault();
        pathQueueRef.current = [];
        attemptStep(-1, 0);
      } else if (['arrowright', 'd'].includes(key)) {
        e.preventDefault();
        pathQueueRef.current = [];
        attemptStep(1, 0);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  // Gentle monster patrol timer
  useEffect(() => {
    const patrolInterval = window.setInterval(() => {
      const grid = gridRef.current;
      const hero = heroPosRef.current;
      monstersRef.current = monstersRef.current.map((mon) => {
        if (Math.random() > 0.45) return mon;
        const dirs = [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ];
        const [dx, dy] = dirs[Math.floor(Math.random() * dirs.length)];
        const nx = mon.x + dx;
        const ny = mon.y + dy;
        if (
          isWalkable(grid, nx, ny) &&
          grid[ny][nx] !== 'boss' &&
          grid[ny][nx] !== 'campfire' &&
          grid[ny][nx] !== 'forge' &&
          grid[ny][nx] !== 'study' &&
          !(nx === hero.x && ny === hero.y) &&
          !monstersRef.current.some((other) => other.id !== mon.id && other.x === nx && other.y === ny)
        ) {
          return { ...mon, x: nx, y: ny };
        }
        return mon;
      });
    }, 1500);

    return () => window.clearInterval(patrolInterval);
  }, []);

  // Main 60fps Canvas Render + Click-Path Stepping Loop
  useEffect(() => {
    let rafId = 0;

    const render = (time: number) => {
      // Advance click-to-move queue
      if (pathQueueRef.current.length > 0 && time - lastMoveTimeRef.current >= 125) {
        const nextCell = pathQueueRef.current.shift()!;
        const dx = nextCell[0] - heroPosRef.current.x;
        const dy = nextCell[1] - heroPosRef.current.y;
        attemptStep(dx, dy);
      }

      // Smooth visual interpolation
      const target = heroPosRef.current;
      const vis = heroVisualRef.current;
      vis.x += (target.x - vis.x) * 0.34;
      vis.y += (target.y - vis.y) * 0.34;

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const palette = THEME_PALETTES[tier.mapTheme];
          const grid = gridRef.current;
          const pulse = (Math.sin(time / 240) + 1) * 0.5;

          // Draw tiles
          for (let y = 0; y < ROWS; y++) {
            for (let x = 0; x < COLS; x++) {
              const tile = grid[y][x];
              const px = x * TILE_PX;
              const py = y * TILE_PX;

              if (tile === 'wall') {
                ctx.fillStyle = palette.wallBase;
                ctx.fillRect(px, py, TILE_PX, TILE_PX);
                ctx.fillStyle = palette.wallTop;
                ctx.fillRect(px + 4, py + 4, TILE_PX - 8, TILE_PX - 10);
              } else if (tile === 'water') {
                ctx.fillStyle = palette.water;
                ctx.fillRect(px, py, TILE_PX, TILE_PX);
                ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.moveTo(px + 10, py + 20 + Math.sin(time / 350 + x) * 2);
                ctx.lineTo(px + 34, py + 20 + Math.sin(time / 350 + x) * 2);
                ctx.stroke();
              } else if (tile === 'path') {
                ctx.fillStyle = palette.path;
                ctx.fillRect(px, py, TILE_PX, TILE_PX);
                ctx.strokeStyle = 'rgba(0,0,0,0.16)';
                ctx.strokeRect(px + 0.5, py + 0.5, TILE_PX - 1, TILE_PX - 1);
              } else {
                ctx.fillStyle = (x + y) % 2 === 0 ? palette.floorA : palette.floorB;
                ctx.fillRect(px, py, TILE_PX, TILE_PX);
                ctx.strokeStyle = 'rgba(255,255,255,0.03)';
                ctx.strokeRect(px + 0.5, py + 0.5, TILE_PX - 1, TILE_PX - 1);
              }

              // Station decorations
              if (tile === 'campfire') {
                ctx.fillStyle = '#451a03';
                ctx.fillRect(px + 14, py + 30, 20, 6);
                ctx.fillStyle = `rgba(245, 158, 11, ${0.75 + pulse * 0.25})`;
                ctx.beginPath();
                ctx.arc(px + 24, py + 24 - pulse * 2, 9 + pulse * 2, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#fef08a';
                ctx.beginPath();
                ctx.arc(px + 24, py + 25, 4.5, 0, Math.PI * 2);
                ctx.fill();
              } else if (tile === 'study') {
                ctx.fillStyle = '#0f172a';
                ctx.fillRect(px + 14, py + 10, 20, 28);
                ctx.strokeStyle = '#38bdf8';
                ctx.lineWidth = 2;
                ctx.strokeRect(px + 14, py + 10, 20, 28);
                ctx.fillStyle = `rgba(56, 189, 248, ${0.6 + pulse * 0.35})`;
                ctx.font = 'bold 14px monospace';
                ctx.textAlign = 'center';
                ctx.fillText('∑', px + 24, py + 29);
              } else if (tile === 'forge') {
                ctx.fillStyle = '#334155';
                ctx.fillRect(px + 11, py + 22, 26, 12);
                ctx.fillStyle = '#64748b';
                ctx.fillRect(px + 15, py + 16, 18, 7);
                ctx.fillStyle = '#f59e0b';
                ctx.font = 'bold 10px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('TEMPA', px + 24, py + 13);
              } else if (tile === 'boss') {
                ctx.fillStyle = bossReady ? 'rgba(245, 158, 11, 0.25)' : 'rgba(100, 116, 139, 0.2)';
                ctx.fillRect(px + 4, py + 4, TILE_PX - 8, TILE_PX - 8);
                ctx.strokeStyle = bossReady ? '#f59e0b' : '#475569';
                ctx.lineWidth = 2;
                ctx.strokeRect(px + 4, py + 4, TILE_PX - 8, TILE_PX - 8);
                ctx.fillStyle = bossReady ? '#fbbf24' : '#94a3b8';
                ctx.font = 'bold 11px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('BOSS', px + 24, py + 28);
              }
            }
          }

          // Draw destination path highlight
          if (pathQueueRef.current.length > 0) {
            const dest = pathQueueRef.current[pathQueueRef.current.length - 1];
            ctx.strokeStyle = 'rgba(245, 158, 11, 0.7)';
            ctx.lineWidth = 2;
            ctx.strokeRect(dest[0] * TILE_PX + 8, dest[1] * TILE_PX + 8, TILE_PX - 16, TILE_PX - 16);
          }

          // Draw Monsters on Map
          for (const mon of monstersRef.current) {
            const mx = mon.x * TILE_PX + TILE_PX / 2;
            const my = mon.y * TILE_PX + TILE_PX / 2 + Math.sin(time / 220 + mon.x) * 2.5;

            // Shadow
            ctx.fillStyle = 'rgba(0,0,0,0.4)';
            ctx.beginPath();
            ctx.ellipse(mx, mon.y * TILE_PX + 39, 13, 5, 0, 0, Math.PI * 2);
            ctx.fill();

            if (mon.template.spriteKind === 'slime') {
              ctx.fillStyle = '#10b981';
              ctx.beginPath();
              ctx.arc(mx, my + 2, 13, Math.PI, 0);
              ctx.lineTo(mx + 14, my + 12);
              ctx.lineTo(mx - 14, my + 12);
              ctx.closePath();
              ctx.fill();
              ctx.fillStyle = '#fef08a';
              ctx.fillRect(mx - 6, my + 1, 3, 4);
              ctx.fillRect(mx + 3, my + 1, 3, 4);
            } else {
              // Golem / Automaton sprite
              ctx.fillStyle = '#475569';
              ctx.fillRect(mx - 11, my - 10, 22, 22);
              ctx.strokeStyle = '#94a3b8';
              ctx.lineWidth = 1.5;
              ctx.strokeRect(mx - 11, my - 10, 22, 22);
              ctx.fillStyle = '#ef4444';
              ctx.beginPath();
              ctx.arc(mx, my, 4.5, 0, Math.PI * 2);
              ctx.fill();
            }

            // Monster name tag
            ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
            ctx.fillRect(mx - 20, mon.y * TILE_PX - 2, 40, 12);
            ctx.fillStyle = '#fca5a5';
            ctx.font = 'bold 9px monospace';
            ctx.textAlign = 'center';
            ctx.fillText(`HP ${mon.template.baseHp}`, mx, mon.y * TILE_PX + 7);
          }

          // Draw Movable Hero Sprite
          const hx = vis.x * TILE_PX + TILE_PX / 2;
          const isMoving = Math.abs(target.x - vis.x) > 0.05 || Math.abs(target.y - vis.y) > 0.05;
          const bob = isMoving ? Math.abs(Math.sin(time / 70)) * 3 : Math.sin(time / 360) * 1;
          const hy = vis.y * TILE_PX + TILE_PX / 2 - bob;

          // Shadow
          ctx.fillStyle = 'rgba(0,0,0,0.45)';
          ctx.beginPath();
          ctx.ellipse(hx, vis.y * TILE_PX + 40, 12, 5, 0, 0, Math.PI * 2);
          ctx.fill();

          // Cloak & Armor body
          ctx.fillStyle = '#b45309';
          ctx.fillRect(hx - 10, hy - 2, 20, 16);
          ctx.fillStyle = '#334155';
          ctx.fillRect(hx - 8, hy - 4, 16, 15);
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(hx - 8, hy - 4, 16, 15);

          // Head & hair
          ctx.fillStyle = '#fde68a';
          ctx.beginPath();
          ctx.arc(hx, hy - 10, 7.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#1e293b';
          ctx.beginPath();
          ctx.arc(hx, hy - 12, 7.5, Math.PI, 0);
          ctx.fill();

          // Sword directional indicator
          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          const swordOffsetX = facingRef.current === 'left' ? -13 : 13;
          ctx.moveTo(hx + swordOffsetX * 0.6, hy + 5);
          ctx.lineTo(hx + swordOffsetX, hy - 9);
          ctx.stroke();

          // Hero badge
          ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
          ctx.fillRect(hx - 18, vis.y * TILE_PX - 3, 36, 12);
          ctx.fillStyle = '#fbbf24';
          ctx.font = 'bold 9px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`Lv.${heroLevel}`, hx, vis.y * TILE_PX + 6);
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [tier.mapTheme, heroLevel, bossReady]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = (COLS * TILE_PX) / rect.width;
    const scaleY = (ROWS * TILE_PX) / rect.height;
    const gx = Math.floor(((e.clientX - rect.left) * scaleX) / TILE_PX);
    const gy = Math.floor(((e.clientY - rect.top) * scaleY) / TILE_PX);

    if (!isWalkable(gridRef.current, gx, gy)) {
      showTempNotice('Jalur tersebut terhalang oleh tembok atau air.');
      return;
    }

    const cur = heroPosRef.current;
    const path = findNextStepBFS(gridRef.current, cur.x, cur.y, gx, gy);
    if (path.length > 0) {
      pathQueueRef.current = path;
    }
  };

  const handleQuickNearestFight = () => {
    if (monstersRef.current.length === 0) return;
    const hero = heroPosRef.current;
    const sorted = [...monstersRef.current].sort(
      (a, b) => Math.hypot(a.x - hero.x, a.y - hero.y) - Math.hypot(b.x - hero.x, b.y - hero.y)
    );
    const target = sorted[0];
    onEncounterMonster(target.template, target.id);
  };

  return (
    <div className="space-y-4">
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        {/* Map Top Status */}
        <div className="px-5 py-3.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <div className="text-xs text-slate-400">
              {tier.orderLabel} · {tier.gradeLevel} · {tier.trackLabel} · Segel Boss{' '}
              <span className="font-mono tabular-nums text-amber-400 font-semibold">
                {Math.min(killsInTier, tier.killsToBoss)}/{tier.killsToBoss}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-50" style={{ fontFamily: 'var(--font-display)' }}>
              Peta {tier.name}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowStudySheet((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-sky-500/40 bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Ringkasan Rumus</span>
            </button>

            <button
              type="button"
              onClick={handleQuickNearestFight}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Swords className="w-3.5 h-3.5" />
              <span>Lawan Monster Terdekat</span>
            </button>

            {bossReady && (
              <button
                type="button"
                onClick={onEncounterBoss}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Crown className="w-3.5 h-3.5" />
                <span>Tantang Boss</span>
              </button>
            )}
          </div>
        </div>

        {/* Interactive Canvas Stage */}
        <div className="relative bg-slate-950">
          <canvas
            ref={canvasRef}
            width={COLS * TILE_PX}
            height={ROWS * TILE_PX}
            onClick={handleCanvasClick}
            className="w-full h-auto block cursor-crosshair select-none"
          />

          {/* Study Sheet Drawer Overlay inside Map */}
          {showStudySheet && (
            <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm p-6 flex items-center justify-center z-20">
              <div className="bg-slate-900 border border-sky-500/50 rounded-xl max-w-lg w-full p-6 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs text-sky-400 font-semibold">Prasasti Konsep · {tier.gradeLevel}</div>
                    <h3 className="text-lg font-bold text-slate-50">{tier.topic}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowStudySheet(false)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">{tier.guideSummary}</p>

                <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-amber-400 font-semibold">Contoh Soal</span>
                    <span className="font-mono text-slate-100">{tier.exampleProblem}</span>
                  </div>
                  <ol className="text-xs text-slate-300 list-decimal list-inside space-y-1">
                    {tier.exampleSteps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setShowStudySheet(false)}
                    className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold cursor-pointer"
                  >
                    Tutup & Lanjut Jelajah
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Map Controls & Legend Footer */}
        <div className="px-5 py-3.5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 bg-slate-900/90">
          <div className="space-y-1">
            <div className="text-xs text-slate-200 font-medium">
              {mapNotice || 'Gerakkan karakter dengan WASD, tombol Panah, atau klik langsung pada peta.'}
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                Api Unggun: Pulih HP & Mana
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-sky-400" />
                Prasasti ∑: Rumus Wilayah
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Hammer className="w-3.5 h-3.5 text-amber-300" />
                Tempa: Bengkel Upgrade
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Crown className="w-3.5 h-3.5 text-red-400" />
                Gerbang Timur: Boss Wilayah
              </span>
            </div>
          </div>

          {/* Touch / Click D-Pad */}
          <div className="flex items-center gap-1.5 shrink-0" aria-label="Kendali arah karakter">
            <button
              type="button"
              onClick={() => attemptStep(-1, 0)}
              aria-label="Gerak Kiri"
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => attemptStep(0, -1)}
                aria-label="Gerak Atas"
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => attemptStep(0, 1)}
                aria-label="Gerak Bawah"
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 cursor-pointer"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => attemptStep(1, 0)}
              aria-label="Gerak Kanan"
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
