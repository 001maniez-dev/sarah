import React from 'react';
import { ArrowUpCircle, Coins, Heart, Shield, Sparkles, Sword, Zap } from 'lucide-react';
import { getHeroStats, getUpgradeCost, UPGRADES, UpgradeDefinition } from '../data/gameWorld';
import { HeroSaveState } from '../types/game';

interface ForgeViewProps {
  save: HeroSaveState;
  onBuyUpgrade: (key: UpgradeDefinition['key']) => void;
  onCampRest: () => void;
}

export const ForgeView: React.FC<ForgeViewProps> = ({ save, onBuyUpgrade, onCampRest }) => {
  const stats = getHeroStats(save);
  const needsHeal = save.currentHp < stats.maxHp || save.mana < save.maxMana;

  const iconForKey = (key: UpgradeDefinition['key']) => {
    switch (key) {
      case 'sword':
        return <Sword className="w-5 h-5 text-amber-400" />;
      case 'armor':
        return <Shield className="w-5 h-5 text-emerald-400" />;
      case 'wisdom':
        return <Sparkles className="w-5 h-5 text-sky-400" />;
      case 'crit':
        return <Zap className="w-5 h-5 text-amber-300" />;
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-xl p-6">
        <div className="space-y-1">
          <div className="text-xs text-slate-400">Bengkel & Perkemahan</div>
          <h2 className="text-2xl font-bold text-slate-50" style={{ fontFamily: 'var(--font-display)' }}>
            Penempaan Perlengkapan
          </h2>
          <p className="text-sm text-slate-400">
            Gunakan emas hasil grinding untuk memperkuat serangan, daya tahan, dan perolehan hadiah.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="px-4 py-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center gap-2 font-mono tabular-nums text-sm">
            <Coins className="w-4 h-4 text-amber-400" />
            <span className="text-amber-300 font-semibold">{save.gold} Emas</span>
          </div>

          <button
            type="button"
            onClick={onCampRest}
            disabled={!needsHeal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-500 text-white text-xs font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
          >
            <Heart className="w-4 h-4" />
            <span>{needsHeal ? 'Istirahat & Pulihkan Penuh (Gratis)' : 'HP & Mana Sudah Penuh'}</span>
          </button>
        </div>
      </div>

      {/* Current Hero Totals */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Serangan Dasar</div>
          <div className="font-mono tabular-nums text-2xl font-bold text-slate-50 mt-1">{stats.baseAtk}</div>
        </div>
        <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">HP Maksimum</div>
          <div className="font-mono tabular-nums text-2xl font-bold text-emerald-400 mt-1">{stats.maxHp}</div>
        </div>
        <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Bonus Emas & XP</div>
          <div className="font-mono tabular-nums text-2xl font-bold text-sky-400 mt-1">
            +{Math.round((stats.rewardMultiplier - 1) * 100)}%
          </div>
        </div>
        <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Peluang Kritis</div>
          <div className="font-mono tabular-nums text-2xl font-bold text-amber-400 mt-1">
            {Math.round(stats.critChance * 100)}%
          </div>
        </div>
      </div>

      {/* Upgrade Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {UPGRADES.map((def) => {
          const level = save.upgrades[def.key];
          const isMax = level >= def.maxLevel;
          const cost = getUpgradeCost(def, level);
          const canAfford = save.gold >= cost && !isMax;

          return (
            <div
              key={def.key}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0">
                      {iconForKey(def.key)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-100 text-base">{def.name}</h3>
                      <div className="text-xs text-amber-400 font-medium">{def.effectLabel}</div>
                    </div>
                  </div>
                  <div className="font-mono tabular-nums text-xs text-slate-400 shrink-0">
                    Tingkat {level}/{def.maxLevel}
                  </div>
                </div>

                <p className="text-sm text-slate-400 leading-relaxed">{def.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
                <div className="font-mono tabular-nums text-sm">
                  {isMax ? (
                    <span className="text-emerald-400 font-semibold">Tingkat Maksimum</span>
                  ) : (
                    <span className={canAfford ? 'text-amber-300 font-semibold' : 'text-slate-500'}>
                      Biaya: {cost} Emas
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  disabled={!canAfford}
                  onClick={() => onBuyUpgrade(def.key)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-semibold text-xs transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                >
                  <ArrowUpCircle className="w-4 h-4" />
                  <span>{isMax ? 'Maksimal' : 'Tingkatkan'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
