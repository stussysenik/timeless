// View mode for the feed — grid (scan many) vs magazine (editorial spread).
// localStorage-backed, per-device. Same idiom as garage.ts.
import { createSignal } from "solid-js";

const STORAGE_KEY = "timeless-view";

export type ViewMode = "grid" | "magazine";

function load(): ViewMode {
  try {
    if (localStorage.getItem(STORAGE_KEY) === "magazine") return "magazine";
  } catch {
    /* privacy-mode / SSR */
  }
  return "grid";
}

function persist(mode: ViewMode) {
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    /* ignore */
  }
}

const [mode, setMode] = createSignal<ViewMode>(load());

export function useViewMode() {
  const set = (next: ViewMode) => {
    setMode(next);
    persist(next);
  };
  const toggle = () => set(mode() === "grid" ? "magazine" : "grid");
  return { mode, setMode: set, toggle };
}
