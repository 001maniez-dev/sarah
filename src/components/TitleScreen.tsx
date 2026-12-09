import React, { useState } from 'react';
import { User } from 'firebase/auth';
import {
  Compass,
  GraduationCap,
  LogIn,
  LogOut,
  Play,
  RotateCcw,
  Shield,
  Sword,
  UserPlus,
} from 'lucide-react';
import { GAME_IMAGES } from '../data/gameWorld';
import { HeroSaveState, StartingTierPreset } from '../types/game';

interface TitleScreenProps {
  user: User | null;
  authReady: boolean;
  accountLoading: boolean;
  authError: string | null;
  onEmailSignIn: (email: string, password: string) => Promise<void>;
  onEmailRegister: (name: string, email: string, password: string) => Promise<void>;
  onGoogleSignIn: () => Promise<void>;
  onSignOut: () => void;
  save: HeroSaveState;
  hasExistingProgress: boolean;
  onStartGame: (timedMode: boolean, preset?: StartingTierPreset) => void;
  onResetSave: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  user,
  authReady,
  accountLoading,
  authError,
  onEmailSignIn,
  onEmailRegister,
  onGoogleSignIn,
  onSignOut,
  save,
  hasExistingProgress,
  onStartGame,
  onResetSave,
}) => {
  const [selectedTimed, setSelectedTimed] = useState<boolean>(save.timedMode);
  const [selectedPreset, setSelectedPreset] = useState<StartingTierPreset>('sd');
  const [confirmReset, setConfirmReset] = useState(false);

  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submittingAuth, setSubmittingAuth] = useState(false);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingAuth) return;
    setSubmittingAuth(true);
    try {
      if (authTab === 'register') {
        await onEmailRegister(displayName, email, password);
      } else {
        await onEmailSignIn(email, password);
      }
    } finally {
      setSubmittingAuth(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 flex flex-col">
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-10 lg:py-14 flex flex-col justify-center gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between bg-slate-900/90 border border-slate-800 rounded-xl p-8">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-amber-400 font-medium tracking-wide">
                <span>Kurikulum Indonesia Lengkap</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span>SD, SMP, SMA & SMK Kelas 12</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span>Simpan Progres ke Akun</span>
              </div>

              <h1
                className="text-3xl sm:text-5xl font-bold text-slate-50 leading-tight"
                style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
              >
                Numeria: Aritmatika RPG
              </h1>

              <p className="text-slate-300 text-base leading-relaxed max-w-xl">
                Kendalikan ksatria melintasi peta 2D dan bertarung dengan animasi pixel untuk menguasai
                matematika bertahap dari dasar SD hingga alur Matematika Wajib, SMA Lanjut (Kalkulus),
                dan SMK Terapan kelas 12.
              </p>

              {/* Auth Gate / Account Status */}
              {!authReady || accountLoading ? (
                <div className="p-5 rounded-xl bg-slate-950/70 border border-slate-800 text-sm text-slate-300">
                  {!authReady
                    ? 'Memeriksa sesi akun Anda...'
                    : 'Memuat data perjalanan permainan dari akun...'}
                </div>
              ) : !user ? (
                <div className="p-6 rounded-xl bg-slate-950/80 border border-slate-800 space-y-5">
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div className="text-sm font-semibold text-slate-100">
                      {authTab === 'login' ? 'Masuk ke Akun Anda' : 'Daftar Akun Baru'}
                    </div>

                    <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg">
                      <button
                        type="button"
                        onClick={() => setAuthTab('login')}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          authTab === 'login'
                            ? 'bg-amber-500 text-slate-950 font-semibold'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Masuk Akun
                      </button>
                      <button
                        type="button"
                        onClick={() => setAuthTab('register')}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          authTab === 'register'
                            ? 'bg-amber-500 text-slate-950 font-semibold'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Daftar Baru
                      </button>
                    </div>
                  </div>

                  <form onSubmit={handleAuthSubmit} className="space-y-3.5">
                    {authTab === 'register' && (
                      <div className="space-y-1">
                        <label htmlFor="auth-name" className="block text-xs font-medium text-slate-300">
                          Nama Pahlawan
                        </label>
                        <input
                          id="auth-name"
                          type="text"
                          required
                          minLength={2}
                          maxLength={60}
                          value={displayName}
                          onChange={(e) => setDisplayName(e.target.value)}
                          placeholder="Contoh: Arya Pratama"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 focus:border-amber-500 focus:outline-none text-sm text-slate-100"
                        />
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label htmlFor="auth-email" className="block text-xs font-medium text-slate-300">
                          Email
                        </label>
                        <input
                          id="auth-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="nama@email.com"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 focus:border-amber-500 focus:outline-none text-sm text-slate-100"
                        />
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="auth-password" className="block text-xs font-medium text-slate-300">
                          Kata Sandi
                        </label>
                        <input
                          id="auth-password"
                          type="password"
                          required
                          minLength={6}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Minimal 6 karakter"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 focus:border-amber-500 focus:outline-none text-sm text-slate-100"
                        />
                      </div>
                    </div>

                    {authError && (
                      <div className="text-xs text-red-400 bg-red-950/30 border border-red-500/30 rounded-lg px-3.5 py-2.5 leading-relaxed">
                        {authError}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <button
                        type="submit"
                        disabled={submittingAuth}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {authTab === 'register' ? (
                          <UserPlus className="w-4 h-4" />
                        ) : (
                          <LogIn className="w-4 h-4" />
                        )}
                        <span>
                          {submittingAuth
                            ? 'Memproses...'
                            : authTab === 'register'
                              ? 'Daftar & Mulai Bermain'
                              : 'Masuk Akun'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={onGoogleSignIn}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Atau Masuk dengan Google</span>
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                <>
                  {/* Signed-in User Bar */}
                  <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
                    <div className="min-w-0 space-y-0.5">
                      <div className="text-sm font-semibold text-slate-100 truncate">
                        {user.displayName || user.email?.split('@')[0] || 'Petualang Numeria'}
                      </div>
                      <div className="text-xs text-slate-400 truncate">
                        {user.email} · Progres Tersimpan di Akun
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={onSignOut}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Ganti / Keluar Akun</span>
                    </button>
                  </div>

                  {/* Starting Placement for new accounts */}
                  {!hasExistingProgress && (
                    <div className="space-y-2.5">
                      <div className="text-xs font-medium text-slate-400">Titik Awal Kurikulum</div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {(
                          [
                            { id: 'sd', label: 'Mulai dari Dasar (SD)', sub: 'Urutan lengkap Lv.1' },
                            { id: 'smp', label: 'Masuk Tingkat SMP', sub: 'Buka SD + SMP Lv.6' },
                            { id: 'sma', label: 'Buka Jalur SMA/SMK', sub: 'Wajib, Lanjut & SMK' },
                          ] as { id: StartingTierPreset; label: string; sub: string }[]
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setSelectedPreset(opt.id)}
                            className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                              selectedPreset === opt.id
                                ? 'bg-slate-800 border-amber-500/80 text-slate-50'
                                : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                            }`}
                          >
                            <div className="text-xs font-semibold text-slate-100">{opt.label}</div>
                            <div className="text-[11px] text-slate-400 mt-0.5">{opt.sub}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Rhythm Mode */}
                  <div className="space-y-2.5">
                    <div className="text-xs font-medium text-slate-400">Ritme Pertarungan</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedTimed(false)}
                        className={`text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                          !selectedTimed
                            ? 'bg-slate-800 border-amber-500/80 text-slate-50'
                            : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-semibold text-sm text-slate-100 whitespace-nowrap">
                            Mode Santai
                          </span>
                          <span className="text-xs font-mono tabular-nums text-emerald-400">
                            {!selectedTimed ? 'Dipilih' : 'Tanpa Waktu'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          Berpikir tenang tanpa batas waktu, ideal untuk soal kalkulus atau program linear.
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedTimed(true)}
                        className={`text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                          selectedTimed
                            ? 'bg-slate-800 border-amber-500/80 text-slate-50'
                            : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-semibold text-sm text-slate-100 whitespace-nowrap">
                            Mode Cepat
                          </span>
                          <span className="text-xs font-mono tabular-nums text-amber-400">
                            {selectedTimed ? 'Dipilih' : '12 Detik / Soal'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          Uji ketangkasan berhitung dengan batas 12 detik setiap serangan.
                        </p>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {user && authReady && !accountLoading && (
              <div className="pt-7 mt-7 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onStartGame(selectedTimed, hasExistingProgress ? undefined : selectedPreset)
                    }
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>{hasExistingProgress ? 'Lanjutkan Petualangan' : 'Mulai Petualangan'}</span>
                  </button>

                  {hasExistingProgress && !confirmReset && (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-slate-100 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Mulai Ulang</span>
                    </button>
                  )}

                  {confirmReset && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onResetSave();
                          setConfirmReset(false);
                        }}
                        className="px-4 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Reset Progres Akun
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="px-3 py-2.5 rounded-lg border border-slate-700 text-slate-300 hover:text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Batal
                      </button>
                    </div>
                  )}
                </div>

                {hasExistingProgress && (
                  <div className="text-xs text-slate-400 font-mono tabular-nums">
                    Level {save.level} · {save.gold} Emas · {save.totalCorrect} Soal Benar
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-slate-800 min-h-[340px] flex flex-col justify-end">
            <img
              src={GAME_IMAGES.arena}
              alt="Arena Numeria"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/65 to-slate-950/25" />

            <div className="relative z-10 p-6 flex items-end gap-5">
              <div className="w-24 h-24 rounded-lg overflow-hidden border border-amber-500/40 shrink-0 bg-slate-900">
                <img
                  src={GAME_IMAGES.hero}
                  alt="Ksatria Numeria"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-1.5">
                <div className="text-xs text-amber-400 font-medium">Peta 2D & Pertarungan Pixel</div>
                <div className="text-lg font-semibold text-slate-50" style={{ fontFamily: 'var(--font-display)' }}>
                  Jelajahi & Taklukkan 11 Wilayah
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Daftar akun Anda sendiri atau masuk dengan Google untuk menyimpan progres perjalanan permainan.
                </p>
              </div>
            </div>
          </div>
        </div>

        <section aria-label="Alur kurikulum dan gameplay" className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 text-sm font-semibold">
              <Compass className="w-4 h-4" />
              <span>Karakter & Peta 2D</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Jelajahi peta tiap wilayah, hindari rintangan, temui monster yang berpatroli, dan buka Gerbang Boss.
            </p>
          </div>

          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-sky-400 text-sm font-semibold">
              <GraduationCap className="w-4 h-4" />
              <span>3 Alur SMA & SMK</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Setelah menaklukkan SMP, cabang terbuka ke Matematika Wajib, SMA Lanjut (Kalkulus), dan SMK Terapan.
            </p>
          </div>

          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 text-sm font-semibold">
              <Sword className="w-4 h-4" />
              <span>Pertarungan Pixel</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Animasi tebasan pedang pixel, serangan kritis, dan partikel saat menaklukkan monster dengan matematika.
            </p>
          </div>

          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-amber-300 text-sm font-semibold">
              <Shield className="w-4 h-4" />
              <span>Progres Cloud Akun</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Seluruh statistik belajar, upgrade senjata, dan wilayah terbuka tersimpan otomatis di akun Anda.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};
