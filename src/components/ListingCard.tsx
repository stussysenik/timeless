import { createSignal } from "solid-js";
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
  const { car } = props;
  const deal = getDealRating(car);
  const atomic = getAtomicProperties(car);
  const [imgError, setImgError] = createSignal(false);
  const img = () =>
    car.media?.find((m) => m.provenance === "advert" && m.status !== "blocked")?.media_url ??
    car.media?.find((m) => m.status !== "blocked")?.media_url ??
    car.image_url ??
    null;
  const { enabled: locActive } = useLocation();

  return (
    <a class="listing-card" href={`/cars/${car.id}`}>
      <div class="listing-card__media">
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

        <span
          class={`listing-card__availability listing-card__availability--${car.available_now ? "available" : "catalog"}`}
        >
          {car.available_now ? "Available to buy" : "Catalog"}
          {locActive() && car._distance_km != null && <span class="listing-card__distance">{car._distance_km} km</span>}
        </span>

        <span class="listing-card__rank">#{props.rank}</span>

        <button
          aria-label={props.saved ? "Remove from picks" : "Save pick"}
          class="listing-card__pick"
          classList={{ "listing-card__pick--active": props.saved }}
          onClick={(e) => {
            e.preventDefault();
            props.onToggle();
          }}
          type="button"
        >
          {props.saved ? "★" : "☆"}
        </button>

        <div class="listing-card__body">
          <div class="listing-card__top-row">
            <h3 class="listing-card__title">
              {car.make} {car.model}
            </h3>
            <ScoreRing score={car.longevity_score} size="sm" />
          </div>

          <div class="listing-card__engine">{atomic.engine}</div>

          <div class="listing-card__specs">
            {car.year} · {fmt(car.mileage_km)} km · {car.transmission}
          </div>

          <div class="listing-card__price-row">
            <span class="listing-card__price">{fmt(car.price_czk)} Kč</span>
            <span class="listing-card__repair">{fmt(car.avg_annual_repair_czk)} Kč/yr</span>
          </div>

          <div class="listing-card__tags">
            <span class={`tag ${deal.badge_class}`}>{deal.label}</span>
            {car.timeless && <span class="tag tag--timeless">★ TIMELESS</span>}
          </div>
        </div>
      </div>

      <div class="listing-card__meta">
        <span class="listing-card__longevity" style={{ color: scoreColor(car.longevity_score) }}>
          ♥ {car.longevity_score}
        </span>
        <span class="listing-card__tco">~{fmt(car.price_czk + car.avg_annual_repair_czk * 5)} TCO</span>
      </div>
    </a>
  );
}
