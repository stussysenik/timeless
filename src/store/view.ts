import { createSignal } from "solid-js";

const STORAGE_KEY = "timeless-view";

export type ViewMode = "grid" | "magazine";

export function loadViewMode(): ViewMode {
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

const [mode, setMode] = createSignal<ViewMode>("grid");

export function useViewMode() {
  const set = (next: ViewMode) => {
    setMode(next);
    persist(next);
  };
  const toggle = () => set(mode() === "grid" ? "magazine" : "grid");
  return { mode, setMode: set, toggle };
}
