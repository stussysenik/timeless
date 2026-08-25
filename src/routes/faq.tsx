import { A } from "@solidjs/router";

const FAQS: { q: string; a: string }[] = [
  {
    q: "Where does the data come from?",
    a: "A curated inventory of Prague-area used-car listings, enriched with documented common failures for each vehicle. Sources and freshness are shown on every listing.",
  },
  {
    q: "How is the longevity score calculated?",
    a: "It is a deterministic index (0–100) over the powertrain family's reliability, the cost and frequency of common failures, and the engineering simplicity of the car. It is reproducible — the same car always yields the same score.",
  },
  {
    q: "What does TCO mean?",
    a: "Total cost of ownership to 200,000 km: the purchase price plus the sum of all documented common failures expected before that mileage. The projection is year-by-year and respects your annual kilometre setting.",
  },
  {
    q: "Is the market price live?",
    a: "No. The market benchmark is a deterministic value derived from each listing (±12% CRC32 variance) to give stable price-vs-market context without live scraping.",
  },
  {
    q: "What is a 'snipe' deal?",
    a: "A car priced at least 5% below its market benchmark with a longevity score of 80 or above — the intersection of underpriced and long-lived.",
  },
  {
    q: "Why 'fewest parts'?",
    a: "Naturally aspirated engines with a lifetime timing chain have the fewest high-cost failure modes — no turbo, no belt-driven timing. They tend to be the cheapest to keep alive.",
  },
  {
    q: "Can I save cars to compare?",
    a: "Yes. Click the ☆ pick button on any listing. Picks are stored locally in your browser and power the Saved preset on the feed.",
  },
];

export default function FAQ() {
  return (
    <section class="chapter" style={{ "max-width": "75ch" }}>
      <h1 style={{ "font-size": "var(--font-size-3xl)" }}>FAQ</h1>
      <p class="lead mt-3 text-lg">Frequently asked questions about how Timeless values a car.</p>
      <div class="flex flex-col gap-4 mt-6">
        {FAQS.map((f) => (
          <div class="surface p-5 surface--callout">
            <h3 class="font-bold text-lg mb-2">{f.q}</h3>
            <p class="text-base text-[var(--text-secondary)] leading-relaxed">{f.a}</p>
          </div>
        ))}
      </div>
      <p class="text-sm font-mono text-[var(--text-tertiary)] mt-6">
        Looking for the full methodology?{" "}
        <A class="font-semibold" href="/methodology">
          Read it here
        </A>
        .
      </p>
    </section>
  );
}
