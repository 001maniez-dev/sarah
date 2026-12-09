# Security Specification — Numeria: Aritmatika RPG

## 1. Data Invariants
1. **Single-Owner Isolation**: A user's private profile (`/users/{userId}/private/{docId}`) and game save (`/users/{userId}/gameSaves/{saveId}`) can only be read, created, updated, or deleted by the authenticated user whose `request.auth.uid == userId` (supports Email/Password and Google Auth).
2. **Identity Integrity**: Every document must carry `ownerId == request.auth.uid`, and `ownerId` is immutable after creation.
3. **Temporal Integrity**: `createdAt` must equal `request.time` on creation and remain immutable on updates; `updatedAt` must equal `request.time` on both creation and updates.
4. **Strict Schema Enforcement**: Shadow/ghost fields are rejected via `keys().hasOnly(...)` on create and `affectedKeys().hasOnly(...)` on update. All string fields enforce bounded `.size()`, and all integer stats enforce realistic non-negative boundaries.
5. **Path Hardening**: All path variables (`userId`, `docId`, `saveId`) must pass `isValidId()`, and `docId` is restricted to `'profile'` while `saveId` is restricted to `'main'`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. Unauthenticated read/write to `/users/uid1/gameSaves/main` -> `PERMISSION_DENIED`.
2. Authenticated user `uid2` reading `/users/uid1/private/profile` -> `PERMISSION_DENIED` (PII isolation).
3. Authenticated user `uid2` writing `/users/uid1/gameSaves/main` with `ownerId: "uid2"` -> `PERMISSION_DENIED`.
4. Unverified email user (`email_verified: false`) writing their own `gameSaves/main` -> `PERMISSION_DENIED`.
5. Creating `gameSaves/main` with extra ghost field `isAdmin: true` -> `PERMISSION_DENIED`.
6. Updating `gameSaves/main` while attempting to mutate `ownerId` or `createdAt` -> `PERMISSION_DENIED`.
7. Creating `gameSaves/main` with client-forged `createdAt` timestamp not equal to `request.time` -> `PERMISSION_DENIED`.
8. Updating `gameSaves/main` with negative `gold: -500` or string `level: "99"` -> `PERMISSION_DENIED`.
9. Injecting oversized 5KB string into `currentTierId` or `displayName` -> `PERMISSION_DENIED`.
10. Injecting invalid `inputMode: "cheat"` outside `['choices', 'typing']` -> `PERMISSION_DENIED`.
11. Injecting unknown tier key `"hacked_tier"` into `tierProgress` map -> `PERMISSION_DENIED`.
12. Querying `list` on `/users/uid1/gameSaves` as any user -> `PERMISSION_DENIED` (single-document `get` only).
