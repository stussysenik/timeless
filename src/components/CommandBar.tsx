import { useNavigate } from "@solidjs/router";
import { type Accessor, createEffect, createMemo, createSignal, For, onMount, Show } from "solid-js";

export interface CommandAction {
  id: string;
  label: string;
  icon: string;
  hint?: string; // keyboard hint shown on the right
  run: () => void;
}

/**
 * The command bar — the single most important surface on the page.
 *
 * Design principle (attention / "what matters"): this is the one element that
 * owns the top of the feed. Everything routes through it. ⌘K focuses it;
 * ⌘0–⌘6 fire the seven highest-value presets without touching the mouse.
 * Each action shows its key hint so the shortcuts are discoverable, not hidden.
 */
export function CommandBar(props: {
  query: Accessor<string>;
  onQuery: (v: string) => void;
  actions: CommandAction[];
  viewMode: Accessor<string>;
  onViewMode: (v: string) => void;
  inputRef?: (el: HTMLInputElement) => void;
}) {
  const [focused, setFocused] = createSignal(false);
  const [open, setOpen] = createSignal(false);
  let inputRef: HTMLInputElement | undefined;

  const setRef = (el: HTMLInputElement) => {
    inputRef = el;
    props.inputRef?.(el);
  };

  const isMeta = (e: KeyboardEvent) => e.metaKey || e.ctrlKey;

  onMount(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      const typing = tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA";

      if (isMeta(e) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef?.focus();
        setOpen(true);
        return;
      }

      if (typing) {
        if (e.key === "Escape") {
          inputRef?.blur();
          setOpen(false);
        }
        return;
      }

      // ⌘0–⌘6 fire presets (only when not typing in a field).
      if (isMeta(e)) {
        const idx = Number(e.key);
        if (!Number.isNaN(idx) && props.actions[idx]) {
          e.preventDefault();
          props.actions[idx].run();
          return;
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  // Close the action list when navigating away from the input.
  createEffect(() => {
    if (!focused() && props.query() === "") setOpen(false);
  });

  const filteredActions = createMemo(() => {
    const q = props.query().trim().toLowerCase();
    if (!open() && q === "") return props.actions;
    if (q === "") return props.actions;
    return props.actions.filter((a) => a.label.toLowerCase().includes(q) || a.id.includes(q));
  });

  return (
    <div class="command-bar">
      <div
        class="command-bar__search surface surface--callout"
        classList={{ "command-bar__search--active": focused() }}
      >
        <span aria-hidden="true" class="command-bar__icon">
          ⌘
        </span>
        <input
          aria-label="Command bar — press ⌘K to focus"
          class="command-bar__input"
          onBlur={() => setFocused(false)}
          onFocus={() => {
            setFocused(true);
            setOpen(true);
          }}
          onInput={(e) => {
            props.onQuery(e.currentTarget.value);
            setOpen(true);
          }}
          placeholder="Search cars, engines, presets…"
          ref={setRef}
          value={props.query()}
        />
        <span class="command-bar__kbd">{focused() ? "esc" : "⌘K"}</span>
      </div>

      <Show when={open() && filteredActions().length > 0}>
        <div class="command-bar__list surface">
          <For each={filteredActions()}>
            {(action, i) => (
              <button
                class="command-bar__item"
                onClick={() => {
                  action.run();
                  setOpen(false);
                }}
              >
                <span class="command-bar__item-icon">{action.icon}</span>
                <span class="command-bar__item-label">{action.label}</span>
                <span class="command-bar__item-meta">
                  {action.hint ? (
                    <kbd class="command-bar__kbd">{action.hint}</kbd>
                  ) : (
                    <kbd class="command-bar__kbd">⌘{i()}</kbd>
                  )}
                </span>
              </button>
            )}
          </For>
        </div>
      </Show>
    </div>
  );
}
