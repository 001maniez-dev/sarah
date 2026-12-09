import React from 'react';
import { Crown, Shield, Skull } from 'lucide-react';
import { MONSTERS } from '../data/gameWorld';
import { TIERS } from '../data/mathCurriculum';
import { HeroSaveState } from '../types/game';

interface BestiaryViewProps {
  save: HeroSaveState;
}

export const BestiaryView: React.FC<BestiaryViewProps> = ({ save }) => {
  const totalDefeated = Object.values(save.tierProgress).reduce((acc, tp) => {
    return acc + Object.values(tp.bestiaryKills).reduce((s, n) => s + n, 0);
  }, 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-xl p-6">
        <div className="space-y-1">
          <div className="text-xs text-slate-400">Catatan Petualangan</div>
          <h2 className="text-2xl font-bold text-slate-50" style={{ fontFamily: 'var(--font-display)' }}>
            Bestiari & Statistik Belajar
          </h2>
          <p className="text-sm text-slate-400">
            Rekapitulasi ketepatan berhitung dan daftar monster dari tingkat SD hingga SMA/SMK Kelas 12.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-5 font-mono tabular-nums text-right">
          <div>
            <div className="text-xs text-slate-400 font-sans">Total Soal</div>
            <div className="text-lg font-bold text-slate-100">{save.totalSolved}</div>
          </div>
          <div>
            <div className="text-xs text-slate-400 font-sans">Akurasi</div>
            <div className="text-lg font-bold text-emerald-400">
              {save.totalSolved > 0 ? Math.round((save.totalCorrect / save.totalSolved) * 100) : 100}%
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-400 font-sans">Monster Dikalahkan</div>
            <div className="text-lg font-bold text-amber-400">{totalDefeated}</div>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {TIERS.map((tier) => {
          const prog = save.tierProgress[tier.id];
          const tierMonsters = MONSTERS.filter((m) => m.tierId === tier.id);

          return (
            <section key={tier.id} className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-800 pb-2">
                <h3 className="text-base font-semibold text-slate-100">
                  {tier.orderLabel}: {tier.name}
                </h3>
                <span className="text-xs text-slate-400">
                  {tier.trackLabel} · {tier.gradeLevel} · {tier.topic}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {tierMonsters.map((monster) => {
                  const kills = prog?.bestiaryKills[monster.id] || 0;
                  const discovered = kills > 0 || Boolean(prog?.unlocked);

                  return (
                    <div
                      key={monster.id}
                      className={`rounded-xl border p-4 flex gap-4 ${
                        monster.isBoss
                          ? 'bg-slate-900 border-amber-500/40'
                          : 'bg-slate-900/80 border-slate-800'
                      }`}
                    >
                      <div className="w-16 h-16 rounded-lg overflow-hidden border border-slate-700 bg-slate-950 shrink-0 flex items-center justify-center">
                        {discovered ? (
                          <img
                            src={monster.image}
                            alt={monster.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Shield className="w-6 h-6 text-slate-700" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="font-semibold text-sm text-slate-100 truncate">
                            {discovered ? monster.name : 'Monster Misterius'}
                          </div>
                          {monster.isBoss && <Crown className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                        </div>

                        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                          {discovered
                            ? monster.lore
                            : 'Buka wilayah ini terlebih dahulu untuk mencatat detail monster.'}
                        </p>

                        <div className="pt-1 flex items-center justify-between text-xs font-mono tabular-nums text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <Skull className="w-3 h-3 text-slate-500" />
                            {kills}x kalah
                          </span>
                          {discovered && (
                            <span>
                              HP {monster.baseHp} · +{monster.goldReward} Emas
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
