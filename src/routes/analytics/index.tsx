import { createMemo, createResource, For, Show, Suspense } from "solid-js";
import { fmt, scoreColor } from "~/core/format";
import { fetchAnalytics } from "~/data/server";

export default function Analytics() {
  const [data] = createResource(fetchAnalytics);

  return (
    <Suspense fallback={<div class="empty-state">Loading analytics…</div>}>
      <Show when={data()}>
        {(d) => {
          const maxPrice = createMemo(() => Math.max(...d().price_by_make.map((p) => p.avg_price), 1));
          const maxLong = createMemo(() => Math.max(...d().longevity_by_make.map((l) => l.avg_longevity), 1));
          const maxRepair = createMemo(() => Math.max(...d().common_repairs.map((r) => r.frequency), 1));
          return (
            <>
              <section class="hero">
                <h1>Market analytics</h1>
                <p class="lead">
                  Aggregated intelligence across the tracked inventory — prices, longevity, and the failures that
                  actually cost money.
                </p>
              </section>

              <section class="chapter">
                <h2 class="chapter__title">Overview</h2>
                <div class="analytics-grid">
                  <Card label="Cars tracked" value={`${d().overview.total_cars}`} />
                  <Card label="Average price" value={`${fmt(d().overview.avg_price_czk)} Kč`} />
                  <Card label="Average longevity" value={`${d().overview.avg_longevity}/100`} />
                  <Card label="Makes" value={`${d().overview.total_makes}`} />
                  <Card label="Last scrape" value={fmtDate(d().overview.last_scrape_at)} />
                </div>
              </section>

              <section class="chapter">
                <h2 class="chapter__title">Average price by make</h2>
                <div class="bar-chart mt-3">
                  <For each={d().price_by_make}>
                    {(p) => (
                      <div class="bar-row">
                        <span class="bar-row__label">
                          {p.make} <span class="text-[var(--text-tertiary)]">({p.count})</span>
                        </span>
                        <div class="bar-row__track">
                          <div
                            class="bar-row__fill bar-row__fill--gradient"
                            style={{ width: `${(p.avg_price / maxPrice()) * 100}%` }}
                          />
                        </div>
                        <span class="bar-row__value">{fmt(p.avg_price)}</span>
                      </div>
                    )}
                  </For>
                </div>
              </section>

              <div class="grid gap-5 mb-6" style={{ "grid-template-columns": "minmax(0,1fr) minmax(0,1fr)" }}>
                <section>
                  <h2 class="chapter__title">Longevity by make</h2>
                  <div class="bar-chart mt-3">
                    <For each={d().longevity_by_make}>
                      {(l) => (
                        <div class="bar-row">
                          <span class="bar-row__label">{l.make}</span>
                          <div class="bar-row__track">
                            <div
                              class="bar-row__fill"
                              style={{
                                width: `${(l.avg_longevity / maxLong()) * 100}%`,
                                background: scoreColor(l.avg_longevity),
                              }}
                            />
                          </div>
                          <span class="bar-row__value" style={{ color: scoreColor(l.avg_longevity) }}>
                            {l.avg_longevity}
                          </span>
                        </div>
                      )}
                    </For>
                  </div>
                </section>

                <section>
                  <h2 class="chapter__title">Most common failures</h2>
                  <div class="bar-chart mt-3">
                    <For each={d().common_repairs}>
                      {(r) => (
                        <div class="bar-row">
                          <span class="bar-row__label" style={{ "font-size": "11px" }}>
                            {r.part}
                          </span>
                          <div class="bar-row__track">
                            <div
                              class="bar-row__fill"
                              style={{ width: `${(r.frequency / maxRepair()) * 100}%`, background: "var(--warning)" }}
                            />
                          </div>
                          <span class="bar-row__value">{r.frequency}×</span>
                        </div>
                      )}
                    </For>
                  </div>
                </section>
              </div>

              <section class="chapter">
                <h2 class="chapter__title">Best value</h2>
                <p class="text-sm text-[var(--text-secondary)] mb-3">
                  Highest longevity per Kč spent — the cars that give you the most life for your money.
                </p>
                <div class="db-table-container">
                  <table class="db-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Car</th>
                        <th>Year</th>
                        <th>Price</th>
                        <th>Longevity</th>
                        <th>Value score</th>
                      </tr>
                    </thead>
                    <tbody>
                      <For each={d().best_value}>
                        {(b, i) => (
                          <tr class="db-table__row">
                            <td>
                              <span class="item-rank-num">{i() + 1}</span>
                            </td>
                            <td>
                              {b.make} {b.model}
                            </td>
                            <td class="font-mono text-sm">{b.year}</td>
                            <td class="font-mono text-sm">{fmt(b.price_czk)}</td>
                            <td class="font-mono text-sm" style={{ color: scoreColor(b.longevity_score) }}>
                              {b.longevity_score}
                            </td>
                            <td class="font-mono text-sm font-medium">{b.value_score}</td>
                          </tr>
                        )}
                      </For>
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          );
        }}
      </Show>
    </Suspense>
  );
}

function Card(props: { label: string; value: string }) {
  return (
    <div class="analytics-card">
      <div class="analytics-card__label">{props.label}</div>
      <div class="analytics-card__value">{props.value}</div>
    </div>
  );
}

function fmtDate(dt: string | null): string {
  return dt ? dt.slice(0, 10) : "—";
}
