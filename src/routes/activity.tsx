import { createMemo, createResource, createSignal, For, onMount, Show, Suspense } from "solid-js";
import { findCar } from "~/core";
import { timeAgo } from "~/core/format";
import type { Car } from "~/core/types";
import carsCatalog from "~/data/cars.json";
import { fetchCars } from "~/data/server";
import { type GarageEntry, useGarage } from "~/store/garage";

type EventKind = "added" | "verdict";

interface ActivityEvent {
  kind: EventKind;
  carId: string;
  at: string; // ISO
  status?: string; // "added": the status it was added with
  recommended?: boolean; // "verdict": whether recommended
}

function buildEvents(entries: GarageEntry[]): ActivityEvent[] {
  const events: ActivityEvent[] = [];
  for (const e of entries) {
    events.push({ kind: "added", carId: e.car_id, at: e.added_at, status: e.status });
    if (e.verdict) {
      events.push({
        kind: "verdict",
        carId: e.car_id,
        at: e.verdict.logged_at,
        recommended: e.verdict.would_recommend,
      });
    }
  }
  return events.sort((a, b) => (a.at < b.at ? 1 : -1));
}

export default function Activity() {
  const [cars] = createResource(fetchCars);
  const { entries } = useGarage();

  const [mounted, setMounted] = createSignal(false);
  onMount(() => {
    setMounted(true);
  });

  const events = createMemo(() => {
    if (!mounted()) return [];
    return buildEvents(entries());
  });

  const withCars = createMemo(() => {
    if (!mounted()) return [];
    const all = (cars() && cars()!.length > 0 ? cars() : (carsCatalog as unknown as Car[])) ?? [];
    return events()
      .map((ev) => ({ ev, car: findCar(all, ev.carId) }))
      .filter((x): x is { ev: typeof x.ev; car: Car } => !!x.car);
  });

  return (
    <Suspense fallback={<div class="empty-state">Loading activity…</div>}>
      <section class="activity">
        <header class="activity__header">
          <div class="activity__title-block">
            <h1 class="activity__title">Activity</h1>
            <p class="activity__lead">Your garage diary — what you tracked and what you learned.</p>
          </div>
        </header>

        <Show
          fallback={
            <div class="empty-state">
              <div class="empty-state__icon">◷</div>
              <p>No activity yet.</p>
              <p class="empty-state__hint">Add a car to your garage and log a verdict to start your diary.</p>
            </div>
          }
          when={withCars().length > 0}
        >
          <ol class="activity__timeline">
            <For each={withCars()}>{({ ev, car }) => <ActivityItem car={car} event={ev} />}</For>
          </ol>
        </Show>
      </section>
    </Suspense>
  );
}

interface ItemProps {
  event: ActivityEvent;
  car: Car;
}

function ActivityItem(props: ItemProps) {
  const { event, car } = props;
  const [imgError, setImgError] = createSignal(false);
  const img = () =>
    car.media.find((m) => m.provenance === "advert" && m.status !== "blocked")?.media_url ??
    car.media.find((m) => m.status !== "blocked")?.media_url ??
    car.image_url;

  const message = createMemo(() => {
    if (event.kind === "added") {
      return `Added to garage · ${event.status === "owned" ? "owned" : event.status === "wanted" ? "wanted" : "sold"}`;
    }
    return event.recommended ? "Logged a verdict · would recommend" : "Logged a verdict · wouldn't recommend";
  });

  return (
    <li class="activity-item">
      <div class="activity-item__marker" />
      <a class="activity-item__media" href={`/cars/${car.id}`}>
        {img() && !imgError() ? (
          <img alt={`${car.make} ${car.model}`} loading="lazy" onError={() => setImgError(true)} src={img() ?? ""} />
        ) : (
          <div class="activity-item__placeholder">
            <span>
              {car.make[0]}
              {car.model[0]}
            </span>
          </div>
        )}
      </a>
      <div class="activity-item__body">
        <a class="activity-item__title" href={`/cars/${car.id}`}>
          {car.make} {car.model}
        </a>
        <span class="activity-item__message">{message()}</span>
        <span class="activity-item__time">{timeAgo(event.at)}</span>
      </div>
    </li>
  );
}
