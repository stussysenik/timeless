import { MetaProvider, Link } from "@solidjs/meta";
import { Router, Route, RouteSectionProps } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { Show, createSignal, Suspense, onMount } from "solid-js";
import "./styles/app.css";

type Theme = "dark" | "light";

function getInitialTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  const stored = typeof localStorage !== "undefined" ? localStorage.getItem("timeless-theme") : null;
  if (stored === "light" || stored === "dark") return stored;
  return "dark";
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = createSignal(false);
  return (
    <header class="site-header">
      <div class="container flex items-center justify-between gap-3">
        <a href="/" class="site-logo">
          Timeless<span>.</span>
        </a>
        <nav class="site-nav">
          <a href="/">Feed</a>
          <a href="/analytics">Analytics</a>
          <a href="/methodology">Methodology</a>
          <a href="/faq">FAQ</a>
        </nav>
        <button
          class="theme-toggle"
          aria-label="Toggle theme"
          onClick={() => {
            const root = document.documentElement;
            const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
            root.setAttribute("data-theme", next);
            try {
              localStorage.setItem("timeless-theme", next);
            } catch {}
          }}
        >
          <ThemeIcon />
        </button>
        <button
          class="btn-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((v) => !v)}
        >
          ☰
        </button>
      </div>
      <Show when={menuOpen()}>
        <div class="container flex flex-col gap-2 pt-3 md:hidden">
          <a href="/" onClick={() => setMenuOpen(false)}>Feed</a>
          <a href="/analytics" onClick={() => setMenuOpen(false)}>Analytics</a>
          <a href="/methodology" onClick={() => setMenuOpen(false)}>Methodology</a>
          <a href="/faq" onClick={() => setMenuOpen(false)}>FAQ</a>
        </div>
      </Show>
    </header>
  );
}

function ThemeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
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
  const [theme, setTheme] = createSignal<Theme>(getInitialTheme());

  onMount(() => {
    document.documentElement.setAttribute("data-theme", theme());
  });

  return (
    <MetaProvider>
      <Link rel="icon" href="/favicon.svg" type="image/svg+xml" />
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
