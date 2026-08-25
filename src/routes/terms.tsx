export default function Terms() {
  return (
    <section class="chapter" style={{ "max-width": "75ch" }}>
      <h1 style={{ "font-size": "var(--font-size-3xl)" }}>Terms</h1>
      <p class="lead mt-3 text-lg leading-relaxed">By using Timeless you agree to the following.</p>

      <h2 class="chapter__title mt-8">Information only</h2>
      <p class="text-base text-[var(--text-secondary)] leading-relaxed">
        Timeless provides deterministic repair-cost intelligence for information only. It is not mechanical advice,
        financial advice, or a guarantee of any vehicle's condition. Always inspect a vehicle independently before
        purchase.
      </p>

      <h2 class="chapter__title mt-8">Data</h2>
      <p class="text-base text-[var(--text-secondary)] leading-relaxed">
        Listing data is curated and enriched in good faith. Market benchmarks are deterministic estimates, not live
        prices. Timeless is not liable for decisions made on this basis.
      </p>

      <h2 class="chapter__title mt-8">Use</h2>
      <p class="text-base text-[var(--text-secondary)] leading-relaxed">
        The service is provided "as is" without warranty of any kind. Use of the JSON API is subject to fair-use rate
        limits. Reverse engineering of the scoring methodology is permitted for personal, non-commercial purposes only.
      </p>
    </section>
  );
}
