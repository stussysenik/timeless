import { createMemo, createSignal, For, Show } from "solid-js";
import { getDealRating, marketBadge, nextUrgency } from "~/core";
import { fmt } from "~/core/format";
import type { Car } from "~/core/types";
import { ScoreRing } from "./ScoreRing";

interface Props {
  cars: Car[];
}

/**
 * Editorial spread of search results. The cover is the top-ranked car — full
 * bleed image, masthead, the one fact that decides how it ages. The rest run as
 * 2-up editorial blocks. Same data as the grid (feed.sorted()); only the
 * presentation changes.
 */
export function MagazineView(props: Props) {
  const topCar = () => props.cars?.[0];
  const restCars = () => (props.cars ?? []).slice(1);

  return (
    <section aria-label="Magazine view" class="magazine">
      <Show when={topCar()}>
        <Cover car={topCar()!} />
      </Show>

      <div class="magazine__grid">
        <For each={restCars()}>{(car, i) => <EditorialCard car={car} rank={i() + 2} />}</For>
      </div>
    </section>
  );
}

function imgSrc(car: Car): string | null {
  return (
    car.media?.find((m) => m.provenance === "advert" && m.status !== "blocked")?.media_url ??
    car.media?.find((m) => m.status !== "blocked")?.media_url ??
    car.image_url ??
    null
  );
}

function Cover(props: { car: Car }) {
  const car = () => props.car;
  const deal = createMemo(() => getDealRating(car()));
  const badge = createMemo(() => marketBadge(car().market?.price_vs_market_pct ?? 0));
  const urgency = createMemo(() => nextUrgency(car().mileage_km, car().common_failures ?? []));
  const pullquote = () => car().timeless_note ?? deal().summary;
  const [imgError, setImgError] = createSignal(false);
  const src = () => imgSrc(car());

  return (
    <a class="magazine__cover" href={`/cars/${car().id}`}>
      <div class="magazine__cover-media">
        {src() && !imgError() ? (
          <img alt={`${car().make} ${car().model}`} onError={() => setImgError(true)} src={src()!} />
        ) : (
          <div class="listing-card__placeholder">
            <span>
              {car().make[0]}
              {car().model[0]}
            </span>
          </div>
        )}
        <div class="magazine__cover-gradient" />
        <span class="magazine__cover-rank">★ Cover · #{1}</span>
        <div class="magazine__cover-body">
          <span class="magazine__cover-kicker">
            {car().make} · {car().year}
          </span>
          <h2 class="magazine__cover-title">
            {car().make} {car().model} {car().trim ?? ""}
          </h2>
          <p class="magazine__cover-pullquote">{pullquote()}</p>
          <div class="magazine__cover-meta">
            <span class="magazine__cover-price">{fmt(car().price_czk)} Kč</span>
            <span>{fmt(car().mileage_km)} km</span>
            <span>{car().fuel}</span>
            <span>{car().transmission}</span>
            <Show when={car().location_name}>
              <span>· {car().location_name}</span>
            </Show>
          </div>
          <div class="magazine__cover-tags">
            <span class={`tag ${deal().badge_class}`}>{deal().label}</span>
            <span class={`badge ${badge().cls}`}>{badge().label}</span>
            {urgency() && <span class={`tag ${urgency()!.cls}`}>Next: {urgency()!.part}</span>}
            {car().timeless && <span class="tag tag--timeless">★ TIMELESS</span>}
          </div>
        </div>
      </div>
      <div class="magazine__cover-foot">
        <ScoreRing score={car().longevity_score} size="lg" />
        <span class="listing-card__tco">~{fmt(car().price_czk + car().avg_annual_repair_czk * 5)} TCO to 200k</span>
      </div>
    </a>
  );
}

function EditorialCard(props: { car: Car; rank: number }) {
  const car = () => props.car;
  const deal = createMemo(() => getDealRating(car()));
  const badge = createMemo(() => marketBadge(car().market?.price_vs_market_pct ?? 0));
  const urgency = createMemo(() => nextUrgency(car().mileage_km, car().common_failures ?? []));
  const pullquote = () => car().timeless_note ?? deal().summary;
  const [imgError, setImgError] = createSignal(false);
  const src = () => imgSrc(car());

  return (
    <a class="magazine__card" href={`/cars/${car().id}`}>
      <div class="magazine__card-media">
        {src() && !imgError() ? (
          <img alt={`${car().make} ${car().model}`} loading="lazy" onError={() => setImgError(true)} src={src()!} />
        ) : (
          <div class="listing-card__placeholder">
            <span>
              {car().make[0]}
              {car().model[0]}
            </span>
          </div>
        )}
        <span class="magazine__card-rank">#{props.rank}</span>
      </div>
      <div class="magazine__card-body">
        <h3 class="magazine__card-title">
          {car().make} {car().model} {car().trim ?? ""}
        </h3>
        <p class="magazine__card-pullquote">{pullquote()}</p>
        <div class="magazine__card-specs">
          {car().year} · {fmt(car().mileage_km)} km · {car().fuel} · {car().transmission}
        </div>
        <div class="magazine__card-price-row">
          <span class="magazine__card-price">{fmt(car().price_czk)} Kč</span>
          <span class="magazine__card-repair">{fmt(car().avg_annual_repair_czk)} Kč/yr</span>
        </div>
        <div class="magazine__card-tags">
          <span class={`tag ${deal().badge_class}`}>{deal().label}</span>
          <span class={`badge ${badge().cls}`}>{badge().label}</span>
          {urgency() && <span class={`tag ${urgency()!.cls}`}>Next: {urgency()!.part}</span>}
          <ScoreRing score={car().longevity_score} size="sm" />
        </div>
      </div>
    </a>
  );
}
