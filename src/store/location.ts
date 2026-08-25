// User location for the "Near me" distribution filter. localStorage-backed,
// per-device. Lets the feed distinguish the national catalog (the database)
// from what's actually distributable nearby. Same idiom as garage.ts.
import { createSignal } from "solid-js";

const STORAGE_KEY = "timeless-location";
const DEFAULT_RADIUS_KM = 50;

export interface Coords {
  lat: number;
  lng: number;
}

interface Persisted {
  lat: number;
  lng: number;
  enabled: boolean;
  radiusKm: number;
}

function load(): Persisted | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as Persisted;
    if (typeof p.lat === "number" && typeof p.lng === "number") return p;
    return null;
  } catch {
    return null;
  }
}

function persist(p: Persisted) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    /* ignore */
  }
}

const initial = load();
const [coords, setCoords] = createSignal<Coords | null>(initial ? { lat: initial.lat, lng: initial.lng } : null);
const [enabled, setEnabled] = createSignal<boolean>(initial?.enabled ?? false);
const [radiusKm, setRadiusKmSignal] = createSignal<number>(initial?.radiusKm ?? DEFAULT_RADIUS_KM);

export function useLocation() {
  const save = (next: Partial<Persisted>) => {
    const c = coords();
    const merged: Persisted = {
      lat: c?.lat ?? 0,
      lng: c?.lng ?? 0,
      enabled: next.enabled ?? enabled(),
      radiusKm: next.radiusKm ?? radiusKm(),
    };
    persist(merged);
  };

  // Turn on geolocation. If we already have coords, just flip enabled; else ask
  // the browser for a one-time position fix.
  const enable = () => {
    if (coords()) {
      setEnabled(true);
      save({ enabled: true });
      return;
    }
    if (typeof navigator !== "undefined" && "geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const c = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          setCoords(c);
          setEnabled(true);
          save({ ...c, enabled: true });
        },
        () => {
          /* denial / error: leave disabled, manual entry remains available */
        },
        { enableHighAccuracy: false, maximumAge: 600000, timeout: 8000 },
      );
    }
  };

  const disable = () => {
    setEnabled(false);
    save({ enabled: false });
  };

  const toggle = () => (enabled() ? disable() : enable());

  const setRadius = (km: number) => {
    setRadiusKmSignal(km);
    save({ radiusKm: km });
  };

  // Manual fallback so the filter is exercisable without a geolocation prompt
  // (SSG, headless, denied permission).
  const setManual = (lat: number, lng: number) => {
    const c = { lat, lng };
    setCoords(c);
    setEnabled(true);
    save({ ...c, enabled: true, radiusKm: radiusKm() });
  };

  return { coords, enabled, radiusKm, enable, disable, toggle, setRadius, setManual };
}
