import { Link, MetaProvider } from "@solidjs/meta";
import { A, Route, Router, type RouteSectionProps } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { createSignal, onMount, Show, Suspense } from "solid-js";
import "./styles/app.css";

type Theme = "dark" | "light";

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  try {
    const stored = localStorage.getItem("timeless-theme");
    if (stored === "light" || stored === "dark") return stored;
  } catch {}
  return "dark";
}

const [theme, setTheme] = createSignal<Theme>("dark");

function toggleTheme() {
  const next = theme() === "dark" ? "light" : "dark";
  setTheme(next);
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", next);
  }
  try {
    localStorage.setItem("timeless-theme", next);
  } catch {}
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = createSignal(false);
  return (
    <header class="site-header">
      <div class="container flex items-center justify-between gap-3">
        <A class="site-logo" href="/">
          Timeless<span>.</span>
        </A>
        <nav class="site-nav">
          <A href="/">Feed</A>
          <A href="/garage">Garage</A>
          <A href="/activity">Activity</A>
          <A href="/analytics">Analytics</A>
          <A href="/methodology">Methodology</A>
          <A href="/faq">FAQ</A>
        </nav>
        <button
          aria-label="Toggle theme"
          class="theme-toggle"
          onClick={toggleTheme}
          type="button"
        >
          <ThemeIcon />
        </button>
        <button aria-label="Toggle navigation" class="btn-toggle" onClick={() => setMenuOpen((v) => !v)} type="button">
          ☰
        </button>
      </div>
      <Show when={menuOpen()}>
        <div class="container flex flex-col gap-2 pt-3 md:hidden">
          <a href="/" onClick={() => setMenuOpen(false)}>
            Feed
          </a>
          <a href="/garage" onClick={() => setMenuOpen(false)}>
            Garage
          </a>
          <a href="/activity" onClick={() => setMenuOpen(false)}>
            Activity
          </a>
          <a href="/analytics" onClick={() => setMenuOpen(false)}>
            Analytics
          </a>
          <a href="/methodology" onClick={() => setMenuOpen(false)}>
            Methodology
          </a>
          <a href="/faq" onClick={() => setMenuOpen(false)}>
            FAQ
          </a>
        </div>
      </Show>
    </header>
  );
}

function ThemeIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="16"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="2"
      viewBox="0 0 24 24"
      width="16"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function SiteFooter() {
  return (
    <footer class="site-footer">
      <div class="container flex justify-between items-center flex-wrap gap-3">
        <span>Timeless — know the car you buy. Deterministic 200k km repair intelligence.</span>
        <span class="flex gap-3">
          <a href="/methodology">Methodology</a>
          <a href="/faq">FAQ</a>
          <a href="/terms">Terms</a>
          <a href="/privacy">Privacy</a>
        </span>
      </div>
    </footer>
  );
}

function AppShell(props: RouteSectionProps) {
  onMount(() => {
    const initial = getInitialTheme();
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
    document.documentElement.setAttribute("data-hydrated", "true");
  });

  return (
    <MetaProvider>
      <Link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      <SiteHeader />
      <main class="container">
        <Suspense>{props.children}</Suspense>
      </main>
      <SiteFooter />
    </MetaProvider>
  );
}

export default function App() {
  return (
    <Router root={AppShell}>
      <FileRoutes />
    </Router>
  );
}
