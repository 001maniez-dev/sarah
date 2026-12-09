import React, { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, ChevronDown, ChevronUp, Lock } from 'lucide-react';
import { TIERS } from '../data/mathCurriculum';
import { CurriculumTrack, HeroSaveState } from '../types/game';

interface CurriculumViewProps {
  save: HeroSaveState;
  onEnterTier: (tierId: string) => void;
  onUnlockHighSchoolTracks: () => void;
}

export const CurriculumView: React.FC<CurriculumViewProps> = ({
  save,
  onEnterTier,
  onUnlockHighSchoolTracks,
}) => {
  const [expandedTier, setExpandedTier] = useState<string | null>(save.currentTierId);
  const [trackFilter, setTrackFilter] = useState<'all' | CurriculumTrack>('all');

  const highSchoolUnlocked =
    save.tierProgress['sma_w1']?.unlocked &&
    save.tierProgress['sma_s1']?.unlocked &&
    save.tierProgress['smk_k1']?.unlocked;

  const filteredTiers =
    trackFilter === 'all' ? TIERS : TIERS.filter((t) => t.track === trackFilter);

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs text-slate-400">Kurikulum Matematika Indonesia</div>
          <h2 className="text-2xl font-bold text-slate-50" style={{ fontFamily: 'var(--font-display)' }}>
            Alur Belajar SD hingga SMA / SMK Kelas 12
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Dimulai dari Fondasi SD dan Menengah SMP, lalu bercabang ke tiga alur tingkat atas:
            Matematika Wajib (Kelas 10–12), Matematika Peminatan/Lanjut SMA, dan Matematika Terapan SMK.
          </p>
        </div>

        {!highSchoolUnlocked && (
          <button
            type="button"
            onClick={onUnlockHighSchoolTracks}
            className="px-4 py-2.5 rounded-lg border border-amber-500/50 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Buka Jalur SMA & SMK Sekarang
          </button>
        )}
      </div>

      {/* Track Filter Segmented Control */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-900 border border-slate-800 rounded-xl w-fit">
        {(
          [
            { id: 'all', label: 'Semua Alur (11)' },
            { id: 'foundation', label: 'Fondasi SD' },
            { id: 'smp', label: 'Menengah SMP' },
            { id: 'sma_wajib', label: 'Matematika Wajib' },
            { id: 'sma_lanjut', label: 'SMA Lanjut' },
            { id: 'smk', label: 'SMK Terapan' },
          ] as { id: 'all' | CurriculumTrack; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setTrackFilter(tab.id)}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              trackFilter === tab.id
                ? 'bg-amber-500 text-slate-950 font-semibold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredTiers.map((tier) => {
          const prog = save.tierProgress[tier.id];
          const accuracy =
            prog.attemptCount > 0 ? Math.round((prog.correctCount / prog.attemptCount) * 100) : 0;
          const isExpanded = expandedTier === tier.id;
          const isCurrent = save.currentTierId === tier.id;

          return (
            <div
              key={tier.id}
              className={`rounded-xl border transition-colors ${
                prog.unlocked
                  ? isCurrent
                    ? 'bg-slate-900 border-amber-500/60'
                    : 'bg-slate-900 border-slate-800'
                  : 'bg-slate-950/60 border-slate-800/70 opacity-75'
              }`}
            >
              <div className="p-6 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1.5 flex-1 min-w-[260px]">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="font-mono tabular-nums text-amber-400 font-semibold">
                      {tier.orderLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-sky-400 font-medium">{tier.trackLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{tier.gradeLevel}</span>
                    <span aria-hidden="true">·</span>
                    <span>Rekomendasi Lv.{tier.recommendedLevel}+</span>
                    {prog.bossDefeated && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Boss Ditaklukkan
                        </span>
                      </>
                    )}
                    {!prog.unlocked && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <Lock className="w-3.5 h-3.5" />
                          Terkunci
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-slate-50" style={{ fontFamily: 'var(--font-display)' }}>
                    {tier.name} — {tier.topic}
                  </h3>
                  <p className="text-sm text-slate-400">{tier.shortDesc}</p>
                </div>

                <div className="flex flex-wrap items-center gap-4 shrink-0">
                  <div className="text-right font-mono tabular-nums text-xs space-y-0.5">
                    <div className="text-slate-200">
                      Akurasi: {prog.attemptCount > 0 ? `${accuracy}%` : 'Belum dicoba'}
                    </div>
                    <div className="text-slate-400">
                      Benar: {prog.correctCount}/{prog.attemptCount} soal
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedTier(isExpanded ? null : tier.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-700 hover:border-slate-600 text-slate-200 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-sky-400" />
                    <span>Panduan Konsep</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>

                  {prog.unlocked && (
                    <button
                      type="button"
                      onClick={() => onEnterTier(tier.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        isCurrent
                          ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                          : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                      }`}
                    >
                      <span>{isCurrent ? 'Jelajahi Peta' : 'Masuk Wilayah'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {isExpanded && (
                <div className="px-6 pb-6 pt-4 border-t border-slate-800/80 grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="text-xs font-semibold text-sky-400">Materi Inti yang Dipelajari</div>
                    <p className="text-sm text-slate-300 leading-relaxed">{tier.guideSummary}</p>
                    <ul className="space-y-1.5 text-xs text-slate-400">
                      {tier.concepts.map((c, idx) => (
                        <li key={c} className="flex items-center gap-2">
                          <span className="font-mono text-amber-400">0{idx + 1}.</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between text-xs gap-2">
                      <span className="text-amber-400 font-semibold shrink-0">Contoh Strategi</span>
                      <span className="font-mono text-slate-200 font-semibold text-right">
                        {tier.exampleProblem}
                      </span>
                    </div>
                    <ol className="space-y-1.5 text-xs text-slate-300 list-decimal list-inside leading-relaxed">
                      {tier.exampleSteps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
