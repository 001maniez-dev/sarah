import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Flame,
  Heart,
  HelpCircle,
  Keyboard,
  ListChecks,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { getHeroStats } from '../data/gameWorld';
import { TIERS } from '../data/mathCurriculum';
import {
  ActiveEnemy,
  AnswerInputMode,
  FloatingEvent,
  HeroSaveState,
  MathQuestion,
  MonsterTemplate,
} from '../types/game';
import { OverworldMap } from './OverworldMap';
import { PixelBattleStage } from './PixelBattleStage';

interface BattleArenaProps {
  save: HeroSaveState;
  inCombat: boolean;
  enemy: ActiveEnemy;
  question: MathQuestion;
  floatingEvents: FloatingEvent[];
  heroAnim: 'idle' | 'lunge' | 'hit';
  enemyAnim: 'idle' | 'hit';
  doubleStrikeActive: boolean;
  lastRewardBanner: string | null;
  wrongFeedback: {
    userAnswer: string;
    correctAnswer: string;
    explanation: string;
    damageTaken: number;
  } | null;
  timeLeft: number;
  onSelectTier: (tierId: string) => void;
  onEncounterMonster: (template: MonsterTemplate, entityId: string) => void;
  onSummonBoss: () => void;
  onRetreatToMap: () => void;
  onCampHeal: () => void;
  onOpenForge: () => void;
  onSubmitAnswer: (answer: string) => void;
  onContinueAfterWrong: () => void;
  onUseDoubleStrike: () => void;
  onUseHealPotion: () => void;
  onToggleSound: () => void;
  onToggleTimedMode: () => void;
  onToggleInputMode: (mode: AnswerInputMode) => void;
}

export const BattleArena: React.FC<BattleArenaProps> = ({
  save,
  inCombat,
  enemy,
  question,
  floatingEvents,
  heroAnim,
  enemyAnim,
  doubleStrikeActive,
  lastRewardBanner,
  wrongFeedback,
  timeLeft,
  onSelectTier,
  onEncounterMonster,
  onSummonBoss,
  onRetreatToMap,
  onCampHeal,
  onOpenForge,
  onSubmitAnswer,
  onContinueAfterWrong,
  onUseDoubleStrike,
  onUseHealPotion,
  onToggleSound,
  onToggleTimedMode,
  onToggleInputMode,
}) => {
  const [showHint, setShowHint] = useState(false);
  const [typedAnswer, setTypedAnswer] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const stats = getHeroStats(save);
  const currentTier = TIERS.find((t) => t.id === save.currentTierId) || TIERS[0];
  const tierProg = save.tierProgress[currentTier.id];
  const comboMult = Math.min(3, 1 + Math.floor(save.streak / 3) * 0.25);

  useEffect(() => {
    setShowHint(false);
    setTypedAnswer('');
    if (inCombat && save.inputMode === 'typing' && question.allowsTyping && !wrongFeedback) {
      inputRef.current?.focus();
    }
  }, [question.id, inCombat, save.inputMode, question.allowsTyping, wrongFeedback]);

  useEffect(() => {
    if (!inCombat) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (wrongFeedback) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onContinueAfterWrong();
        }
        return;
      }

      if (save.inputMode === 'choices' || !question.allowsTyping) {
        const idx = ['1', '2', '3', '4'].indexOf(e.key);
        if (idx !== -1 && question.choices[idx]) {
          e.preventDefault();
          onSubmitAnswer(question.choices[idx]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    inCombat,
    wrongFeedback,
    save.inputMode,
    question.allowsTyping,
    question.choices,
    onSubmitAnswer,
    onContinueAfterWrong,
  ]);

  const heroHpPct = Math.max(0, Math.min(100, (save.currentHp / stats.maxHp) * 100));
  const enemyHpPct = Math.max(0, Math.min(100, (enemy.currentHp / enemy.maxHp) * 100));
  const xpPct = Math.max(0, Math.min(100, (save.xp / save.xpToNext) * 100));

  const handleTypingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedAnswer.trim() || wrongFeedback) return;
    onSubmitAnswer(typedAnswer.trim().replace(',', '.'));
  };

  return (
    <div className="space-y-5">
      {/* Compact Hero Status & Preferences Strip */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-5 font-mono tabular-nums text-xs sm:text-sm">
          <div>
            <span className="text-slate-400 font-sans">Pahlawan </span>
            <span className="text-amber-400 font-bold">Lv.{save.level}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-400 font-semibold">
              HP {save.currentHp}/{stats.maxHp}
            </span>
            <div className="w-20 h-2 bg-slate-950 rounded-sm overflow-hidden border border-slate-800">
              <div
                className={`h-full transition-all duration-200 ${
                  heroHpPct <= 30 ? 'bg-red-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${heroHpPct}%` }}
              />
            </div>
          </div>
          <div className="text-sky-400 font-semibold">
            Mana {save.mana}/{save.maxMana}
          </div>
          <div className="text-amber-300 font-semibold">{save.gold} Emas</div>
          <div className="text-slate-300">
            XP {save.xp}/{save.xpToNext}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <select
            aria-label="Pilih wilayah belajar"
            value={save.currentTierId}
            onChange={(e) => onSelectTier(e.target.value)}
            className="px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-950 text-xs font-medium text-slate-100 focus:border-amber-500 focus:outline-none cursor-pointer"
          >
            {TIERS.map((t) => {
              const unlocked = save.tierProgress[t.id]?.unlocked;
              return (
                <option key={t.id} value={t.id} disabled={!unlocked}>
                  {unlocked ? `${t.orderLabel}: ${t.name} (${t.gradeLevel})` : `[Terkunci] ${t.name}`}
                </option>
              );
            })}
          </select>

          <button
            type="button"
            onClick={() => onToggleInputMode(save.inputMode === 'choices' ? 'typing' : 'choices')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 hover:border-slate-600 bg-slate-950/60 text-xs font-medium text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
          >
            {save.inputMode === 'choices' ? (
              <>
                <ListChecks className="w-3.5 h-3.5 text-sky-400" />
                <span>Pilihan</span>
              </>
            ) : (
              <>
                <Keyboard className="w-3.5 h-3.5 text-amber-400" />
                <span>Isian</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleTimedMode}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              save.timedMode
                ? 'border-amber-500/60 bg-amber-500/10 text-amber-300'
                : 'border-slate-700 hover:border-slate-600 bg-slate-950/60 text-slate-300'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{save.timedMode ? '12d' : 'Santai'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={save.soundEnabled ? 'Matikan suara' : 'Nyalakan suara'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 hover:border-slate-600 bg-slate-950/60 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            {save.soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-slate-500" />
            )}
          </button>
        </div>
      </div>

      {lastRewardBanner && !inCombat && (
        <div className="bg-slate-900 border border-emerald-500/40 rounded-xl px-5 py-3 text-sm text-emerald-300 font-medium flex items-center justify-between gap-4">
          <span>{lastRewardBanner}</span>
          <span className="font-mono tabular-nums text-xs text-amber-300">
            Kombo {save.streak}x · {save.gold} Emas
          </span>
        </div>
      )}

      {/* EXPLORATION MODE: Interactive 2D Map + Movable Hero */}
      {!inCombat ? (
        <OverworldMap
          tier={currentTier}
          heroLevel={save.level}
          killsInTier={tierProg?.killsInTier || 0}
          bossDefeated={Boolean(tierProg?.bossDefeated)}
          onEncounterMonster={onEncounterMonster}
          onEncounterBoss={onSummonBoss}
          onCampHeal={onCampHeal}
          onOpenForge={onOpenForge}
        />
      ) : (
        /* PIXEL-ART COMBAT ENCOUNTER MODE */
        <div className="space-y-5">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-0.5">
                <div className="text-xs text-slate-400">
                  {currentTier.orderLabel} · {currentTier.gradeLevel} · {currentTier.topic}
                </div>
                <h2
                  className="text-lg sm:text-xl font-bold text-slate-50"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Pertarungan Pixel: {enemy.template.name}
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right font-mono tabular-nums text-xs text-slate-300">
                  Kombo {save.streak}x ({comboMult.toFixed(2)}x Hadiah)
                </div>
                <button
                  type="button"
                  onClick={onRetreatToMap}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-700 bg-slate-950 hover:bg-slate-800 text-slate-200 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Kembali ke Peta</span>
                </button>
              </div>
            </div>

            {/* Animated Pixel Battle Canvas */}
            <PixelBattleStage
              theme={currentTier.mapTheme}
              enemy={enemy}
              heroLevel={save.level}
              heroAnim={heroAnim}
              enemyAnim={enemyAnim}
              doubleStrikeActive={doubleStrikeActive}
              floatingEvents={floatingEvents}
            />

            {/* Combatant Status Strip Below Pixel Canvas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Hero HUD */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-4 space-y-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-sm text-slate-100">Ksatria Numeria</span>
                  <span className="font-mono tabular-nums text-xs text-amber-400">
                    Lv.{save.level} · ATK {stats.baseAtk}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono tabular-nums">
                    <span className="text-slate-300">HP {save.currentHp}/{stats.maxHp}</span>
                    <span className={heroHpPct <= 30 ? 'text-red-400 font-semibold' : 'text-emerald-400'}>
                      {heroHpPct <= 30 ? 'Kritis' : 'Stabil'}
                    </span>
                  </div>
                  <div className="h-2.5 bg-slate-900 rounded-sm overflow-hidden border border-slate-800">
                    <div
                      className={`h-full transition-all duration-200 ${
                        heroHpPct <= 30 ? 'bg-red-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${heroHpPct}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs font-mono tabular-nums">
                  <div>
                    <div className="flex justify-between text-sky-300 mb-1">
                      <span>Mana</span>
                      <span>{save.mana}/{save.maxMana}</span>
                    </div>
                    <div className="h-1.5 bg-slate-900 rounded-sm overflow-hidden">
                      <div
                        className="h-full bg-sky-500 transition-all duration-200"
                        style={{ width: `${(save.mana / save.maxMana) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-amber-300 mb-1">
                      <span>XP</span>
                      <span>{save.xp}/{save.xpToNext}</span>
                    </div>
                    <div className="h-1.5 bg-slate-900 rounded-sm overflow-hidden">
                      <div
                        className="h-full bg-amber-500 transition-all duration-200"
                        style={{ width: `${xpPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Enemy HUD */}
              <div
                className={`bg-slate-950/80 border rounded-lg p-4 space-y-2.5 ${
                  enemy.template.isBoss ? 'border-amber-500/60' : 'border-slate-800'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-sm text-slate-100 truncate">
                    {enemy.template.name}
                  </span>
                  <span className="font-mono tabular-nums text-xs text-red-400 shrink-0">
                    {enemy.template.isBoss ? 'Boss · ' : ''}Lv.{enemy.level} · ATK {enemy.atk}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono tabular-nums">
                    <span className="text-slate-300">HP {enemy.currentHp}/{enemy.maxHp}</span>
                    <span className="text-amber-300">
                      +{Math.round(enemy.goldReward * stats.rewardMultiplier)} Emas ·{' '}
                      +{Math.round(enemy.xpReward * stats.rewardMultiplier)} XP
                    </span>
                  </div>
                  <div className="h-2.5 bg-slate-900 rounded-sm overflow-hidden border border-slate-800">
                    <div
                      className={`h-full transition-all duration-200 ${
                        enemy.template.isBoss ? 'bg-amber-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${enemyHpPct}%` }}
                    />
                  </div>
                </div>

                <p className="text-xs text-slate-400 line-clamp-1">{enemy.template.lore}</p>
              </div>
            </div>
          </div>

          {/* Math Question & Action Console */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span className="text-sky-400 font-medium">{question.conceptLabel}</span>
                <span aria-hidden="true">·</span>
                <span>Tahap {question.subStage}/3</span>
                {doubleStrikeActive && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-amber-400 font-semibold">Serangan Berikutnya 2x Kerusakan</span>
                  </>
                )}
              </div>

              {save.timedMode && !wrongFeedback && (
                <div className="flex items-center gap-2.5 min-w-[140px]">
                  <span
                    className={`font-mono tabular-nums text-xs font-semibold ${
                      timeLeft <= 4 ? 'text-red-400' : 'text-amber-400'
                    }`}
                  >
                    {timeLeft}s
                  </span>
                  <div className="flex-1 h-2 bg-slate-950 rounded-sm overflow-hidden border border-slate-800">
                    <div
                      className={`h-full transition-all duration-200 ${
                        timeLeft <= 4 ? 'bg-red-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${Math.max(0, (timeLeft / 12) * 100)}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="py-5 px-5 bg-slate-950/80 border border-slate-800 rounded-xl text-center space-y-3">
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-slate-50 tracking-tight">
                {question.question}
              </div>

              {showHint && !wrongFeedback && (
                <div className="max-w-xl mx-auto pt-2 border-t border-slate-800/80 text-xs sm:text-sm text-sky-300 leading-relaxed">
                  Petunjuk Konsep: {question.hint}
                </div>
              )}
            </div>

            {wrongFeedback ? (
              <div className="bg-slate-950 border border-red-500/40 rounded-xl p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-sm font-semibold text-red-400">
                    Jawaban Kurang Tepat · Monster Menyerang (-{wrongFeedback.damageTaken} HP)
                  </div>
                  <div className="font-mono tabular-nums text-xs text-slate-400">
                    Jawabanmu: {wrongFeedback.userAnswer} · Jawaban Benar:{' '}
                    <span className="text-emerald-400 font-semibold">{wrongFeedback.correctAnswer}</span>
                  </div>
                </div>

                <p className="text-sm text-slate-200 leading-relaxed">
                  Penjelasan: {wrongFeedback.explanation}
                </p>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={onContinueAfterWrong}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer"
                  >
                    <span>Lanjut Soal Berikutnya</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : save.inputMode === 'choices' || !question.allowsTyping ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {question.choices.map((choice, idx) => (
                  <button
                    key={`${question.id}_${choice}`}
                    type="button"
                    onClick={() => onSubmitAnswer(choice)}
                    className="group relative flex items-center justify-center py-4 px-4 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 hover:border-amber-400 text-slate-50 font-mono tabular-nums text-base sm:text-lg font-bold transition-colors cursor-pointer min-h-[56px] text-center"
                  >
                    <span className="absolute left-3 top-2 text-[11px] font-sans font-medium text-slate-500 group-hover:text-amber-400">
                      {idx + 1}
                    </span>
                    <span className="px-2">{choice}</span>
                  </button>
                ))}
              </div>
            ) : (
              <form onSubmit={handleTypingSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  ref={inputRef}
                  type="text"
                  inputMode="decimal"
                  value={typedAnswer}
                  onChange={(e) => setTypedAnswer(e.target.value)}
                  placeholder="Ketik jawaban angka..."
                  className="flex-1 px-4 py-3 rounded-lg bg-slate-950 border border-slate-700 focus:border-amber-500 focus:outline-none text-slate-100 font-mono tabular-nums text-lg text-center"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  Serang
                </button>
              </form>
            )}

            <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowHint((prev) => !prev)}
                  disabled={Boolean(wrongFeedback)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-sky-500/40 bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-40 whitespace-nowrap"
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>{showHint ? 'Sembunyikan Petunjuk' : 'Petunjuk Konsep (Gratis)'}</span>
                </button>

                <button
                  type="button"
                  onClick={onUseDoubleStrike}
                  disabled={save.mana < 2 || doubleStrikeActive || Boolean(wrongFeedback)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  <Zap className="w-4 h-4" />
                  <span>Tebasan 2x (2 Mana)</span>
                </button>

                <button
                  type="button"
                  onClick={onUseHealPotion}
                  disabled={save.mana < 2 || save.currentHp >= stats.maxHp || Boolean(wrongFeedback)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  <Heart className="w-4 h-4" />
                  <span>Pulihkan 35% HP (2 Mana)</span>
                </button>
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-400 font-mono tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-amber-400" />
                  Rekor Kombo: {save.bestStreak}x
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                  Akurasi: {save.totalSolved > 0 ? Math.round((save.totalCorrect / save.totalSolved) * 100) : 100}%
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
