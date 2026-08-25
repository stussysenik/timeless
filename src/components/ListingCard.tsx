import { createMemo, createSignal, Show } from "solid-js";
import { getAtomicProperties, getDealRating } from "~/core";
import { fmt, scoreColor } from "~/core/format";
import type { Car } from "~/core/types";
import { useLocation } from "~/store/location";
import { ScoreRing } from "./ScoreRing";

interface Props {
  car: Car;
  rank: number;
  saved: boolean;
  onToggle: () => void;
}

/**
 * Image-forward listing card. The photograph is the product — everything else
 * is restrained context layered over a bottom gradient. No chrome, no decoration:
 * make/model, price, longevity, and the one fact that decides how a car ages.
 */
export function ListingCard(props: Props) {
  const car = () => props.car;
  const deal = createMemo(() => getDealRating(car()));
  const atomic = createMemo(() => getAtomicProperties(car()));
  const [imgError, setImgError] = createSignal(false);
  const img = () =>
    car().media?.find((m) => m.provenance === "advert" && m.status !== "blocked")?.media_url ??
    car().media?.find((m) => m.status !== "blocked")?.media_url ??
    car().image_url ??
    null;
  const { enabled: locActive } = useLocation();

  return (
    <a class="listing-card" href={`/cars/${car().id}`}>
      <div class="listing-card__media">
        {img() && !imgError() ? (
          <img
            alt={`${car().make} ${car().model}`}
            loading="lazy"
            onError={() => setImgError(true)}
            src={img() ?? ""}
          />
        ) : (
          <div class="listing-card__placeholder">
            <span>
              {car().make[0]}
              {car().model[0]}
            </span>
          </div>
        )}

        <div class="listing-card__gradient" />

        <span
          class={`listing-card__availability listing-card__availability--${car().available_now ? "available" : "catalog"}`}
        >
          {car().available_now ? "Available to buy" : "Catalog"}
        </span>

        <button
          aria-label={props.saved ? "Remove from garage" : "Save to garage"}
          class="listing-card__save"
          classList={{ "listing-card__save--saved": props.saved }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            props.onToggle();
          }}
          type="button"
        >
          {props.saved ? "★" : "☆"}
        </button>

        <span class="listing-card__rank">#{props.rank}</span>

        <div class="listing-card__body">
          <div class="listing-card__top">
            <h2 class="listing-card__title">
              {car().make} {car().model}
            </h2>
            <span class="listing-card__trim">{car().trim ?? `${car().year} · ${fmt(car().mileage_km)} km`}</span>
          </div>

          <div class="listing-card__meta">
            <span class="listing-card__price">{fmt(car().price_czk)} Kč</span>
            <span class="listing-card__repair">~{fmt(car().avg_annual_repair_czk)} Kč/yr</span>
          </div>

          <p class="listing-card__summary">{car().timeless_note ?? deal().summary}</p>

          <div class="listing-card__tags">
            <span class={`tag ${deal().badge_class}`}>{deal().label}</span>
            {car().timeless && <span class="tag tag--timeless">★ TIMELESS</span>}
            <Show when={locActive() && car()._distance_km !== undefined}>
              <span class="tag tag--neutral">{car()._distance_km} km</span>
            </Show>
          </div>
        </div>
      </div>

      <div class="listing-card__foot">
        <ScoreRing score={car().longevity_score} size="md" />
        <span class="listing-card__tco">~{fmt(car().price_czk + car().avg_annual_repair_czk * 5)} TCO to 200k</span>
      </div>
    </a>
  );
}
