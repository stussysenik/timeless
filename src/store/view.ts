import { createSignal } from "solid-js";

const STORAGE_KEY = "timeless-view";

export type ViewMode = "grid" | "magazine";

function load(): ViewMode {
  if (typeof window === "undefined") return "grid";
  try {
    if (localStorage.getItem(STORAGE_KEY) === "magazine") return "magazine";
  } catch {
    /* privacy-mode / SSR */
  }
  return "grid";
}

function persist(mode: ViewMode) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    /* ignore */
  }
}

const [mode, setMode] = createSignal<ViewMode>("grid");

export function useViewMode() {
  if (typeof window !== "undefined") {
    const saved = load();
    if (saved !== mode()) setMode(saved);
  }

  const set = (next: ViewMode) => {
    setMode(next);
    persist(next);
  };
  const toggle = () => set(mode() === "grid" ? "magazine" : "grid");
  return { mode, setMode: set, toggle };
}
