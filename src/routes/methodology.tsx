import { A } from "@solidjs/router";

export default function Methodology() {
  return (
    <section class="chapter" style={{ "max-width": "70ch" }}>
      <h1 style={{ "font-size": "var(--font-size-2xl)" }}>Methodology</h1>
      <p class="lead mt-3">
        Timeless ranks used cars by what they will cost to keep alive to 200,000 km.
        Every number is a deterministic function of the data — no black boxes, no machine-learning drift.
      </p>

      <h2 class="chapter__title mt-6">Total cost of ownership</h2>
      <p class="text-sm text-[var(--text-secondary)]">
        TCO = purchase price + the sum of every documented common failure whose trigger mileage
        falls between the car's current mileage and 200,000 km. Failures are projected year-by-year
        from the owner's configurable annual kilometre default (15,000 km/yr).
      </p>

      <h2 class="chapter__title mt-6">Longevity score</h2>
      <p class="text-sm text-[var(--text-secondary)]">
        A 0–100 index combining the reliability of the powertrain family, the cost and frequency
        of its common failures, and the engineering simplicity of the vehicle. Higher is longer-lived.
      </p>

      <h2 class="chapter__title mt-6">Deal rating</h2>
      <p class="text-sm text-[var(--text-secondary)]">
        Each car is classified by a deterministic rule chain: a <strong>snipe</strong> is ≥5% under
        market with ≥80 longevity; <strong>bulletproof</strong> is ≥88 longevity; <strong>fewest parts</strong> is
        naturally aspirated with a lifetime timing chain; <strong>low upkeep</strong> is under 9,500 Kč/yr
        running cost; <strong>under market</strong> is pricing below its benchmark.
      </p>

      <h2 class="chapter__title mt-6">Market benchmark</h2>
      <p class="text-sm text-[var(--text-secondary)]">
        A deterministic per-listing benchmark is derived from the listing price with a stable
        ±12% variance (CRC32-based, matching the original data pipeline). It represents a
        plausible market average, not a live scrape.
      </p>

      <h2 class="chapter__title mt-6">Atomic properties</h2>
      <p class="text-sm text-[var(--text-secondary)]">
        Engine family, timing mechanism, induction, drivetrain and transmission are each derived
        deterministically from the make, model, trim and timeless notes — the mechanical facts
        that decide how a car ages.
      </p>

      <p class="text-xs font-mono text-[var(--text-tertiary)] mt-6">
        Questions? <A href="/faq">Read the FAQ</A>.
      </p>
    </section>
  );
}
