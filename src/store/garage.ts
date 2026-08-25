// Garage — the user's relationship to cars. localStorage-backed, per-device.
// This is the social layer's source of truth and the moat: owner-verified
// reality (what actually broke, what it actually cost) compounds the core
// repair-intelligence data. Statuses map to the ownership lifecycle:
//   wanted → eyeing it · owned · sold → past ownership, verdict still valuable
import { createMemo, createSignal } from "solid-js";

const STORAGE_KEY = "timeless-garage";

export type GarageStatus = "wanted" | "owned" | "sold";

/**
 * The owner's ground-truth verdict on a car they've lived with. This is the
 * compounding data: each real-world confirmation (or correction) of the
 * deterministic projection makes the model more trustworthy for everyone.
 */
export interface OwnerVerdict {
  would_recommend: boolean;
  annual_cost_czk: number | null;
  note: string;
  logged_at: string;
}

export interface GarageEntry {
  car_id: string;
  status: GarageStatus;
  added_at: string;
  verdict: OwnerVerdict | null;
}

export type GarageMap = Record<string, GarageEntry>;

function load(): GarageMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? (parsed as GarageMap) : {};
  } catch {
    return {};
  }
}

function persist(map: GarageMap) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    /* ignore quota / privacy-mode errors */
  }
}

const [garage, setGarage] = createSignal<GarageMap>(load());

if (typeof window !== "undefined") {
  window.addEventListener("storage", () => {
    setGarage(load());
  });
}

export function useGarage() {
  if (typeof window !== "undefined") {
    const saved = load();
    if (JSON.stringify(saved) !== JSON.stringify(garage())) {
      setGarage(saved);
    }
  }

  const entries = createMemo(() => Object.values(garage()));

  const count = createMemo(() => entries().length);

  const has = (id: string) => Boolean(garage()[id]);

  const add = (id: string, status: GarageStatus = "wanted") => {
    setGarage((prev) => {
      if (prev[id]) return prev;
      const entry: GarageEntry = { car_id: id, status, added_at: new Date().toISOString(), verdict: null };
      const next = { ...prev, [id]: entry };
      persist(next);
      return next;
    });
  };

  const remove = (id: string) => {
    setGarage((prev) => {
      if (!prev[id]) return prev;
      const next = { ...prev };
      delete next[id];
      persist(next);
      return next;
    });
  };

  const toggle = (id: string) => {
    setGarage((prev) => {
      const existing = prev[id];
      if (existing) {
        const next = { ...prev };
        delete next[id];
        persist(next);
        return next;
      }
      const entry: GarageEntry = {
        car_id: id,
        status: "wanted",
        added_at: new Date().toISOString(),
        verdict: null,
      };
      const next = { ...prev, [id]: entry };
      persist(next);
      return next;
    });
  };

  const setStatus = (id: string, status: GarageStatus) => {
    setGarage((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      const next = { ...prev, [id]: { ...existing, status } };
      persist(next);
      return next;
    });
  };

  const setVerdict = (id: string, verdict: Omit<OwnerVerdict, "logged_at">) => {
    setGarage((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      const next = {
        ...prev,
        [id]: { ...existing, verdict: { ...verdict, logged_at: new Date().toISOString() } },
      };
      persist(next);
      return next;
    });
  };

  return { garage, entries, count, has, add, remove, toggle, setStatus, setVerdict };
}

export { garage };
