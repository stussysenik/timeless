import { Combobox, createListCollection, Select } from "@ark-ui/solid";
import { createMemo, createResource, createSignal, For, onMount, Show, Suspense } from "solid-js";
import { createFeed, PRESETS, type SortKey } from "~/components/feed";
import { ListingCard } from "~/components/ListingCard";
import { MagazineView } from "~/components/MagazineView";
import { Pagination } from "~/components/Pagination";
import type { FilterParams, Car } from "~/core/types";
import carsCatalog from "~/data/cars.json";
import { fetchCars } from "~/data/server";
import { useGarage } from "~/store/garage";
import { useLocation } from "~/store/location";
import { useViewMode } from "~/store/view";

export default function Home() {
  const [cars] = createResource(fetchCars, { initialValue: carsCatalog as unknown as Car[] });

  const [query, setQuery] = createSignal("");
  const [preset, setPreset] = createSignal("");
  const [comboboxOpen, setComboboxOpen] = createSignal(false);
  const [sortKey, setSortKey] = createSignal<SortKey>("deal");
  const [sortDir, setSortDir] = createSignal<"asc" | "desc">("asc");

  // Manual location fallback (geolocation denied / SSG / headless). Two small
  // inputs feed setManual(lat, lng) on apply.
  const [manualLat, setManualLat] = createSignal("50.0875");
  const [manualLng, setManualLng] = createSignal("14.4214");
  const applyManualLocation = () => {
    const lat = Number(manualLat());
    const lng = Number(manualLng());
    if (Number.isFinite(lat) && Number.isFinite(lng)) location.setManual(lat, lng);
  };

  const { toggle, has } = useGarage();
  const location = useLocation();
  const view = useViewMode();

  const filter = createMemo<FilterParams>(() => {
    // Activate the (already-working) geo-filter only when the user opts in.
    const coords = location.enabled() ? location.coords() : null;
    return {
      q: query(),
      preset: preset(),
      ...(coords ? { lat: coords.lat, lng: coords.lng, max_dist_km: location.radiusKm() } : {}),
    };
  });

  const RADIUS_OPTIONS = [25, 50, 100];

  const carsList = createMemo(() => cars() ?? []);
  const feed = createFeed(carsList, filter, sortKey, sortDir);

  // Pagination state — reset to page 1 whenever the result set changes
  // (filter, sort, or page-size change). The page size persists across
  // navigation; the page number resets on any filter/sort change.
  const [page, setPage] = createSignal(1);
  const [pageSize, setPageSize] = createSignal(24);

  // Reset page when the filtered result count changes (user changed filter/sort).
  let lastCount = 0;
  createMemo(() => {
    const count = feed.sorted().length;
    if (count !== lastCount) {
      lastCount = count;
      setPage(1);
    }
  });

  const onPageSizeChange = (size: number) => {
    setPageSize(size);
    setPage(1);
  };

  const paginatedCars = createMemo(() => {
    const start = (page() - 1) * pageSize();
    return feed.sorted().slice(start, start + pageSize());
  });

  // Combobox collection: the presets. Selecting one applies a curated filter;
  // typing filters by make/model. They're mutually exclusive — picking a preset
  // clears the query, typing clears the preset.
  const presetCollection = createMemo(() =>
    createListCollection({
      items: PRESETS,
      itemToValue: (p) => p.id,
      itemToString: (p) => p.label,
    }),
  );

  // Select collection: sort keys.
  const sortOptions = [
    { label: "Deal score", value: "deal" },
    { label: "Longevity", value: "longevity" },
    { label: "Price", value: "price" },
    { label: "Value", value: "value" },
    { label: "Mileage", value: "mileage" },
    { label: "Year", value: "year" },
    { label: "Repair cost", value: "repair" },
  ];
  const sortCollection = createListCollection({
    items: sortOptions,
    itemToValue: (o) => o.value,
    itemToString: (o) => o.label,
  });

  // Keyboard: / focuses the combobox input.
  let searchRef: HTMLInputElement | undefined;
  onMount(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
      if (e.key === "/" && !(e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        searchRef?.focus();
      } else if (e.key === "s") {
        setSortDir((d) => (d === "asc" ? "desc" : "asc"));
      } else if (e.key === "c") {
        setQuery("");
        setPreset("");
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  return (
    <Suspense fallback={<div class="empty-state">Loading inventory…</div>}>
      <Show when={cars()}>
        <section class="feed">
          <header class="feed__header">
            <div class="feed__title-block">
              <h1 class="feed__title">Timeless</h1>
              <p class="feed__lead">Prague used cars ranked by what they'll cost to keep alive to 200,000 km.</p>
            </div>

            <div class="feed__controls">
              <Combobox.Root
                allowCustomValue
                class="combobox"
                closeOnSelect
                collection={presetCollection()}
                inputValue={query()}
                onInputValueChange={(d) => {
                  const isPresetLabel = PRESETS.some((p) => p.label.toLowerCase() === d.inputValue.toLowerCase());
                  if (!isPresetLabel) {
                    setQuery(d.inputValue);
                    if (d.inputValue) setPreset("");
                    setComboboxOpen(true);
                  }
                }}
                onOpenChange={(d) => setComboboxOpen(d.open)}
                onValueChange={(d) => {
                  setPreset(d.value[0] ?? "");
                  setQuery("");
                  setComboboxOpen(false);
                }}
                open={comboboxOpen()}
                openOnChange
                openOnClick
                placeholder="Search make, model, or pick a preset…"
                selectionBehavior="replace"
              >
                <Combobox.Label class="sr-only">Search</Combobox.Label>
                <Combobox.Control class="combobox__control">
                  <Combobox.Input
                    class="combobox__input"
                    onFocus={() => setComboboxOpen(true)}
                    onInput={(e) => {
                      setQuery(e.currentTarget.value);
                      if (e.currentTarget.value) {
                        setPreset("");
                        setComboboxOpen(true);
                      }
                    }}
                    ref={(el) => (searchRef = el)}
                  />
                  <Combobox.ClearTrigger class="combobox__clear">×</Combobox.ClearTrigger>
                  <Combobox.Trigger class="combobox__trigger">▾</Combobox.Trigger>
                </Combobox.Control>
                <Combobox.Positioner class="combobox__positioner">
                  <Combobox.Content class="combobox__content">
                    <Combobox.Empty class="combobox__empty">No match</Combobox.Empty>
                    <For each={PRESETS}>
                      {(p) => (
                        <Combobox.Item class="combobox__item" item={p} item-value={p.id}>
                          <Combobox.ItemText class="combobox__item-label">
                            <span class="combobox__item-icon">{p.icon}</span>
                            {p.label}
                          </Combobox.ItemText>
                        </Combobox.Item>
                      )}
                    </For>
                  </Combobox.Content>
                </Combobox.Positioner>
              </Combobox.Root>

              <div class="feed__sort">
                <Select.Root
                  class="select"
                  collection={sortCollection}
                  onValueChange={(d) => setSortKey(d.value[0] as SortKey)}
                  value={[sortKey()]}
                >
                  <Select.Label class="sr-only">Sort by</Select.Label>
                  <Select.Control class="select__control">
                    <Select.ValueText class="select__value" />
                    <Select.Trigger class="select__trigger">▾</Select.Trigger>
                  </Select.Control>
                  <Select.Positioner class="select__positioner">
                    <Select.Content class="select__content">
                      <For each={sortOptions}>
                        {(o) => (
                          <Select.Item class="select__item" item={o} item-value={o.value}>
                            <Select.ItemText>{o.label}</Select.ItemText>
                          </Select.Item>
                        )}
                      </For>
                    </Select.Content>
                  </Select.Positioner>
                </Select.Root>

                <button
                  class="feed__dir"
                  onClick={() => setSortDir((d) => (d === "asc" ? "desc" : "asc"))}
                  type="button"
                >
                  {sortDir() === "asc" ? "↑ asc" : "↓ desc"}
                </button>
              </div>

              <div class="feed__view-toggle">
                <button
                  class="filter-chip"
                  classList={{ "filter-chip--active": view.mode() === "grid" }}
                  data-cy="view-grid"
                  onClick={() => view.setMode("grid")}
                  type="button"
                >
                  ▦ Grid
                </button>
                <button
                  class="filter-chip"
                  classList={{ "filter-chip--active": view.mode() === "magazine" }}
                  data-cy="view-magazine"
                  onClick={() => view.setMode("magazine")}
                  type="button"
                >
                  ▤ Magazine
                </button>
              </div>

              <div class="feed__near">
                <button
                  class="filter-chip"
                  classList={{ "filter-chip--active": location.enabled() }}
                  onClick={() => location.toggle()}
                  type="button"
                >
                  ◎ Near me{location.enabled() ? ` · ${location.radiusKm()} km` : ""}
                </button>
                <Show when={location.enabled()}>
                  <div class="feed__radius">
                    <For each={RADIUS_OPTIONS}>
                      {(km) => (
                        <button
                          class="filter-chip"
                          classList={{ "filter-chip--active": location.radiusKm() === km }}
                          onClick={() => location.setRadius(km)}
                          type="button"
                        >
                          {km}
                        </button>
                      )}
                    </For>
                  </div>
                </Show>
                <Show when={!location.enabled()}>
                  <div class="feed__location-manual">
                    <input
                      class="feed__location-input"
                      onInput={(e) => setManualLat(e.currentTarget.value)}
                      placeholder="lat"
                      type="text"
                      value={manualLat()}
                    />
                    <input
                      class="feed__location-input"
                      onInput={(e) => setManualLng(e.currentTarget.value)}
                      placeholder="lng"
                      type="text"
                      value={manualLng()}
                    />
                    <button class="btn-apply btn-apply--sm" onClick={applyManualLocation} type="button">
                      Set
                    </button>
                  </div>
                </Show>
              </div>
            </div>

            <div class="feed__count">
              {feed.sorted().length} result{feed.sorted().length === 1 ? "" : "s"}
            </div>
          </header>

          <Show
            fallback={
              <div class="empty-state">
                <div class="empty-state__icon">∅</div>
                <p>No cars match these criteria.</p>
              </div>
            }
            when={feed.sorted().length > 0}
          >
            <Show
              fallback={
                <div class="feed__grid">
                  <For each={paginatedCars()}>
                    {(car, i) => (
                      <ListingCard
                        car={car}
                        onToggle={() => toggle(car.id)}
                        rank={(page() - 1) * pageSize() + i() + 1}
                        saved={has(car.id)}
                      />
                    )}
                  </For>
                </div>
              }
              when={view.mode() === "magazine"}
            >
              <MagazineView cars={paginatedCars()} />
            </Show>

            <Pagination
              onPageChange={setPage}
              onPageSizeChange={onPageSizeChange}
              page={page()}
              pageSize={pageSize()}
              total={feed.sorted().length}
            />
          </Show>

          <p class="feed__shortcuts">
            <kbd>/</kbd> search · <kbd>s</kbd> sort · <kbd>c</kbd> clear
          </p>
        </section>
      </Show>
    </Suspense>
  );
}
