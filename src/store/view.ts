import { createSignal } from "solid-js";

const STORAGE_KEY = "timeless-view";

export type ViewMode = "grid" | "magazine";

function load(): ViewMode {
  if (typeof window === "undefined") return "grid";
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    if (val === "magazine" || val === "grid") return val;
  } catch {}
  return "grid";
}

function persist(mode: ViewMode) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {}
}

const [mode, setMode] = createSignal<ViewMode>(load());

export function useViewMode() {
  if (typeof window !== "undefined") {
    const stored = load();
    if (stored !== mode()) {
      setMode(stored);
    }
  }

  const set = (next: ViewMode) => {
    setMode(next);
    persist(next);
  };
  const toggle = () => set(mode() === "grid" ? "magazine" : "grid");
  return { mode, setMode: set, toggle };
}
