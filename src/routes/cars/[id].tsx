import { A, useParams } from "@solidjs/router";
import { createMemo, createResource, createSignal, For, onMount, Show, Suspense } from "solid-js";
import { ScoreRing } from "~/components/ScoreRing";
import { findCar, getAtomicProperties, getDealRating, projectToTarget, similarCars } from "~/core";
import { fmt, marketBadge, nextUrgency, scoreColor, timeAgo } from "~/core/format";
import { fetchCars, fetchShops } from "~/data/server";
import { useGarage } from "~/store/garage";

export default function CarDetail() {
  const params = useParams();
  const [cars] = createResource(fetchCars);

  const car = createMemo(() => findCar(cars() ?? [], params.id ?? ""));
  const { toggle, has } = useGarage();
  const [annualKm, setAnnualKm] = createSignal(15000);
  const [activeImg, setActiveImg] = createSignal(0);

  const projection = createMemo(() => {
    const c = car();
    if (!c) return null;
    return projectToTarget(c, annualKm(), 200000);
  });

  const similar = createMemo(() => {
    const c = car();
    if (!c) return [];
    return similarCars(cars() ?? [], c.id, 4);
  });

  const related = createMemo(() => {
    // Browse-jump neighbors: previous/next in the full list by deal order.
    const all = cars() ?? [];
    const idx = all.findIndex((x) => x.id === params.id);
    if (idx < 0) return { prev: null, next: null };
    return {
      prev: all[idx - 1] ?? null,
      next: all[idx + 1] ?? null,
    };
  });

  const [mounted, setMounted] = createSignal(false);
  onMount(() => {
    setMounted(true);
  });

  // Nearby shops — only query when the car has a location. Keyed on lat/lng so
  // it refetches if the car changes. Spends $0: reads the local shops table.
  const [shops] = createResource(
    () => {
      const c = car();
      return c?.lat != null && c.lng != null ? { lat: c.lat, lng: c.lng } : null;
    },
    (coords) => fetchShops({ lat: coords.lat, lng: coords.lng, radius_km: 25, limit: 8 }),
  );

  const isSaved = createMemo(() => {
    if (!mounted()) return false;
    return Boolean(params.id && has(params.id));
  });

  return (
    <Suspense fallback={<div class="empty-state">Loading car…</div>}>
      <Show when={car()}>
        {(c) => {
          const deal = getDealRating(c());
          const atomic = getAtomicProperties(c());
          const badge = marketBadge(c().market?.price_vs_market_pct ?? 0);
          const urgency = nextUrgency(c().mileage_km, c().common_failures);
          const imgs: string[] =
            c().media.length > 0 ? c().media.map((m) => m.media_url) : c().image_url ? [c().image_url as string] : [];
          const proj = projection();
          const tco = c().price_czk + (proj?.total_remaining_czk ?? 0);

          return (
            <>
              <div class="flex items-center gap-2 mt-5 mb-5 text-sm font-mono text-[var(--text-tertiary)]">
                <A class="hover:text-[var(--text)] font-semibold" href="/">
                  ← Feed
                </A>
                <span>/</span>
                <span>{c().make}</span>
                <span>/</span>
                <span class="text-[var(--text)] font-semibold">{c().model}</span>
              </div>

              <div class="detail-hero surface mb-6 relative">
                <div class="relative" style={{ "aspect-ratio": "16/9", background: "var(--surface-2)" }}>
                  {imgs.length > 0 ? (
                    <img
                      alt={`${c().make} ${c().model}`}
                      src={imgs[activeImg()]}
                      style={{ width: "100%", height: "100%", "object-fit": "cover" }}
                    />
                  ) : (
                    <div class="w-full h-full flex items-center justify-center text-4xl font-bold text-[var(--text-tertiary)]">
                      {c().make[0]}
                      {c().model[0]}
                    </div>
                  )}
                  <span class="detail-hero__rank-badge">♥ {c().longevity_score}</span>
                </div>
                {imgs.length > 1 && (
                  <div class="detail-media__rail">
                    <For each={imgs}>
                      {(src, i) => (
                        <button
                          class="detail-media__thumb"
                          classList={{ "detail-media__thumb--active": activeImg() === i() }}
                          onClick={() => setActiveImg(i())}
                          type="button"
                        >
                          <img alt="" src={src} />
                        </button>
                      )}
                    </For>
                  </div>
                )}
              </div>

              <div class="grid gap-6 mb-6" style={{ "grid-template-columns": "minmax(0,1.1fr) minmax(0,0.9fr)" }}>
                <div class="flex flex-col gap-5">
                  <div>
                    <h1 class="text-[var(--text)] font-bold" style={{ "font-size": "var(--font-size-3xl)" }}>
                      {c().make} {c().model} {c().trim ?? ""}
                    </h1>
                    <p class="font-mono text-base text-[var(--text-secondary)] mt-2">
                      {c().year} · {fmt(c().mileage_km)} km · {c().fuel} · {c().transmission}
                      {c().location_name ? ` · ${c().location_name}` : ""}
                    </p>
                    <div class="flex gap-2 mt-3 flex-wrap items-center">
                      <span class={`tag ${deal.badge_class}`}>{deal.label}</span>
                      <span class={`badge ${badge.cls}`}>{badge.label}</span>
                      {urgency && (
                        <span class={`tag ${urgency.cls}`}>
                          Next: {urgency.part} @ {fmt(urgency.trigger_km)}
                        </span>
                      )}
                      {c().timeless && <span class="tag tag--timeless">★ TIMELESS</span>}
                      {c().freshness_status === "fresh" && <span class="tag tag--success">● fresh</span>}
                    </div>
                    <p class="text-base text-[var(--text-secondary)] mt-4 leading-relaxed">{deal.summary}</p>
                  </div>

                  <div class="detail-stats">
                    <Stat label="Price" value={`${fmt(c().price_czk)} Kč`} />
                    <Stat
                      color={scoreColor(c().longevity_score)}
                      label="Longevity"
                      value={`${c().longevity_score}/100`}
                    />
                    <Stat label="Repair/yr" value={`${fmt(c().avg_annual_repair_czk)} Kč`} />
                    <Stat label="TCO to 200k" value={`${fmt(tco)} Kč`} />
                    <Stat label="Market avg" value={c().market ? `${fmt(c().market?.avg_price_czk ?? 0)} Kč` : "—"} />
                    <Stat label="Listings" value={c().market ? `${c().market?.total_listings ?? 0}` : "—"} />
                  </div>

                  <div class="deal-action-panel">
                    <div class="deal-action-panel__grid">
                      <div class="deal-action-card">
                        <div class="deal-action-card__title mb-2">Source</div>
                        <p class="text-base text-[var(--text-secondary)]">{c().source_name ?? "Curated listing"}</p>
                        <p class="font-mono text-sm text-[var(--text-tertiary)] mt-1">
                          Seen {timeAgo(c().last_seen_at)}
                        </p>
                        {c().source_url != null && (
                          <a class="btn-source mt-3" href={c().source_url as string} rel="noreferrer" target="_blank">
                            Open source ↗
                          </a>
                        )}
                      </div>
                      <div class="deal-action-card deal-action-card--leverage">
                        <div class="deal-action-card__title mb-2">Buyer leverage</div>
                        <ul class="leverage-list text-sm">
                          <li>
                            ·{" "}
                            {c().market
                              ? `${Math.abs(c().market?.price_vs_market_pct ?? 0)}% ${(c().market?.price_vs_market_pct ?? 0) < 0 ? "below" : "above"} market`
                              : "Market data unavailable"}
                          </li>
                          <li>
                            · {atomic.timing} · {atomic.induction}
                          </li>
                          <li>
                            · DIY accessibility {atomic.diy_score}/10 · simplicity {atomic.simplicity_score}/10
                          </li>
                          <li>
                            · {c().common_failures.length} common failure{c().common_failures.length === 1 ? "" : "s"}{" "}
                            documented
                          </li>
                        </ul>
                        <button
                          class="btn-apply mt-3"
                          data-cy="save-pick"
                          onClick={() => toggle(c().id)}
                          type="button"
                        >
                          {isSaved() ? "★ Saved" : "☆ Save pick"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="flex flex-col gap-5">
                  <div class="surface p-5">
                    <h3 class="chapter__title" style={{ "font-size": "var(--font-size-xl)" }}>
                      Atomic specs
                    </h3>
                    <div class="atomic-grid mt-4">
                      <AtomicItem label="Engine" value={atomic.engine} />
                      <AtomicItem label="Valvetrain" value={atomic.timing} />
                      <AtomicItem label="Induction" value={atomic.induction} />
                      <AtomicItem label="Drivetrain" value={atomic.drivetrain} />
                      <AtomicItem label="Transmission" value={atomic.transmission} />
                      <AtomicItem label="DIY score" value={`${atomic.diy_score}/10`} />
                      <AtomicItem label="Simplicity" value={`${atomic.simplicity_score}/10`} />
                      <AtomicItem label="Fewest parts" value={atomic.is_fewest_parts ? "Yes" : "No"} />
                    </div>
                  </div>

                  <div class="surface p-5">
                    <h3 class="chapter__title" style={{ "font-size": "var(--font-size-xl)" }}>
                      Cost projection to 200,000 km
                    </h3>
                    <div class="flex gap-3 items-center mt-4 mb-4 flex-wrap">
                      <label class="text-sm font-mono font-semibold text-[var(--text-secondary)]" for="annual-km">
                        Annual km
                      </label>
                      <input
                        class="annual-km-input"
                        id="annual-km"
                        onInput={(e) => setAnnualKm(Number(e.currentTarget.value) || 15000)}
                        step={1000}
                        type="number"
                        value={annualKm()}
                      />
                      <span class="font-mono text-sm font-semibold text-[var(--text)]">
                        {proj ? `${fmt(proj.total_remaining_czk)} Kč remaining · ${proj.years_to_target} yrs` : ""}
                      </span>
                    </div>
                    {proj && (
                      <div class="timeline">
                        <For each={proj.by_year}>
                          {(yr) => {
                            const cls =
                              yr.year_total_czk > 30000
                                ? "timeline__item--danger"
                                : yr.year_total_czk > 15000
                                  ? "timeline__item--warning"
                                  : "timeline__item--success";
                            return (
                              <div class={`timeline__item ${cls}`}>
                                <div class="timeline__year font-bold" style={{ "font-size": "var(--font-size-base)" }}>
                                  Year {yr.year} · {fmt(yr.year_total_czk)} Kč
                                </div>
                                <ul class="timeline__list">
                                  <For each={yr.items}>
                                    {(it) => (
                                      <li class="timeline__list-item">
                                        <span class="timeline__list-item-part text-base font-medium">{it.part}</span>
                                        <span class="font-mono text-base font-bold">{fmt(it.cost_czk)} Kč</span>
                                      </li>
                                    )}
                                  </For>
                                </ul>
                              </div>
                            );
                          }}
                        </For>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <section class="chapter">
                <h3 class="chapter__title" style={{ "font-size": "var(--font-size-2xl)" }}>
                  Common failures
                </h3>
                <div class="db-table-container">
                  <table class="repair-table">
                    <thead>
                      <tr>
                        <th>Part</th>
                        <th>Category</th>
                        <th>Trigger</th>
                        <th>Cost</th>
                        <th>Labor</th>
                        <th>Difficulty</th>
                        <th>Trend</th>
                      </tr>
                    </thead>
                    <tbody>
                      <For each={c().common_failures}>
                        {(f) => (
                          <tr>
                            <td class="font-semibold text-base">{f.part}</td>
                            <td class="font-mono text-sm text-[var(--text-tertiary)]">{f.category}</td>
                            <td class="font-mono text-base font-medium">{fmt(f.trigger_km)} km</td>
                            <td class="font-mono text-base font-bold">{fmt(f.cost_czk)} Kč</td>
                            <td class="font-mono text-base">{f.labor_hours ?? "—"} h</td>
                            <td>
                              <span class="tag tag--neutral">{f.difficulty ?? "shop"}</span>
                            </td>
                            <td class="font-mono text-sm">{f.cost_trend ?? "—"}</td>
                          </tr>
                        )}
                      </For>
                    </tbody>
                  </table>
                </div>
              </section>

              <Show when={c().lat != null && c().lng != null}>
                <section class="chapter">
                  <h3 class="chapter__title" style={{ "font-size": "var(--font-size-2xl)" }}>
                    Nearby shops
                  </h3>
                  <p class="text-sm text-[var(--text-secondary)] mt-1 mb-3">
                    Repair garages, dealers and parts stores within 25 km of this listing.
                  </p>
                  <Suspense fallback={<div class="empty-state">Finding nearby shops…</div>}>
                    <Show
                      fallback={
                        <div class="empty-state">
                          <p>No shops seeded near this listing yet.</p>
                          <p class="empty-state__hint">
                            Seed from the car's location to populate local dealers, repair garages and parts stores.
                          </p>
                        </div>
                      }
                      when={(shops() ?? []).length > 0}
                    >
                      <div class="feed-grid">
                        <For each={shops() ?? []}>
                          {(s) => (
                            <a class="feed-card" href={s.maps_url ?? s.website ?? "#"} rel="noreferrer" target="_blank">
                              <div class="feed-card__image" style={{ "aspect-ratio": "16/10" }}>
                                {s.photo_ref ? (
                                  <img
                                    alt={s.name}
                                    loading="lazy"
                                    src={`/api/shops/photo?ref=${encodeURIComponent(s.photo_ref)}`}
                                  />
                                ) : (
                                  <div class="feed-card__img-placeholder">{s.name.slice(0, 2)}</div>
                                )}
                              </div>
                              <div class="feed-card__body">
                                <div class="similar-card__title">{s.name}</div>
                                <div class="feed-card__meta">
                                  {s.type === "dealer" ? "Dealer" : s.type === "repair" ? "Repair" : "Parts"}
                                  {s.rating != null ? ` · ★ ${s.rating.toFixed(1)}` : ""}
                                  {s.rating_count != null ? ` (${s.rating_count})` : ""}
                                  {s._distance_km < Infinity ? ` · ${s._distance_km.toFixed(1)} km` : ""}
                                </div>
                                <div class="feed-card__tags mt-1">
                                  <Show when={s.open_now === true}>
                                    <span class="tag tag--success">Open now</span>
                                  </Show>
                                  <Show when={s.open_now === false}>
                                    <span class="tag tag--neutral">Closed</span>
                                  </Show>
                                  <Show when={s.phone}>
                                    <span class="tag tag--sm tag--neutral">{s.phone}</span>
                                  </Show>
                                </div>
                              </div>
                            </a>
                          )}
                        </For>
                      </div>
                    </Show>
                  </Suspense>
                </section>
              </Show>

              <section class="chapter">
                <h3 class="chapter__title">Similar cars</h3>
                <div class="feed-grid">
                  <For each={similar()}>
                    {(s) => {
                      const sDeal = getDealRating(s.car);
                      return (
                        <A class="feed-card" href={`/cars/${s.car.id}`}>
                          <div class="feed-card__image" style={{ "aspect-ratio": "16/10" }}>
                            {s.car.image_url ? (
                              <img alt="" loading="lazy" src={s.car.image_url} />
                            ) : (
                              <div class="feed-card__img-placeholder">
                                {s.car.make[0]}
                                {s.car.model[0]}
                              </div>
                            )}
                            <span
                              class="feed-card__score-ring"
                              style={{ position: "absolute", top: "var(--space-2)", right: "var(--space-2)" }}
                            >
                              <ScoreRing score={s.car.longevity_score} size="sm" />
                            </span>
                          </div>
                          <div class="feed-card__body">
                            <div class="similar-card__title">
                              {s.car.make} {s.car.model}
                            </div>
                            <div class="feed-card__meta">
                              {s.car.year} · {fmt(s.car.mileage_km)} km · {s.match_pct}% match
                            </div>
                            <div class="feed-card__tags mt-1">
                              <span class={`tag ${sDeal.badge_class}`}>{sDeal.label}</span>
                              <span class="tag tag--sm tag--neutral">
                                {s.price_diff > 0 ? "+" : ""}
                                {fmt(s.price_diff)}
                              </span>
                            </div>
                          </div>
                        </A>
                      );
                    }}
                  </For>
                </div>
              </section>

              <section class="mb-6">
                <h3 class="chapter__title mb-3">Keep browsing</h3>
                <div class="browse-jump-grid">
                  {related().prev && (
                    <A class="btn-browse-nav" href={`/cars/${related().prev?.id}`}>
                      <span class="btn-browse-nav__arrow">←</span>
                      <span class="btn-browse-nav__label">
                        {related().prev?.make} {related().prev?.model}
                      </span>
                    </A>
                  )}
                  {related().next && (
                    <A class="btn-browse-nav" href={`/cars/${related().next?.id}`}>
                      <span class="btn-browse-nav__label">
                        {related().next?.make} {related().next?.model}
                      </span>
                      <span class="btn-browse-nav__arrow">→</span>
                    </A>
                  )}
                </div>
              </section>
            </>
          );
        }}
      </Show>
    </Suspense>
  );
}

function Stat(props: { label: string; value: string; color?: string }) {
  return (
    <div class="detail-stat">
      <div class="detail-stat__label">{props.label}</div>
      <div class="detail-stat__value" style={props.color ? { color: props.color } : undefined}>
        {props.value}
      </div>
    </div>
  );
}

function AtomicItem(props: { label: string; value: string }) {
  return (
    <div class="atomic-item">
      <span class="atomic-item__label">{props.label}</span>
      <span class="atomic-item__value">{props.value}</span>
    </div>
  );
}
