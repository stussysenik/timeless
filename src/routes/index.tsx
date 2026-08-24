import { A, useSearchParams } from "@solidjs/router";
import { createMemo, createResource, createSignal, For, onMount, Show, Suspense } from "solid-js";
import { type CommandAction, CommandBar } from "~/components/CommandBar";
import { createFeed, PRESETS, type SortKey, type ViewMode } from "~/components/feed";
import { ScoreRing } from "~/components/ScoreRing";
import { getAtomicProperties, getDealRating } from "~/core";
import { fmt, marketBadge, nextUrgency, scoreColor, timeAgo } from "~/core/format";
import type { Car, FilterParams } from "~/core/types";
import { fetchCars } from "~/data/server";
import { usePicks } from "~/store/picks";

export default function Home() {
  const [cars] = createResource(fetchCars);
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = createSignal("");
  const [preset, setPreset] = createSignal((searchParams.preset as string) || "");
  const [sortKey, setSortKey] = createSignal<SortKey>((searchParams.sort as SortKey) || "deal");
  const [sortDir, setSortDir] = createSignal<"asc" | "desc">("asc");
  const [view, setView] = createSignal<ViewMode>("list");
  const [maxPrice, setMaxPrice] = createSignal<number | undefined>(undefined);
  const [minLongevity, setMinLongevity] = createSignal(0);
  const [make, setMake] = createSignal("");

  const { toggle, has } = usePicks();

  const filter = createMemo<FilterParams>(() => ({
    q: query(),
    preset: preset(),
    max_price: maxPrice(),
    min_longevity: minLongevity(),
    make: make() || undefined,
  }));

  const carsList = createMemo(() => cars() ?? []);
  const feed = createFeed(carsList, filter, sortKey, sortDir);

  const makes = createMemo(() => Array.from(new Set((cars() ?? []).map((c) => c.make))).sort());

  // Command-bar actions: the seven highest-value presets, each bound to its
  // ⌘0–⌘6 shortcut. These are the "what matters" paths — the billboard slots
  // that let a user reach any curated view without touching the mouse.
  const commandActions = createMemo<CommandAction[]>(() =>
    PRESETS.slice(0, 7).map((p, i) => ({
      id: p.id || "all",
      label: p.label,
      icon: p.icon,
      hint: `⌘${i}`,
      run: () => setPreset(p.id),
    })),
  );

  const overview = createMemo(() => {
    const list = cars() ?? [];
    const avg = list.length ? Math.round(list.reduce((s, c) => s + c.price_czk, 0) / list.length) : 0;
    const avgLong = list.length ? Math.round(list.reduce((s, c) => s + c.longevity_score, 0) / list.length) : 0;
    return { total: list.length, avg, avgLong };
  });

  // Keyboard shortcuts: / focus search, g/v/l view modes, s sort toggle, c clear.
  let searchRef: HTMLInputElement | undefined;
  onMount(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
      const meta = e.metaKey || e.ctrlKey;
      if (meta && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef?.focus();
        return;
      }
      if (meta && ["0", "1", "2", "3", "4", "5", "6"].includes(e.key)) {
        // ⌘0–⌘6 fire presets — handled by the CommandBar's own listener.
        return;
      }
      if (e.key === "/" && !meta) {
        e.preventDefault();
        searchRef?.focus();
      } else if (e.key === "g") setView("gallery");
      else if (e.key === "l") setView("list");
      else if (e.key === "t") setView("reader");
      else if (e.key === "c") {
        setQuery("");
        setPreset("");
        setMake("");
        setMaxPrice(undefined);
        setMinLongevity(0);
      } else if (e.key === "s") {
        setSortDir((d) => (d === "asc" ? "desc" : "asc"));
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  return (
    <Suspense fallback={<div class="empty-state">Loading inventory…</div>}>
      <Show when={cars()}>
        {(loaded) => {
          const list = loaded();
          return (
            <>
              <section class="hero">
                <h1>Know the car you buy.</h1>
                <p class="lead">
                  Prague used cars ranked by what they'll cost to keep alive to 200,000 km — common failures, repair
                  costs, longevity, and price context.
                </p>
                <div class="hero-proof mt-5">
                  <div>
                    <strong>{overview().total}</strong>
                    <span>cars tracked</span>
                  </div>
                  <div>
                    <strong>{fmt(overview().avg)} Kč</strong>
                    <span>avg price</span>
                  </div>
                  <div>
                    <strong>{overview().avgLong}/100</strong>
                    <span>avg longevity</span>
                  </div>
                </div>
              </section>

              <DealCarousel cars={feed.topDeals()} />

              <section class="chapter">
                <div class="flex items-center justify-between mb-4 flex-wrap gap-3">
                  <h2 class="chapter__title">
                    Inventory <span class="chapter__subtitle">{feed.sorted().length} results</span>
                  </h2>
                  <div class="mode-bar">
                    <div aria-label="View mode" class="mode-switch" role="tablist">
                      {(["list", "gallery", "reader"] as ViewMode[]).map((v) => (
                        <button
                          class="mode-btn"
                          classList={{ "mode-btn--active": view() === v }}
                          onClick={() => setView(v)}
                        >
                          <span class="mode-btn__icon">{v === "list" ? "☰" : v === "gallery" ? "▦" : "▤"}</span>
                          <span>
                            <span class="mode-btn__title">
                              {v === "list" ? "List" : v === "gallery" ? "Gallery" : "Reader"}
                            </span>
                            <span class="mode-btn__desc">
                              {v === "list" ? "scan rows" : v === "gallery" ? "visual cards" : "data table"}
                            </span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <CommandBar
                  actions={commandActions()}
                  inputRef={(el) => (searchRef = el)}
                  onQuery={setQuery}
                  onViewMode={setView}
                  query={query}
                  viewMode={view}
                />

                <div class="feed-filters__row flex gap-2 mt-3 mb-4 flex-wrap items-center">
                  <select class="btn-toggle" onChange={(e) => setMake(e.currentTarget.value)} value={make()}>
                    <option value="">All makes</option>
                    <For each={makes()}>{(m) => <option value={m}>{m}</option>}</For>
                  </select>
                  <label class="flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)]">
                    Min longevity
                    <input
                      max="100"
                      min="0"
                      onInput={(e) => setMinLongevity(Number(e.currentTarget.value))}
                      type="range"
                      value={minLongevity()}
                    />
                    <span class="w-6 text-right">{minLongevity()}</span>
                  </label>
                  <label class="flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)]">
                    Max price
                    <input
                      class="annual-km-input"
                      min="0"
                      onInput={(e) => {
                        const v = e.currentTarget.value;
                        setMaxPrice(v === "" ? undefined : Number(v));
                      }}
                      placeholder="∞"
                      step={50000}
                      type="number"
                      value={maxPrice() ?? ""}
                    />
                  </label>
                  <select
                    class="btn-toggle"
                    onChange={(e) => setSortKey(e.currentTarget.value as SortKey)}
                    value={sortKey()}
                  >
                    <option value="deal">Sort: deal score</option>
                    <option value="longevity">Sort: longevity</option>
                    <option value="price">Sort: price</option>
                    <option value="value">Sort: value</option>
                    <option value="mileage">Sort: mileage</option>
                    <option value="year">Sort: year</option>
                    <option value="repair">Sort: repair cost</option>
                  </select>
                  <button class="btn-toggle" onClick={() => setSortDir((d) => (d === "asc" ? "desc" : "asc"))}>
                    {sortDir() === "asc" ? "↑ asc" : "↓ desc"}
                  </button>
                </div>

                <Show
                  fallback={
                    <div class="empty-state">
                      <div class="empty-state__icon">∅</div>
                      <p>No cars match these criteria.</p>
                    </div>
                  }
                  when={feed.sorted().length > 0}
                >
                  <Show when={view() === "list"}>
                    <div class="feed-list surface">
                      <For each={feed.sorted()}>
                        {(car, i) => (
                          <FeedRow car={car} onToggle={() => toggle(car.id)} rank={i() + 1} saved={has(car.id)} />
                        )}
                      </For>
                    </div>
                  </Show>
                  <Show when={view() === "gallery"}>
                    <div class="feed-grid">
                      <For each={feed.sorted()}>
                        {(car, i) => (
                          <FeedCard car={car} onToggle={() => toggle(car.id)} rank={i() + 1} saved={has(car.id)} />
                        )}
                      </For>
                    </div>
                  </Show>
                  <Show when={view() === "reader"}>
                    <div class="db-table-container">
                      <table class="db-table">
                        <thead>
                          <tr>
                            <th>#</th>
                            <th>Car</th>
                            <th>Year</th>
                            <th>Mileage</th>
                            <th>Price</th>
                            <th>Longevity</th>
                            <th>Repair/yr</th>
                            <th>vs market</th>
                            <th>Deal</th>
                            <th>Pick</th>
                          </tr>
                        </thead>
                        <tbody>
                          <For each={feed.sorted()}>
                            {(car, i) => (
                              <ReaderRow car={car} onToggle={() => toggle(car.id)} rank={i() + 1} saved={has(car.id)} />
                            )}
                          </For>
                        </tbody>
                      </table>
                    </div>
                  </Show>
                </Show>
              </section>

              <p class="text-xs font-mono text-[var(--text-tertiary)] mt-6 mb-4">
                Shortcuts: <kbd>⌘K</kbd> command bar · <kbd>⌘0</kbd>–<kbd>⌘6</kbd> presets · <kbd>g</kbd> gallery ·{" "}
                <kbd>l</kbd> list · <kbd>t</kbd> reader · <kbd>s</kbd> sort · <kbd>c</kbd> clear
              </p>
            </>
          );
        }}
      </Show>
    </Suspense>
  );
}

function DealCarousel(props: { cars: Car[] }) {
  let trackRef: HTMLDivElement | undefined;
  const scrollBy = (dir: number) => {
    trackRef?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };
  return (
    <div class="deal-carousel">
      <div class="flex items-baseline justify-between mb-4 px-1">
        <h2 class="deal-carousel__title">
          Top deals <span class="deal-carousel__subtitle">lowest true cost to 200k</span>
        </h2>
        <span class="deal-carousel__count">{props.cars.length} deals</span>
      </div>
      <Show
        fallback={<div class="deal-carousel__empty">No deals match the current filter.</div>}
        when={props.cars.length > 0}
      >
        <div class="deal-carousel__viewport">
          <button
            aria-label="Previous"
            class="deal-carousel__nav deal-carousel__nav--prev"
            onClick={() => scrollBy(-1)}
          >
            ‹
          </button>
          <div class="deal-carousel__track" ref={trackRef}>
            <For each={props.cars}>{(car, i) => <DealCard car={car} rank={i() + 1} />}</For>
          </div>
          <button aria-label="Next" class="deal-carousel__nav deal-carousel__nav--next" onClick={() => scrollBy(1)}>
            ›
          </button>
        </div>
      </Show>
    </div>
  );
}

function DealCard(props: { car: Car; rank: number }) {
  const car = props.car;
  const deal = getDealRating(car);
  const img = car.image_url;
  const tco = car.price_czk + car.avg_annual_repair_czk * 5;
  return (
    <A class="deal-card" classList={{ "deal-card--hot": deal.type === "snipe" }} href={`/cars/${car.id}`}>
      <div class="deal-card__image">
        {img ? (
          <img alt={`${car.make} ${car.model}`} loading="lazy" src={img} />
        ) : (
          <div class="deal-card__img-placeholder">
            {car.make[0]}
            {car.model[0]}
          </div>
        )}
        <span class="deal-card__rank">#{props.rank}</span>
        <span class="deal-card__score-ring">
          <ScoreRing score={car.longevity_score} size="sm" />
        </span>
      </div>
      <div class="deal-card__body">
        <div class="deal-card__title">
          {car.make} {car.model}
        </div>
        <div class="deal-card__meta">
          {car.year} · {fmt(car.mileage_km)} km · {car.fuel} · {car.transmission}
        </div>
        <div class="deal-card__metrics">
          <div class="deal-card__metric">
            <span class="deal-card__metric-label">Price</span>
            <span class="deal-card__metric-value">{fmt(car.price_czk)}</span>
          </div>
          <div class="deal-card__metric">
            <span class="deal-card__metric-label">TCO 5y</span>
            <span class="deal-card__metric-value">{fmt(tco)}</span>
          </div>
          <div class="deal-card__metric">
            <span class="deal-card__metric-label">Longevity</span>
            <span class="deal-card__metric-value" style={{ color: scoreColor(car.longevity_score) }}>
              {car.longevity_score}
            </span>
          </div>
          <div class="deal-card__metric">
            <span class="deal-card__metric-label">Repair/yr</span>
            <span class="deal-card__metric-value">{fmt(car.avg_annual_repair_czk)}</span>
          </div>
        </div>
        <div class="deal-card__price-row">
          <span class="deal-card__price">{fmt(car.price_czk)} Kč</span>
          <span class="deal-card__tco">~{fmt(tco)} TCO</span>
        </div>
        <div class="deal-card__tags">
          <span class={`tag ${deal.badge_class}`}>{deal.label}</span>
        </div>
      </div>
    </A>
  );
}

function PresetsBar(props: { active: string; onSelect: (p: string) => void; savedCount: number }) {
  return (
    <div class="presets-bar">
      <span class="presets-label">PRESETS</span>
      <div class="presets-scroll">
        <For each={PRESETS}>
          {(p) => (
            <button
              class="preset-chip"
              classList={{ "preset-chip--active": props.active === p.id }}
              onClick={() => props.onSelect(p.id)}
            >
              <span>{p.icon}</span> {p.label}
            </button>
          )}
        </For>
      </div>
    </div>
  );
}

function FeedRow(props: { car: Car; rank: number; saved: boolean; onToggle: () => void }) {
  const car = props.car;
  const deal = getDealRating(car);
  const badge = marketBadge(car.market?.price_vs_market_pct ?? 0);
  const urgency = nextUrgency(car.mileage_km, car.common_failures);
  return (
    <A class="feed-row" href={`/cars/${car.id}`}>
      <span class="item-rank-num">{props.rank}</span>
      <div class="feed-row__thumb">
        {car.image_url ? (
          <img alt="" loading="lazy" src={car.image_url} />
        ) : (
          <div class="feed-row__thumb feed-row__thumb--placeholder">
            {car.make[0]}
            {car.model[0]}
          </div>
        )}
      </div>
      <div class="flex flex-col gap-1">
        <span class="feed-row__title">
          {car.make} {car.model} {car.trim ?? ""}
        </span>
        <span class="feed-row__meta">
          {car.year} · {fmt(car.mileage_km)} km · {car.fuel} · {car.transmission}
          {car.location_name ? ` · ${car.location_name}` : ""}
        </span>
        <div class="flex gap-1 items-center flex-wrap">
          <span class={`tag ${deal.badge_class}`}>{deal.label}</span>
          {urgency ? (
            <span class={`tag ${urgency.cls}`}>
              {urgency.part} @ {fmt(urgency.trigger_km)}
            </span>
          ) : null}
          {car.timeless ? <span class="tag tag--timeless">★ TIMELESS</span> : null}
        </div>
      </div>
      <div class="feed-row__stats">
        <span class="feed-row__price">{fmt(car.price_czk)} Kč</span>
        <span class={`badge ${badge.cls}`}>{badge.label}</span>
        <span class="feed-row__sub" style={{ color: scoreColor(car.longevity_score) }}>
          ♥ {car.longevity_score} · {fmt(car.avg_annual_repair_czk)}/yr
        </span>
      </div>
      <button
        aria-label={props.saved ? "Remove from picks" : "Save pick"}
        class="btn-star-pick"
        classList={{ "btn-star-pick--active": props.saved }}
        onClick={(e) => {
          e.preventDefault();
          props.onToggle();
        }}
      >
        {props.saved ? "★" : "☆"}
      </button>
    </A>
  );
}

function FeedCard(props: { car: Car; rank: number; saved: boolean; onToggle: () => void }) {
  const car = props.car;
  const deal = getDealRating(car);
  const badge = marketBadge(car.market?.price_vs_market_pct ?? 0);
  const atomic = getAtomicProperties(car);
  const tco = car.price_czk + car.avg_annual_repair_czk * 5;
  return (
    <A class="feed-card" href={`/cars/${car.id}`}>
      <div class="feed-card__image">
        {car.image_url ? (
          <img alt="" loading="lazy" src={car.image_url} />
        ) : (
          <div class="feed-card__img-placeholder">
            {car.make[0]}
            {car.model[0]}
          </div>
        )}
        <span class="feed-card__rank-badge">#{props.rank}</span>
        <button
          aria-label="Save pick"
          class="btn-star-pick btn-star-pick--card"
          classList={{ "btn-star-pick--active": props.saved }}
          onClick={(e) => {
            e.preventDefault();
            props.onToggle();
          }}
        >
          {props.saved ? "★" : "☆"}
        </button>
      </div>
      <div class="feed-card__body">
        <div class="feed-card__title">
          {car.make} {car.model}
        </div>
        <div class="feed-card__meta">
          {car.year} · {fmt(car.mileage_km)} km · {car.fuel}
        </div>
        <div class="feed-card__metrics">
          <div class="feed-card__metric">
            <span class="feed-card__metric-label">Price</span>
            <span class="feed-card__metric-value">{fmt(car.price_czk)}</span>
          </div>
          <div class="feed-card__metric">
            <span class="feed-card__metric-label">TCO 5y</span>
            <span class="feed-card__metric-value">{fmt(tco)}</span>
          </div>
          <div class="feed-card__metric">
            <span class="feed-card__metric-label">Longevity</span>
            <span class="feed-card__metric-value" style={{ color: scoreColor(car.longevity_score) }}>
              {car.longevity_score}
            </span>
          </div>
          <div class="feed-card__metric">
            <span class="feed-card__metric-label">Simplicity</span>
            <span class="feed-card__metric-value">{atomic.simplicity_score}/10</span>
          </div>
        </div>
        <div class="feed-card__price-row">
          <span class="feed-card__price">{fmt(car.price_czk)} Kč</span>
          <span class={`badge ${badge.cls}`}>{badge.label}</span>
        </div>
        <div class="feed-card__tags">
          <span class={`tag ${deal.badge_class}`}>{deal.label}</span>
          {car.timeless ? <span class="tag tag--timeless">★ TIMELESS</span> : null}
        </div>
      </div>
    </A>
  );
}

function ReaderRow(props: { car: Car; rank: number; saved: boolean; onToggle: () => void }) {
  const car = props.car;
  const deal = getDealRating(car);
  const badge = marketBadge(car.market?.price_vs_market_pct ?? 0);
  return (
    <tr class="db-table__row">
      <td>
        <span class="item-rank-num">{props.rank}</span>
      </td>
      <td>
        <A class="flex items-center gap-2" href={`/cars/${car.id}`}>
          <span class="db-table__thumb-placeholder">
            {car.make[0]}
            {car.model[0]}
          </span>
          <span>
            {car.make} {car.model}
          </span>
        </A>
      </td>
      <td class="font-mono text-sm">{car.year}</td>
      <td class="font-mono text-sm">{fmt(car.mileage_km)}</td>
      <td class="font-mono text-sm">{fmt(car.price_czk)}</td>
      <td class="font-mono text-sm" style={{ color: scoreColor(car.longevity_score) }}>
        {car.longevity_score}
      </td>
      <td class="font-mono text-sm">{fmt(car.avg_annual_repair_czk)}</td>
      <td>
        <span class={`badge ${badge.cls}`}>{badge.label}</span>
      </td>
      <td>
        <span class={`tag ${deal.badge_class}`}>{deal.label}</span>
      </td>
      <td>
        <button
          class="btn-star-pick"
          classList={{ "btn-star-pick--active": props.saved }}
          onClick={(e) => {
            e.preventDefault();
            props.onToggle();
          }}
        >
          {props.saved ? "★" : "☆"}
        </button>
      </td>
    </tr>
  );
}
