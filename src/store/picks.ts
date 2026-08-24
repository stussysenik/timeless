// Saved picks — a localStorage-backed signal. Persists the user's starred cars
// across sessions. Pure UI state; the cars themselves live in the feed.
import { createSignal } from "solid-js";

const STORAGE_KEY = "timeless-picks";

function load(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function persist(ids: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    /* ignore quota / privacy-mode errors */
  }
}

const [picks, setPicks] = createSignal<string[]>(load());

export function usePicks() {
  const toggle = (id: string) => {
    setPicks((prev) => {
      const next = prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id];
      persist(next);
      return next;
    });
  };
  const has = (id: string) => picks().includes(id);
  return { picks, toggle, has };
}

export { picks };
