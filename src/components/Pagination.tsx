import { createMemo, For, Show } from "solid-js";

interface Props {
  total: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

const PAGE_SIZES = [12, 24, 48, 96];

/**
 * Universal pager. Works for any list — feed grid, magazine, garage, activity.
 * Shows page numbers with ellipsis for large counts, plus a per-page selector.
 */
export function Pagination(props: Props) {
  const totalPages = createMemo(() => Math.max(1, Math.ceil(props.total / props.pageSize)));

  // Build a compact page-number sequence: 1 … 4 5 [6] 7 8 … 25
  const pages = createMemo(() => {
    const total = totalPages();
    const current = props.page;
    const out: Array<number | "…"> = [];

    if (total <= 7) {
      for (let i = 1; i <= total; i++) out.push(i);
      return out;
    }

    // Always show first + last, and a window around the current page.
    out.push(1);
    if (current > 3) out.push("…");

    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);
    for (let i = start; i <= end; i++) out.push(i);

    if (current < total - 2) out.push("…");
    out.push(total);

    return out;
  });

  const from = createMemo(() => (props.total === 0 ? 0 : (props.page - 1) * props.pageSize + 1));
  const to = createMemo(() => Math.min(props.page * props.pageSize, props.total));

  return (
    <div class="pagination">
      <div class="pagination__info">
        <span>
          {from()}–{to()} of {props.total}
        </span>
        <div class="pagination__size">
          <span class="pagination__size-label">per page</span>
          <For each={PAGE_SIZES}>
            {(size) => (
              <button
                class="pagination__size-btn"
                classList={{ "pagination__size-btn--active": props.pageSize === size }}
                onClick={() => props.onPageSizeChange(size)}
                type="button"
              >
                {size}
              </button>
            )}
          </For>
        </div>
      </div>

      <Show when={totalPages() > 1}>
        <nav aria-label="Pagination" class="pagination__nav">
          <button
            class="pagination__arrow"
            disabled={props.page <= 1}
            onClick={() => props.onPageChange(props.page - 1)}
            type="button"
          >
            ‹ Prev
          </button>

          <For each={pages()}>
            {(p) =>
              p === "…" ? (
                <span class="pagination__ellipsis">…</span>
              ) : (
                <button
                  class="pagination__page"
                  classList={{ "pagination__page--active": props.page === p }}
                  onClick={() => props.onPageChange(p)}
                  type="button"
                >
                  {p}
                </button>
              )
            }
          </For>

          <button
            class="pagination__arrow"
            disabled={props.page >= totalPages()}
            onClick={() => props.onPageChange(props.page + 1)}
            type="button"
          >
            Next ›
          </button>
        </nav>
      </Show>
    </div>
  );
}
