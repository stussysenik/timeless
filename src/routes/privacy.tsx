export default function Privacy() {
  return (
    <section class="chapter" style={{ "max-width": "75ch" }}>
      <h1 style={{ "font-size": "var(--font-size-3xl)" }}>Privacy</h1>
      <p class="lead mt-3 text-lg leading-relaxed">Timeless collects almost nothing about you.</p>

      <h2 class="chapter__title mt-8">What we store</h2>
      <p class="text-base text-[var(--text-secondary)] leading-relaxed">
        Your saved car picks are stored <em>only</em> in your browser's local storage. We do not create accounts, and we
        do not server-side store your picks or browsing history.
      </p>

      <h2 class="chapter__title mt-8">Analytics & tracking</h2>
      <p class="text-base text-[var(--text-secondary)] leading-relaxed">
        There are no third-party trackers, no advertising cookies, and no fingerprinting scripts. Page rendering is
        handled by SolidStart; the stylesheet is atomic CSS with no external font or script CDNs required.
      </p>

      <h2 class="chapter__title mt-8">Data processed</h2>
      <p class="text-base text-[var(--text-secondary)] leading-relaxed">
        The only personal data processed is the optional search/filter state in your current session. The JSON API
        serves only public listing intelligence.
      </p>
    </section>
  );
}
