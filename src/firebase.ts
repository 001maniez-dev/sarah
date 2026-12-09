import { initializeApp } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  getDocFromServer,
  getFirestore,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import { createInitialSaveState } from './data/gameWorld';
import { TIERS } from './data/mathCurriculum';
import { HeroSaveState } from './types/game';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration. Client appears offline.');
    }
  }
}
testConnection();

export async function registerWithEmailAccount(
  displayName: string,
  email: string,
  password: string
) {
  const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
  const cleanName = displayName.trim().slice(0, 100) || email.split('@')[0] || 'Petualang';
  await updateProfile(cred.user, { displayName: cleanName });
  await syncPrivateUserProfile(cred.user, cleanName);
  return cred.user;
}

export async function signInWithEmailAccount(email: string, password: string) {
  return signInWithEmailAndPassword(auth, email.trim(), password);
}

export async function signInWithGoogleAccount() {
  return signInWithPopup(auth, googleProvider);
}

export async function signOutGoogleAccount() {
  return signOut(auth);
}

export async function syncPrivateUserProfile(user: User, overrideName?: string): Promise<void> {
  const path = `users/${user.uid}/private/profile`;
  const profileRef = doc(db, 'users', user.uid, 'private', 'profile');

  const resolvedName = (
    overrideName ||
    user.displayName ||
    user.email?.split('@')[0] ||
    'Petualang'
  )
    .trim()
    .slice(0, 100);
  const safeEmail = (user.email || 'user@example.com').trim().slice(0, 254);
  const safePhoto = user.photoURL ? user.photoURL.slice(0, 500) : undefined;

  try {
    const snap = await getDoc(profileRef);
    if (!snap.exists()) {
      const payload: Record<string, unknown> = {
        ownerId: user.uid,
        displayName: resolvedName,
        email: safeEmail,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (safePhoto) payload.photoURL = safePhoto;
      await setDoc(profileRef, payload);
    } else {
      const existingData = snap.data() as { displayName?: string };
      const finalName = overrideName || user.displayName || existingData.displayName || resolvedName;
      const updatePayload: Record<string, unknown> = {
        displayName: finalName.trim().slice(0, 100),
        email: safeEmail,
        updatedAt: serverTimestamp(),
      };
      if (safePhoto) updatePayload.photoURL = safePhoto;
      await updateDoc(profileRef, updatePayload);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

const ALLOWED_TIER_KEYS = TIERS.map((t) => t.id);

function sanitizeSaveForFirestore(uid: string, save: HeroSaveState) {
  const clampInt = (val: number, min: number, max: number) =>
    Math.max(min, Math.min(max, Math.round(Number.isFinite(val) ? val : min)));

  const sanitizedTierProgress: Record<string, unknown> = {};
  for (const key of ALLOWED_TIER_KEYS) {
    const tp = save.tierProgress[key];
    if (tp) {
      sanitizedTierProgress[key] = {
        unlocked: Boolean(tp.unlocked),
        killsInTier: clampInt(tp.killsInTier, 0, 100000),
        bossDefeated: Boolean(tp.bossDefeated),
        correctCount: clampInt(tp.correctCount, 0, 10000000),
        attemptCount: clampInt(tp.attemptCount, 0, 10000000),
        bestiaryKills: tp.bestiaryKills || {},
      };
    }
  }

  const validTierId = ALLOWED_TIER_KEYS.includes(save.currentTierId) ? save.currentTierId : 'sd_1';

  return {
    ownerId: uid,
    level: clampInt(save.level, 1, 500),
    xp: clampInt(save.xp, 0, 100000000),
    xpToNext: clampInt(save.xpToNext, 1, 100000000),
    gold: clampInt(save.gold, 0, 100000000),
    currentHp: clampInt(save.currentHp, 0, 100000),
    mana: clampInt(save.mana, 0, 100),
    maxMana: clampInt(save.maxMana, 1, 100),
    currentTierId: validTierId,
    streak: clampInt(save.streak, 0, 100000),
    bestStreak: clampInt(save.bestStreak, 0, 100000),
    totalSolved: clampInt(save.totalSolved, 0, 10000000),
    totalCorrect: clampInt(save.totalCorrect, 0, 10000000),
    upgrades: {
      sword: clampInt(save.upgrades.sword, 0, 100),
      armor: clampInt(save.upgrades.armor, 0, 100),
      wisdom: clampInt(save.upgrades.wisdom, 0, 100),
      crit: clampInt(save.upgrades.crit, 0, 100),
    },
    tierProgress: sanitizedTierProgress,
    soundEnabled: Boolean(save.soundEnabled),
    timedMode: Boolean(save.timedMode),
    inputMode: save.inputMode === 'typing' ? 'typing' : 'choices',
  };
}

export async function loadAccountGameSave(
  uid: string
): Promise<{ exists: boolean; save: HeroSaveState }> {
  const path = `users/${uid}/gameSaves/main`;
  const saveRef = doc(db, 'users', uid, 'gameSaves', 'main');
  try {
    const snap = await getDoc(saveRef);
    if (!snap.exists()) {
      return { exists: false, save: createInitialSaveState('sd') };
    }
    const raw = snap.data() as Partial<HeroSaveState>;
    const base = createInitialSaveState('sd');
    const mergedTierProgress = { ...base.tierProgress };

    if (raw.tierProgress) {
      for (const tier of TIERS) {
        if (raw.tierProgress[tier.id]) {
          mergedTierProgress[tier.id] = {
            ...base.tierProgress[tier.id],
            ...raw.tierProgress[tier.id],
            bestiaryKills: {
              ...(raw.tierProgress[tier.id].bestiaryKills || {}),
            },
          };
        }
      }
    }

    const validTierId =
      raw.currentTierId && mergedTierProgress[raw.currentTierId]
        ? raw.currentTierId
        : base.currentTierId;

    const merged: HeroSaveState = {
      ...base,
      ...raw,
      currentTierId: validTierId,
      upgrades: { ...base.upgrades, ...(raw.upgrades || {}) },
      tierProgress: mergedTierProgress,
    };

    return { exists: true, save: merged };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function persistAccountGameSave(
  uid: string,
  save: HeroSaveState,
  mode: 'create_or_overwrite' | 'update'
): Promise<void> {
  const path = `users/${uid}/gameSaves/main`;
  const saveRef = doc(db, 'users', uid, 'gameSaves', 'main');
  const clean = sanitizeSaveForFirestore(uid, save);

  try {
    if (mode === 'create_or_overwrite') {
      await setDoc(saveRef, {
        ...clean,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      const { ownerId: _omitOwner, ...mutableFields } = clean;
      await updateDoc(saveRef, {
        ...mutableFields,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(
      error,
      mode === 'create_or_overwrite' ? OperationType.CREATE : OperationType.UPDATE,
      path
    );
  }
}
