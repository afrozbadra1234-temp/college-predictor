"use client";

import { useEffect, useState } from "react";

/**
 * Saved colleges are stored locally in the visitor's browser.
 * No account, login or server-side user data is required.
 */

const STORAGE_KEY = "iit-discovery:saved-college-ids";
const CHANGE_EVENT = "iit-discovery:saved-changed";

function readIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === "string");
  } catch {
    return [];
  }
}

function writeIds(ids: string[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Storage may be unavailable (private mode / quota); the in-memory
    // state still works for the current session.
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
}

export function getSavedIds(): string[] {
  return readIds();
}

export function isCollegeSaved(collegeId: string): boolean {
  return readIds().includes(collegeId);
}

/** Adds/removes a college. Returns the new saved state (true = saved). */
export function toggleSavedCollege(collegeId: string): boolean {
  const ids = readIds();
  const exists = ids.includes(collegeId);
  const next = exists
    ? ids.filter((id) => id !== collegeId)
    : [collegeId, ...ids];
  writeIds(next);
  return !exists;
}

export function removeSavedCollege(collegeId: string): void {
  writeIds(readIds().filter((id) => id !== collegeId));
}

/** React hook that stays in sync with localStorage and other tabs. */
export function useSavedIds(): string[] {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => setIds(readIds());
    sync();

    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) sync();
    };

    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return ids;
}
