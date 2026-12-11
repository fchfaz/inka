/**
 * Backup reminder.
 *
 * Inka is offline-first: all data lives in this browser. This module tracks when
 * the user last exported a backup and decides whether to nudge them.
 *
 * Persistence uses `localStorage`, which may be missing (SSR/tests), blocked
 * (private mode, disabled cookies) or full (quota). Every storage access is
 * therefore guarded: failures never throw to the caller, they degrade to
 * "no reminder" and are reported through `console.warn` in development.
 */

const LAST = 'inka_last_backup';
const FIRST = 'inka_first_seen';
const SNOOZE = 'inka_backup_snooze_until';

export const REMIND_AFTER_DAYS = 14;
export const SNOOZE_DAYS = 3;
const DAY = 86_400_000;

type Store = Pick<Storage, 'getItem' | 'setItem'>;

function warn(action: string, key: string, err: unknown): void {
  if (import.meta.env?.DEV) console.warn(`[backupReminder] ${action} "${key}" failed:`, err);
}

/** Returns `localStorage`, or `null` when it is unavailable or access throws. */
function store(): Store | null {
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch (err) {
    warn('access', 'localStorage', err);
    return null;
  }
}

/** Reads a numeric timestamp; returns `null` if absent, malformed or unreadable. */
function read(s: Store | null, key: string): number | null {
  try {
    const v = s?.getItem(key);
    const n = v ? Number(v) : NaN;
    return Number.isFinite(n) ? n : null;
  } catch (err) {
    warn('read', key, err);
    return null;
  }
}

/** Writes a numeric timestamp. Returns `false` (never throws) if it could not be stored. */
function write(s: Store | null, key: string, value: number): boolean {
  if (!s || !Number.isFinite(value)) return false;
  try {
    s.setItem(key, String(value));
    return true;
  } catch (err) {
    // Quota exceeded or storage blocked: the reminder simply won't persist.
    warn('write', key, err);
    return false;
  }
}

/** Records the first time the app was opened (only once). */
export function ensureFirstSeen(now = Date.now(), s: Store | null = store()): void {
  if (read(s, FIRST) === null) write(s, FIRST, now);
}

/** Call after a successful backup export: resets the timer and clears any snooze. */
export function markBackupDone(now = Date.now(), s: Store | null = store()): void {
  write(s, LAST, now);
  write(s, SNOOZE, 0);
}

/** Hides the reminder for `SNOOZE_DAYS` days. */
export function snoozeBackupReminder(now = Date.now(), s: Store | null = store()): void {
  write(s, SNOOZE, now + SNOOZE_DAYS * DAY);
}

export interface Reminder {
  /** True when the reminder banner should be shown. */
  remind: boolean;
  /** True when the user has never made a backup. */
  never: boolean;
  /** Whole days since the last backup (or since first use if none), never negative. */
  days: number;
}

/**
 * Decides whether to remind the user to back up.
 * @param hasData whether there is anything worth backing up (no data -> no reminder)
 */
export function backupReminder(hasData: boolean, now = Date.now(), s: Store | null = store()): Reminder {
  const last = read(s, LAST);
  const first = read(s, FIRST) ?? now;
  const days = Math.floor((now - (last ?? first)) / DAY);
  const snoozed = (read(s, SNOOZE) ?? 0) > now;
  return { remind: hasData && !snoozed && days >= REMIND_AFTER_DAYS, never: last === null, days: Math.max(days, 0) };
}
