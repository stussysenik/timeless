import { createMemo, createResource, createSignal, For, onMount, Show, Suspense } from "solid-js";
import { ScoreRing } from "~/components/ScoreRing";
import { findCar } from "~/core";
import { fmt } from "~/core/format";
import type { Car } from "~/core/types";
import carsCatalog from "~/data/cars.json";
import { fetchCars } from "~/data/server";
import { type GarageStatus, useGarage } from "~/store/garage";

const STATUS_LABELS: Record<GarageStatus, string> = {
  wanted: "Wanted",
  owned: "Owned",
  sold: "Sold",
};

export default function Garage() {
  const [cars] = createResource(fetchCars);
  const { entries, count, setStatus, setVerdict, remove } = useGarage();

  const [mounted, setMounted] = createSignal(false);
  onMount(() => {
    setMounted(true);
  });

  // Resolve garage entries → their Car, dropping any whose listing vanished.
  const garageCars = createMemo(() => {
    if (!mounted()) return [];
    const all = (cars() && cars()!.length > 0 ? cars() : (carsCatalog as unknown as Car[])) ?? [];
    return entries()
      .map((e) => ({ entry: e, car: findCar(all, e.car_id) }))
      .filter((x): x is { entry: typeof x.entry; car: Car } => !!x.car);
  });

  const displayCount = createMemo(() => {
    if (!mounted()) return 0;
    return count();
  });

  return (
    <Suspense fallback={<div class="empty-state">Loading garage…</div>}>
      <section class="garage">
        <header class="garage__header">
          <div class="garage__title-block">
            <h1 class="garage__title">Garage</h1>
            <p class="garage__lead">The cars you've lived with — and the truth about keeping them alive.</p>
          </div>
          <div class="garage__count">
            {displayCount()} car{displayCount() === 1 ? "" : "s"}
          </div>
        </header>

        <Show
          fallback={
            <div class="empty-state">
              <div class="empty-state__icon">⌂</div>
              <p>Your garage is empty.</p>
              <p class="empty-state__hint">
                Hit <span class="tag tag--verdict">☆</span> on any listing to start tracking it.
              </p>
            </div>
          }
          when={garageCars().length > 0}
        >
          <div class="garage__grid">
            <For each={garageCars()}>
              {({ entry, car }) => (
                <GarageCard car={car} entry={entry} onRemove={remove} onStatus={setStatus} onVerdict={setVerdict} />
              )}
            </For>
          </div>
        </Show>
      </section>
    </Suspense>
  );
}

interface CardProps {
  car: Car;
  entry: {
    car_id: string;
    status: GarageStatus;
    verdict: { would_recommend: boolean; annual_cost_czk: number | null; note: string; logged_at: string } | null;
    added_at: string;
  };
  onStatus: (id: string, status: GarageStatus) => void;
  onVerdict: (id: string, v: { would_recommend: boolean; annual_cost_czk: number | null; note: string }) => void;
  onRemove: (id: string) => void;
}

function GarageCard(props: CardProps) {
  const { car, entry } = props;
  const [imgError, setImgError] = createSignal(false);
  const img = () =>
    car.media.find((m) => m.provenance === "advert" && m.status !== "blocked")?.media_url ??
    car.media.find((m) => m.status !== "blocked")?.media_url ??
    car.image_url;

  const [editing, setEditing] = createSignal(false);
  const [rec, setRec] = createSignal(entry.verdict?.would_recommend ?? true);
  const [cost, setCost] = createSignal(entry.verdict?.annual_cost_czk?.toString() ?? "");
  const [note, setNote] = createSignal(entry.verdict?.note ?? "");

  const verdictLabel = createMemo(() => {
    const v = entry.verdict;
    if (!v) return null;
    return v.would_recommend ? "Would recommend" : "Wouldn't recommend";
  });

  return (
    <article class="garage-card">
      <a class="garage-card__media" href={`/cars/${car.id}`}>
        {img() && !imgError() ? (
          <img alt={`${car.make} ${car.model}`} loading="lazy" onError={() => setImgError(true)} src={img() ?? ""} />
        ) : (
          <div class="listing-card__placeholder">
            <span>
              {car.make[0]}
              {car.model[0]}
            </span>
          </div>
        )}
        <div class="listing-card__gradient" />
        <span class={`tag garage-card__status garage-card__status--${entry.status}`}>
          {STATUS_LABELS[entry.status]}
        </span>
        <div class="garage-card__body">
          <h3 class="garage-card__title">
            {car.make} {car.model}
          </h3>
          <div class="garage-card__specs">
            {car.year} · {fmt(car.mileage_km)} km · {car.transmission}
          </div>
          <div class="garage-card__price-row">
            <span class="listing-card__price">{fmt(car.price_czk)} Kč</span>
            <ScoreRing score={car.longevity_score} size="sm" />
          </div>
        </div>
      </a>

      <div class="garage-card__verdict">
        <Show
          fallback={
            <Show
              fallback={
                <button class="btn-ghost btn-ghost--sm" onClick={() => setEditing(true)} type="button">
                  Log owner verdict
                </button>
              }
              when={editing()}
            >
              <VerdictForm
                cost={cost()}
                note={note()}
                onCancel={() => setEditing(false)}
                onCost={setCost}
                onNote={setNote}
                onRec={setRec}
                onSave={() => {
                  props.onVerdict(car.id, {
                    would_recommend: rec(),
                    annual_cost_czk: cost() ? Number(cost()) : null,
                    note: note().trim(),
                  });
                  setEditing(false);
                }}
                rec={rec()}
              />
            </Show>
          }
          when={entry.verdict}
        >
          {(v) => (
            <div class="verdict">
              <span class={`verdict__badge ${v().would_recommend ? "verdict__badge--yes" : "verdict__badge--no"}`}>
                {verdictLabel()}
              </span>
              <Show when={v().annual_cost_czk}>
                <span class="verdict__cost">{fmt(v().annual_cost_czk ?? 0)} Kč/yr real</span>
              </Show>
              <Show when={v().note}>
                <p class="verdict__note">{v().note}</p>
              </Show>
              <button class="btn-ghost btn-ghost--sm" onClick={() => setEditing(true)} type="button">
                Edit verdict
              </button>
            </div>
          )}
        </Show>
      </div>

      <div class="garage-card__actions">
        <div class="garage-card__status-tabs">
          {(["wanted", "owned", "sold"] as GarageStatus[]).map((s) => (
            <button
              class="status-tab"
              classList={{ "status-tab--active": entry.status === s }}
              onClick={() => props.onStatus(car.id, s)}
              type="button"
            >
              {STATUS_LABELS[s]}
            </button>
          ))}
        </div>
        <button
          aria-label="Remove from garage"
          class="btn-ghost btn-ghost--danger btn-ghost--sm"
          onClick={() => props.onRemove(car.id)}
          type="button"
        >
          Remove
        </button>
      </div>
    </article>
  );
}

interface FormProps {
  rec: boolean;
  cost: string;
  note: string;
  onRec: (v: boolean) => void;
  onCost: (v: string) => void;
  onNote: (v: string) => void;
  onSave: () => void;
  onCancel: () => void;
}

function VerdictForm(props: FormProps) {
  return (
    <form
      class="verdict-form"
      onSubmit={(e) => {
        e.preventDefault();
        props.onSave();
      }}
    >
      <div class="verdict-form__row">
        <span class="verdict-form__label">Would you recommend it?</span>
        <div class="verdict-form__rec">
          <button
            class="rec-btn"
            classList={{ "rec-btn--active": props.rec }}
            onClick={() => props.onRec(true)}
            type="button"
          >
            ✓ Yes
          </button>
          <button
            class="rec-btn"
            classList={{ "rec-btn--active": !props.rec }}
            onClick={() => props.onRec(false)}
            type="button"
          >
            ✗ No
          </button>
        </div>
      </div>
      <label class="verdict-form__field">
        <span class="verdict-form__label">Real annual cost (Kč/yr)</span>
        <input
          class="verdict-form__input"
          inputmode="numeric"
          onInput={(e) => props.onCost(e.currentTarget.value)}
          placeholder="What it actually cost you per year…"
          type="text"
          value={props.cost}
        />
      </label>
      <label class="verdict-form__field">
        <span class="verdict-form__label">Note</span>
        <textarea
          class="verdict-form__input verdict-form__textarea"
          onInput={(e) => props.onNote(e.currentTarget.value)}
          placeholder="What broke, what surprised you, what you'd tell a buyer…"
          value={props.note}
        />
      </label>
      <div class="verdict-form__actions">
        <button class="btn-ghost btn-ghost--sm" onClick={props.onCancel} type="button">
          Cancel
        </button>
        <button class="btn-apply btn-apply--sm" type="submit">
          Save verdict
        </button>
      </div>
    </form>
  );
}
