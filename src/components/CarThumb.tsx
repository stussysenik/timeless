import { initials } from "~/core/format";
import type { Car } from "~/core/types";

interface Props {
  car: Car;
  placeholderClass?: string;
}

/** A car thumbnail. Shows the advert/reference image when available, otherwise
 *  a deterministic placeholder with the make/model initials. */
export function CarThumb(props: Props) {
  const car = props.car;
  const img = car.image_url;
  return (
    <div class={`feed-row__thumb ${props.placeholderClass ?? ""}`}>
      {img ? (
        <img src={img} alt={`${car.make} ${car.model}`} loading="lazy" />
      ) : (
        <div class="feed-row__thumb feed-row__thumb--placeholder">{initials(car.make, car.model)}</div>
      )}
    </div>
  );
}
