import { useCallback, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { Crown, RotateCcw, ShieldAlert } from 'lucide-react';
import { BattleArena } from './components/BattleArena';
import { BestiaryView } from './components/BestiaryView';
import { CurriculumView } from './components/CurriculumView';
import { ForgeView } from './components/ForgeView';
import { TitleScreen } from './components/TitleScreen';
import {
  createInitialSaveState,
  getHeroStats,
  getUpgradeCost,
  spawnEnemyForTier,
  UPGRADES,
  UpgradeDefinition,
} from './data/gameWorld';
import { generateMathQuestion, TIERS } from './data/mathCurriculum';
import {
  auth,
  loadAccountGameSave,
  persistAccountGameSave,
  registerWithEmailAccount,
  signInWithEmailAccount,
  signInWithGoogleAccount,
  signOutGoogleAccount,
  syncPrivateUserProfile,
} from './firebase';
import {
  ActiveEnemy,
  ActiveTab,
  AnswerInputMode,
  FloatingEvent,
  GameScreenState,
  HeroSaveState,
  MathQuestion,
  MonsterTemplate,
  StartingTierPreset,
} from './types/game';
import { soundFx } from './utils/sound';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [accountLoading, setAccountLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [save, setSave] = useState<HeroSaveState>(() => createInitialSaveState('sd'));
  const [hasExistingProgress, setHasExistingProgress] = useState(false);
  const hasCloudDocRef = useRef(false);
  const accountLoadedRef = useRef(false);
  const saveTimerRef = useRef<number | null>(null);
  const latestSaveRef = useRef<HeroSaveState>(save);
  latestSaveRef.current = save;

  const [screen, setScreen] = useState<GameScreenState>('TITLE_MENU');
  const [activeTab, setActiveTab] = useState<ActiveTab>('arena');
  const [inCombat, setInCombat] = useState<boolean>(false);

  const [enemy, setEnemy] = useState<ActiveEnemy>(() => spawnEnemyForTier('sd_1', false, 1));
  const [question, setQuestion] = useState<MathQuestion>(() =>
    generateMathQuestion('sd_1', 0, false)
  );

  const [doubleStrikeActive, setDoubleStrikeActive] = useState(false);
  const [floatingEvents, setFloatingEvents] = useState<FloatingEvent[]>([]);
  const [heroAnim, setHeroAnim] = useState<'idle' | 'lunge' | 'hit'>('idle');
  const [enemyAnim, setEnemyAnim] = useState<'idle' | 'hit'>('idle');
  const [timeLeft, setTimeLeft] = useState(12);
  const [lastRewardBanner, setLastRewardBanner] = useState<string | null>(null);
  const [wrongFeedback, setWrongFeedback] = useState<{
    userAnswer: string;
    correctAnswer: string;
    explanation: string;
    damageTaken: number;
  } | null>(null);
  const [victoryBanner, setVictoryBanner] = useState<{
    tierName: string;
    bossName: string;
    goldEarned: number;
    xpEarned: number;
    unlockedTiers: { id: string; name: string; trackLabel: string }[];
  } | null>(null);

  const spawnNextQuestion = useCallback((tierId: string, kills: number, isBoss: boolean) => {
    setQuestion(generateMathQuestion(tierId, kills, isBoss));
    setTimeLeft(12);
  }, []);

  // Auth Readiness Gate & Account Cloud Save Loader
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);

      if (!nextUser) {
        accountLoadedRef.current = false;
        hasCloudDocRef.current = false;
        setHasExistingProgress(false);
        setSave(createInitialSaveState('sd'));
        setScreen('TITLE_MENU');
        setInCombat(false);
        return;
      }

      setAccountLoading(true);
      setAuthError(null);
      try {
        await syncPrivateUserProfile(nextUser);
        const loaded = await loadAccountGameSave(nextUser.uid);
        hasCloudDocRef.current = loaded.exists;
        setSave(loaded.save);
        const hasProg =
          loaded.exists &&
          (loaded.save.totalSolved > 0 || loaded.save.gold > 0 || loaded.save.level > 1);
        setHasExistingProgress(hasProg);
        setEnemy(spawnEnemyForTier(loaded.save.currentTierId, false, loaded.save.level));
        const kills = loaded.save.tierProgress[loaded.save.currentTierId]?.killsInTier || 0;
        spawnNextQuestion(loaded.save.currentTierId, kills, false);
        accountLoadedRef.current = true;
      } catch (err) {
        setAuthError(
          err instanceof Error
            ? 'Gagal memuat data akun dari server. Silakan coba masuk kembali.'
            : 'Gagal memuat data akun.'
        );
      } finally {
        setAccountLoading(false);
      }
    });

    return () => unsubscribe();
  }, [spawnNextQuestion]);

  // Sync Web Audio & Debounced Firestore Save on state changes
  useEffect(() => {
    soundFx.setEnabled(save.soundEnabled);

    if (!user || !accountLoadedRef.current) return;

    if (save.totalSolved > 0 || save.gold > 0 || save.level > 1) {
      setHasExistingProgress(true);
    }

    if (saveTimerRef.current) {
      window.clearTimeout(saveTimerRef.current);
    }

    saveTimerRef.current = window.setTimeout(() => {
      const mode = hasCloudDocRef.current ? 'update' : 'create_or_overwrite';
      persistAccountGameSave(user.uid, latestSaveRef.current, mode)
        .then(() => {
          hasCloudDocRef.current = true;
        })
        .catch(() => {
          // Handled via structured handleFirestoreError logs
        });
    }, 1200);

    return () => {
      if (saveTimerRef.current) {
        window.clearTimeout(saveTimerRef.current);
      }
    };
  }, [save, user]);

  const flushCloudSave = useCallback(
    async (targetSave: HeroSaveState, forceCreate = false) => {
      if (!user) return;
      if (saveTimerRef.current) {
        window.clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }
      const mode =
        forceCreate || !hasCloudDocRef.current ? 'create_or_overwrite' : 'update';
      await persistAccountGameSave(user.uid, targetSave, mode);
      hasCloudDocRef.current = true;
    },
    [user]
  );

  const mapAuthError = (err: unknown): string => {
    const msg = err instanceof Error ? err.message : '';
    if (msg.includes('auth/operation-not-allowed')) {
      return 'Login Email & Kata Sandi belum diaktifkan di Firebase Console. Aktifkan di Authentication → Sign-in method → Email/Password, atau gunakan tombol Masuk dengan Google.';
    }
    if (msg.includes('auth/email-already-in-use')) {
      return 'Email ini sudah terdaftar. Silakan masuk melalui tab Masuk Akun.';
    }
    if (
      msg.includes('auth/invalid-credential') ||
      msg.includes('auth/wrong-password') ||
      msg.includes('auth/user-not-found')
    ) {
      return 'Email atau kata sandi tidak sesuai.';
    }
    if (msg.includes('auth/weak-password')) {
      return 'Kata sandi terlalu pendek. Gunakan minimal 6 karakter.';
    }
    if (msg.includes('auth/invalid-email')) {
      return 'Format alamat email tidak valid.';
    }
    if (msg.includes('popup-closed-by-user')) {
      return 'Jendela login ditutup sebelum selesai. Silakan coba lagi.';
    }
    return 'Gagal memproses login akun. Silakan periksa kembali data Anda.';
  };

  const handleEmailSignIn = async (email: string, password: string) => {
    setAuthError(null);
    try {
      await signInWithEmailAccount(email, password);
    } catch (err) {
      setAuthError(mapAuthError(err));
    }
  };

  const handleEmailRegister = async (name: string, email: string, password: string) => {
    setAuthError(null);
    try {
      await registerWithEmailAccount(name, email, password);
    } catch (err) {
      setAuthError(mapAuthError(err));
    }
  };

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithGoogleAccount();
    } catch (err) {
      setAuthError(mapAuthError(err));
    }
  };

  const handleSignOut = async () => {
    if (user && accountLoadedRef.current) {
      try {
        await flushCloudSave(latestSaveRef.current);
      } catch {
        // Proceed with sign-out
      }
    }
    await signOutGoogleAccount();
  };

  const pushFloating = useCallback(
    (target: 'enemy' | 'hero', text: string, tone: FloatingEvent['tone']) => {
      const id = `fl_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      setFloatingEvents((prev) => [...prev, { id, target, text, tone }]);
      window.setTimeout(() => {
        setFloatingEvents((prev) => prev.filter((item) => item.id !== id));
      }, 880);
    },
    []
  );

  const triggerHeroAnim = useCallback((anim: 'lunge' | 'hit') => {
    setHeroAnim(anim);
    window.setTimeout(() => setHeroAnim('idle'), 280);
  }, []);

  const triggerEnemyHit = useCallback(() => {
    setEnemyAnim('hit');
    window.setTimeout(() => setEnemyAnim('idle'), 280);
  }, []);

  const handleWrongOutcome = useCallback(
    (userAnswerLabel: string) => {
      soundFx.playWrong();
      triggerHeroAnim('hit');
      const damageTaken = enemy.atk;
      pushFloating('hero', `-${damageTaken} HP`, 'miss');

      setSave((prev) => {
        const nextHp = Math.max(0, prev.currentHp - damageTaken);
        const curTierProg = prev.tierProgress[prev.currentTierId];
        const nextTierProg = {
          ...curTierProg,
          attemptCount: curTierProg.attemptCount + 1,
        };

        if (nextHp === 0) {
          window.setTimeout(() => setScreen('GAME_OVER'), 320);
        }

        return {
          ...prev,
          currentHp: nextHp,
          streak: 0,
          totalSolved: prev.totalSolved + 1,
          tierProgress: {
            ...prev.tierProgress,
            [prev.currentTierId]: nextTierProg,
          },
        };
      });

      setDoubleStrikeActive(false);
      setWrongFeedback({
        userAnswer: userAnswerLabel,
        correctAnswer: question.answer,
        explanation: question.explanation,
        damageTaken,
      });
    },
    [enemy.atk, pushFloating, question.answer, question.explanation, triggerHeroAnim]
  );

  // Countdown timer for Timed Mode during active combat
  useEffect(() => {
    if (
      !user ||
      screen !== 'PLAYING' ||
      activeTab !== 'arena' ||
      !inCombat ||
      !save.timedMode ||
      wrongFeedback
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          handleWrongOutcome('Waktu Habis');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [user, screen, activeTab, inCombat, save.timedMode, wrongFeedback, handleWrongOutcome]);

  const handleStartGame = async (timedMode: boolean, preset?: StartingTierPreset) => {
    if (!user) return;
    if (preset) {
      const fresh = createInitialSaveState(preset);
      fresh.timedMode = timedMode;
      setSave(fresh);
      setEnemy(spawnEnemyForTier(fresh.currentTierId, false, fresh.level));
      spawnNextQuestion(fresh.currentTierId, 0, false);
      await flushCloudSave(fresh, !hasCloudDocRef.current);
    } else {
      const updated = { ...save, timedMode };
      setSave(updated);
      if (!hasCloudDocRef.current) {
        await flushCloudSave(updated, true);
      }
    }
    setScreen('PLAYING');
    setActiveTab('arena');
    setInCombat(false);
    setLastRewardBanner(null);
    setTimeLeft(12);
    setWrongFeedback(null);
  };

  const handleResetSave = async () => {
    if (!user) return;
    const fresh = createInitialSaveState('sd');
    setSave(fresh);
    setHasExistingProgress(false);
    setEnemy(spawnEnemyForTier('sd_1', false, 1));
    spawnNextQuestion('sd_1', 0, false);
    setDoubleStrikeActive(false);
    setInCombat(false);
    setLastRewardBanner(null);
    setWrongFeedback(null);
    await flushCloudSave(fresh, true);
  };

  const handleSelectTier = (tierId: string) => {
    const prog = save.tierProgress[tierId];
    if (!prog || !prog.unlocked) return;
    setSave((prev) => ({ ...prev, currentTierId: tierId }));
    const nextEnemy = spawnEnemyForTier(tierId, false, save.level);
    setEnemy(nextEnemy);
    spawnNextQuestion(tierId, prog.killsInTier, false);
    setWrongFeedback(null);
    setDoubleStrikeActive(false);
    setInCombat(false);
    setLastRewardBanner(null);
    setActiveTab('arena');
  };

  const handleEncounterMonster = (template: MonsterTemplate, entityId: string) => {
    const spawned = spawnEnemyForTier(save.currentTierId, false, save.level, template.id);
    spawned.mapEntityId = entityId;
    setEnemy(spawned);
    const kills = save.tierProgress[save.currentTierId]?.killsInTier || 0;
    spawnNextQuestion(save.currentTierId, kills, false);
    setWrongFeedback(null);
    setDoubleStrikeActive(false);
    setInCombat(true);
  };

  const handleSummonBoss = () => {
    const bossEnemy = spawnEnemyForTier(save.currentTierId, true, save.level);
    setEnemy(bossEnemy);
    const kills = save.tierProgress[save.currentTierId]?.killsInTier || 0;
    spawnNextQuestion(save.currentTierId, kills, true);
    setWrongFeedback(null);
    setDoubleStrikeActive(false);
    setInCombat(true);
  };

  const handleCampHeal = () => {
    const stats = getHeroStats(save);
    soundFx.playHeal();
    setSave((prev) => ({
      ...prev,
      currentHp: stats.maxHp,
      mana: prev.maxMana,
    }));
  };

  const handleUnlockHighSchoolTracks = () => {
    soundFx.playLevelUp();
    setSave((prev) => {
      const nextTierProgress = { ...prev.tierProgress };
      ['sd_1', 'sd_2', 'sd_3', 'smp_4', 'sma_w1', 'sma_s1', 'smk_k1'].forEach((id) => {
        if (nextTierProgress[id]) {
          nextTierProgress[id] = { ...nextTierProgress[id], unlocked: true };
        }
      });
      return {
        ...prev,
        level: Math.max(prev.level, 9),
        tierProgress: nextTierProgress,
      };
    });
  };

  const handleSubmitAnswer = useCallback(
    (rawAnswer: string) => {
      if (wrongFeedback || screen !== 'PLAYING' || !inCombat) return;

      const normalizedInput = rawAnswer.trim().replace(',', '.');
      const parsedUser = Number(normalizedInput);
      const isCorrect =
        rawAnswer.trim() === question.answer ||
        (question.numericAnswer !== null &&
          normalizedInput !== '' &&
          Number.isFinite(parsedUser) &&
          Math.abs(parsedUser - question.numericAnswer) < 0.001);

      if (!isCorrect) {
        handleWrongOutcome(rawAnswer);
        return;
      }

      const stats = getHeroStats(save);
      const nextStreak = save.streak + 1;
      const isCrit = Math.random() < stats.critChance;
      const streakBonus = 1 + Math.min(0.5, Math.floor(nextStreak / 3) * 0.1);
      const strikeMult = doubleStrikeActive ? 2 : 1;
      const critMult = isCrit ? 1.75 : 1;
      const damage = Math.round(stats.baseAtk * streakBonus * strikeMult * critMult);

      soundFx.playHit(isCrit || doubleStrikeActive);
      triggerHeroAnim('lunge');
      triggerEnemyHit();
      pushFloating(
        'enemy',
        isCrit ? `KRITIS -${damage}` : `-${damage}`,
        isCrit || doubleStrikeActive ? 'crit' : 'damage'
      );

      setDoubleStrikeActive(false);

      const remainingEnemyHp = Math.max(0, enemy.currentHp - damage);
      const comboGoldMult = Math.min(3, 1 + Math.floor(nextStreak / 3) * 0.25);

      if (remainingEnemyHp > 0) {
        setEnemy((prev) => ({ ...prev, currentHp: remainingEnemyHp }));
        setSave((prev) => {
          const curTierProg = prev.tierProgress[prev.currentTierId];
          return {
            ...prev,
            streak: nextStreak,
            bestStreak: Math.max(prev.bestStreak, nextStreak),
            mana: Math.min(prev.maxMana, prev.mana + 1),
            totalSolved: prev.totalSolved + 1,
            totalCorrect: prev.totalCorrect + 1,
            tierProgress: {
              ...prev.tierProgress,
              [prev.currentTierId]: {
                ...curTierProg,
                correctCount: curTierProg.correctCount + 1,
                attemptCount: curTierProg.attemptCount + 1,
              },
            },
          };
        });
        spawnNextQuestion(
          save.currentTierId,
          save.tierProgress[save.currentTierId].killsInTier,
          enemy.template.isBoss
        );
      } else {
        const goldEarned = Math.round(enemy.goldReward * stats.rewardMultiplier * comboGoldMult);
        const xpEarned = Math.round(enemy.xpReward * stats.rewardMultiplier);

        soundFx.playVictory();
        window.setTimeout(() => soundFx.playCoin(), 140);
        pushFloating('enemy', `+${goldEarned} Emas`, 'gold');

        let leveledUp = false;
        let nextLevel = save.level;
        let nextXp = save.xp + xpEarned;
        let nextXpToNext = save.xpToNext;
        while (nextXp >= nextXpToNext) {
          nextXp -= nextXpToNext;
          nextLevel += 1;
          nextXpToNext = Math.round(nextXpToNext * 1.35 + 25);
          leveledUp = true;
        }

        if (leveledUp) {
          window.setTimeout(() => soundFx.playLevelUp(), 240);
        }

        const wasBoss = enemy.template.isBoss;
        const currentTierId = save.currentTierId;
        const curTierObj = TIERS.find((t) => t.id === currentTierId);
        const unlockIds = wasBoss && curTierObj ? curTierObj.unlocks : [];

        const newlyUnlocked: { id: string; name: string; trackLabel: string }[] = [];
        for (const uid of unlockIds) {
          if (!save.tierProgress[uid]?.unlocked) {
            const uObj = TIERS.find((t) => t.id === uid);
            if (uObj) {
              newlyUnlocked.push({ id: uObj.id, name: uObj.name, trackLabel: uObj.trackLabel });
            }
          }
        }

        setSave((prev) => {
          const updatedStats = getHeroStats({ ...prev, level: nextLevel });
          const curTierProg = prev.tierProgress[currentTierId];
          const updatedBestiary = {
            ...curTierProg.bestiaryKills,
            [enemy.template.id]: (curTierProg.bestiaryKills[enemy.template.id] || 0) + 1,
          };

          const updatedTierProgress = {
            ...prev.tierProgress,
            [currentTierId]: {
              ...curTierProg,
              killsInTier: wasBoss ? curTierProg.killsInTier : curTierProg.killsInTier + 1,
              bossDefeated: curTierProg.bossDefeated || wasBoss,
              correctCount: curTierProg.correctCount + 1,
              attemptCount: curTierProg.attemptCount + 1,
              bestiaryKills: updatedBestiary,
            },
          };

          for (const uid of unlockIds) {
            if (updatedTierProgress[uid]) {
              updatedTierProgress[uid] = {
                ...updatedTierProgress[uid],
                unlocked: true,
              };
            }
          }

          return {
            ...prev,
            level: nextLevel,
            xp: nextXp,
            xpToNext: nextXpToNext,
            gold: prev.gold + goldEarned,
            currentHp: leveledUp ? updatedStats.maxHp : Math.min(updatedStats.maxHp, prev.currentHp + 6),
            mana: Math.min(prev.maxMana, prev.mana + 1),
            streak: nextStreak,
            bestStreak: Math.max(prev.bestStreak, nextStreak),
            totalSolved: prev.totalSolved + 1,
            totalCorrect: prev.totalCorrect + 1,
            tierProgress: updatedTierProgress,
          };
        });

        if (wasBoss) {
          setVictoryBanner({
            tierName: curTierObj?.name || '',
            bossName: enemy.template.name,
            goldEarned,
            xpEarned,
            unlockedTiers: newlyUnlocked,
          });
          setInCombat(false);
          setScreen('TIER_VICTORY');
        } else {
          setLastRewardBanner(
            `${enemy.template.name} dikalahkan! +${goldEarned} Emas · +${xpEarned} XP${
              leveledUp ? ` · Naik ke Level ${nextLevel}!` : ''
            }`
          );
          setInCombat(false);
        }
      }
    },
    [
      doubleStrikeActive,
      enemy,
      handleWrongOutcome,
      inCombat,
      pushFloating,
      question.answer,
      question.numericAnswer,
      save,
      screen,
      spawnNextQuestion,
      triggerEnemyHit,
      triggerHeroAnim,
      wrongFeedback,
    ]
  );

  const handleContinueAfterWrong = useCallback(() => {
    setWrongFeedback(null);
    spawnNextQuestion(
      save.currentTierId,
      save.tierProgress[save.currentTierId].killsInTier,
      enemy.template.isBoss
    );
  }, [enemy.template.isBoss, save.currentTierId, save.tierProgress, spawnNextQuestion]);

  const handleUseDoubleStrike = () => {
    if (save.mana < 2 || doubleStrikeActive) return;
    soundFx.playHit(true);
    setSave((prev) => ({ ...prev, mana: prev.mana - 2 }));
    setDoubleStrikeActive(true);
  };

  const handleUseHealPotion = () => {
    const stats = getHeroStats(save);
    if (save.mana < 2 || save.currentHp >= stats.maxHp) return;
    const healAmount = Math.round(stats.maxHp * 0.35);
    soundFx.playHeal();
    pushFloating('hero', `+${healAmount} HP`, 'heal');
    setSave((prev) => ({
      ...prev,
      mana: prev.mana - 2,
      currentHp: Math.min(stats.maxHp, prev.currentHp + healAmount),
    }));
  };

  const handleBuyUpgrade = (key: UpgradeDefinition['key']) => {
    const def = UPGRADES.find((u) => u.key === key);
    if (!def) return;
    const curLvl = save.upgrades[key];
    if (curLvl >= def.maxLevel) return;
    const cost = getUpgradeCost(def, curLvl);
    if (save.gold < cost) return;

    soundFx.playCoin();
    setSave((prev) => {
      const nextSave: HeroSaveState = {
        ...prev,
        gold: prev.gold - cost,
        upgrades: {
          ...prev.upgrades,
          [key]: curLvl + 1,
        },
      };
      if (key === 'armor') {
        nextSave.currentHp = Math.min(getHeroStats(nextSave).maxHp, prev.currentHp + 30);
      }
      return nextSave;
    });
  };

  const handleRecoverFromDefeat = () => {
    const stats = getHeroStats(save);
    soundFx.playHeal();
    setSave((prev) => ({
      ...prev,
      currentHp: stats.maxHp,
      mana: prev.maxMana,
      streak: 0,
    }));
    setWrongFeedback(null);
    setInCombat(false);
    setScreen('PLAYING');
  };

  const handleContinueAfterBoss = (targetTierId: string | null) => {
    const nextId = targetTierId || save.currentTierId;
    setSave((prev) => ({ ...prev, currentTierId: nextId }));
    const nextEnemy = spawnEnemyForTier(nextId, false, save.level);
    setEnemy(nextEnemy);
    const kills = save.tierProgress[nextId]?.killsInTier || 0;
    spawnNextQuestion(nextId, kills, false);
    setVictoryBanner(null);
    setInCombat(false);
    setScreen('PLAYING');
  };

  const handleReturnToTitle = async () => {
    if (user && accountLoadedRef.current) {
      flushCloudSave(latestSaveRef.current).catch(() => {});
    }
    setScreen('TITLE_MENU');
  };

  // Strict Auth Gate: Always show TitleScreen / Login until authenticated & started
  if (!user || screen === 'TITLE_MENU') {
    return (
      <TitleScreen
        user={user}
        authReady={authReady}
        accountLoading={accountLoading}
        authError={authError}
        onEmailSignIn={handleEmailSignIn}
        onEmailRegister={handleEmailRegister}
        onGoogleSignIn={handleGoogleSignIn}
        onSignOut={handleSignOut}
        save={save}
        hasExistingProgress={hasExistingProgress}
        onStartGame={handleStartGame}
        onResetSave={handleResetSave}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="border-b border-slate-800 bg-slate-950/90 sticky top-0 z-30 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => {
              setActiveTab('arena');
              setInCombat(false);
            }}
            className="text-lg font-bold tracking-tight text-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Numeria
          </button>

          <nav className="flex items-center gap-5 sm:gap-7 text-sm font-medium overflow-x-auto">
            {(
              [
                { id: 'arena', label: 'Peta & Arena' },
                { id: 'forge', label: 'Bengkel' },
                { id: 'curriculum', label: 'Kurikulum' },
                { id: 'bestiary', label: 'Bestiari' },
              ] as { id: ActiveTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? 'border-amber-400 text-slate-50'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleReturnToTitle}
              className="px-4 py-2 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Menu & Akun
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-7">
        {activeTab === 'arena' && (
          <BattleArena
            save={save}
            inCombat={inCombat}
            enemy={enemy}
            question={question}
            floatingEvents={floatingEvents}
            heroAnim={heroAnim}
            enemyAnim={enemyAnim}
            doubleStrikeActive={doubleStrikeActive}
            lastRewardBanner={lastRewardBanner}
            wrongFeedback={wrongFeedback}
            timeLeft={timeLeft}
            onSelectTier={handleSelectTier}
            onEncounterMonster={handleEncounterMonster}
            onSummonBoss={handleSummonBoss}
            onRetreatToMap={() => {
              setInCombat(false);
              setWrongFeedback(null);
            }}
            onCampHeal={handleCampHeal}
            onOpenForge={() => setActiveTab('forge')}
            onSubmitAnswer={handleSubmitAnswer}
            onContinueAfterWrong={handleContinueAfterWrong}
            onUseDoubleStrike={handleUseDoubleStrike}
            onUseHealPotion={handleUseHealPotion}
            onToggleSound={() => setSave((p) => ({ ...p, soundEnabled: !p.soundEnabled }))}
            onToggleTimedMode={() => {
              setSave((p) => ({ ...p, timedMode: !p.timedMode }));
              setTimeLeft(12);
            }}
            onToggleInputMode={(mode: AnswerInputMode) =>
              setSave((p) => ({ ...p, inputMode: mode }))
            }
          />
        )}

        {activeTab === 'forge' && (
          <ForgeView save={save} onBuyUpgrade={handleBuyUpgrade} onCampRest={handleCampHeal} />
        )}

        {activeTab === 'curriculum' && (
          <CurriculumView
            save={save}
            onEnterTier={handleSelectTier}
            onUnlockHighSchoolTracks={handleUnlockHighSchoolTracks}
          />
        )}

        {activeTab === 'bestiary' && <BestiaryView save={save} />}
      </main>

      {/* Boss Victory Modal with Multi-Branch SMA/SMK Track Choices */}
      {screen === 'TIER_VICTORY' && victoryBanner && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-6"
        >
          <div className="bg-slate-900 border border-amber-500/60 rounded-xl max-w-lg w-full p-7 space-y-6">
            <div className="flex items-center gap-3 text-amber-400">
              <Crown className="w-6 h-6" />
              <div className="text-xs font-semibold">Boss Wilayah Ditaklukkan</div>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-50" style={{ fontFamily: 'var(--font-display)' }}>
                {victoryBanner.bossName} Kalah
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Kamu telah menuntaskan tantangan di{' '}
                <span className="text-slate-100 font-medium">{victoryBanner.tierName}</span>.
                {victoryBanner.unlockedTiers.length > 0
                  ? ' Wilayah baru telah terbuka! Pilih tujuan selanjutnya:'
                  : ' Kamu dapat terus berlatih di wilayah ini atau memilih alur lain di Kurikulum.'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 bg-slate-950 border border-slate-800 rounded-lg p-4 font-mono tabular-nums text-sm">
              <div>
                <div className="text-xs text-slate-400 font-sans">Hadiah Emas</div>
                <div className="text-amber-400 font-bold">+{victoryBanner.goldEarned} Emas</div>
              </div>
              <div>
                <div className="text-xs text-slate-400 font-sans">Pengalaman</div>
                <div className="text-sky-400 font-bold">+{victoryBanner.xpEarned} XP</div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              {victoryBanner.unlockedTiers.map((ut) => (
                <button
                  key={ut.id}
                  type="button"
                  onClick={() => handleContinueAfterBoss(ut.id)}
                  className="w-full px-4 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer text-left flex items-center justify-between"
                >
                  <span>Masuk: {ut.name}</span>
                  <span className="text-xs font-medium opacity-80">{ut.trackLabel}</span>
                </button>
              ))}

              <button
                type="button"
                onClick={() => handleContinueAfterBoss(null)}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-700 hover:border-slate-600 text-slate-200 font-medium text-sm transition-colors cursor-pointer"
              >
                Kembali ke Peta {victoryBanner.tierName}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Game Over / Camp Recovery Modal */}
      {screen === 'GAME_OVER' && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-6"
        >
          <div className="bg-slate-900 border border-red-500/40 rounded-xl max-w-md w-full p-7 space-y-6">
            <div className="flex items-center gap-3 text-red-400">
              <ShieldAlert className="w-6 h-6" />
              <div className="text-xs font-semibold">Pahlawan Terluka</div>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-50" style={{ fontFamily: 'var(--font-display)' }}>
                Mundur ke Perkemahan
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                HP kamu habis saat melawan {enemy.template.name}. Semua emas, level, dan perlengkapanmu tetap
                aman di akun. Pulihkan tenaga di perkemahan sebelum melanjutkan eksplorasi peta.
              </p>
            </div>

            <button
              type="button"
              onClick={handleRecoverFromDefeat}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Bangkit Kembali di Peta</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
