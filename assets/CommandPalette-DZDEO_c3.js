var e=`import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import "./CommandPalette.css";

export interface CommandItem {
  /** Unique within its list. */
  id: string;
  label: string;
  /** Items with the same group are listed together under that heading. */
  group?: string;
  /** Quiet second line. */
  hint?: string;
  /** Extra words to match, e.g. ['dark', 'appearance']. */
  keywords?: string[];
  /** Keys shown on the right, e.g. ['G', 'H']. Display only. */
  shortcut?: string[];
  icon?: ReactNode;
  /** Followed when nothing else handles the item. */
  href?: string;
  disabled?: boolean;
  /** Turns the item into a page: choosing it shows these items, Backspace goes back. */
  items?: CommandItem[];
  onSelect?: () => void;
}

/**
 * CommandPalette — Ctrl/Cmd + K search for commands and pages, grouped, with
 * fuzzy matching. A vermilion marker glides to the active row, matched letters
 * are underlined, and items can open their own page of choices. Native dialog
 * (or inline), combobox pattern, zero dependencies besides React.
 */
export interface CommandPaletteProps {
  /** The commands. Defaults to a sample set. */
  items?: CommandItem[];
  /** Called with the chosen item (not for items that open a page). */
  onSelect?: (item: CommandItem) => void;
  /** Controlled open state. Omit to let the palette manage it. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Render the panel in the page instead of a dialog. */
  inline?: boolean;
  /** Listen for Ctrl/Cmd + hotkey. */
  shortcut?: boolean;
  hotkey?: string;
  /** Button that opens the palette. null hides it. */
  trigger?: ReactNode;
  placeholder?: string;
  /** Accessible name of the palette. */
  label?: string;
  emptyText?: string;
  closeOnSelect?: boolean;
  theme?: "dark" | "light";
  accent?: string;
  decoration?: "default" | "none";
  className?: string;
}

interface Match {
  item: CommandItem;
  score: number;
  marks: number[];
}

const icon = (d: string) => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

/** Sample commands: replace them with your own. */
const SAMPLE_COMMANDS: CommandItem[] = [
  {
    id: "home",
    label: "Home",
    group: "Go to",
    hint: "Back to the start page",
    shortcut: ["G", "H"],
    icon: icon("M4 11 12 4l8 7M6 10v10h12V10"),
  },
  {
    id: "components",
    label: "Components",
    group: "Go to",
    keywords: ["library", "browse"],
    shortcut: ["G", "C"],
    icon: icon("M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"),
  },
  {
    id: "templates",
    label: "Templates",
    group: "Go to",
    hint: "Whole pages built from sections",
    icon: icon("M4 4h16v6H4zM4 14h7v6H4zM15 14h5v6h-5z"),
  },
  {
    id: "changelog",
    label: "Changelog",
    group: "Go to",
    keywords: ["releases", "news"],
    icon: icon("M6 4h12v16H6zM9 8h6M9 12h6M9 16h3"),
  },
  {
    id: "theme",
    label: "Change theme",
    group: "Actions",
    hint: "Dark, light or system",
    keywords: ["appearance", "mode"],
    icon: icon("M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9Z"),
    items: [
      { id: "dark", label: "Dark", group: "Theme" },
      { id: "light", label: "Light", group: "Theme" },
      {
        id: "system",
        label: "Match my system",
        group: "Theme",
        keywords: ["auto", "os"],
      },
    ],
  },
  {
    id: "copy",
    label: "Copy install command",
    group: "Actions",
    keywords: ["shadcn", "npx"],
    shortcut: ["⇧", "C"],
    icon: icon("M9 9h11v11H9zM5 15V4h11"),
  },
  {
    id: "invite",
    label: "Invite a teammate",
    group: "Actions",
    hint: "Sends an email invite",
    icon: icon(
      "M15 19a6 6 0 0 0-12 0M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM19 8v6M16 11h6",
    ),
  },
  {
    id: "export",
    label: "Export as ZIP",
    group: "Actions",
    disabled: true,
    hint: "Available on the Team plan",
    icon: icon("M12 3v12m0 0 4-4m-4 4-4-4M4 19h16"),
  },
  {
    id: "shortcuts",
    label: "Keyboard shortcuts",
    group: "Help",
    keywords: ["keys", "hotkeys"],
    shortcut: ["?"],
    icon: icon("M3 7h18v10H3zM7 11h.01M11 11h.01M15 11h.01M8 14h8"),
  },
  {
    id: "support",
    label: "Contact support",
    group: "Help",
    hint: "We reply within a day",
    icon: icon("M4 5h16v11H8l-4 4z"),
  },
];

/** Subsequence match: consecutive letters and word starts score higher. */
function fuzzy(
  query: string,
  text: string,
): { score: number; marks: number[] } | null {
  const q = query.toLowerCase();
  const t = text.toLowerCase();
  const marks: number[] = [];
  let score = 0;
  let from = 0;
  for (const ch of q) {
    if (ch === " ") continue;
    const at = t.indexOf(ch, from);
    if (at < 0) return null;
    const start = at === 0 || /[\\s\\-_/.]/.test(t[at - 1] ?? "");
    score +=
      1 +
      (marks.length && marks[marks.length - 1] === at - 1 ? 4 : 0) +
      (start ? 3 : 0) -
      Math.min(at - from, 6) * 0.15;
    marks.push(at);
    from = at + 1;
  }
  return { score: score - t.length * 0.01, marks };
}

function search(list: CommandItem[], query: string): Match[] {
  const q = query.trim();
  if (!q) return list.map((item) => ({ item, score: 0, marks: [] }));
  const found: Match[] = [];
  for (const item of list) {
    const own = fuzzy(q, item.label);
    if (own) {
      found.push({ item, score: own.score + 10, marks: own.marks });
      continue;
    }
    const extra = [item.hint ?? "", ...(item.keywords ?? [])]
      .map((w) => fuzzy(q, w))
      .filter((m) => m !== null);
    if (extra.length)
      found.push({
        item,
        score: Math.max(...extra.map((m) => m.score)),
        marks: [],
      });
  }
  return found.sort((a, b) => b.score - a.score);
}

const noop = () => () => {};
const isMac = () =>
  /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

function Highlight({ text, marks }: { text: string; marks: number[] }) {
  if (!marks.length) return <>{text}</>;
  const set = new Set(marks);
  const parts: ReactNode[] = [];
  let run = "";
  let on = false;
  const flush = (key: number) => {
    if (run)
      parts.push(
        on ? (
          <span key={key} className="cg-cmdk__match">
            {run}
          </span>
        ) : (
          run
        ),
      );
    run = "";
  };
  for (let i = 0; i < text.length; i++) {
    if (set.has(i) !== on) {
      flush(i);
      on = set.has(i);
    }
    run += text[i];
  }
  flush(text.length);
  return <>{parts}</>;
}

/** @param {Record<string, any>} props */
export default function CommandPalette({
  items = SAMPLE_COMMANDS,
  onSelect,
  open,
  defaultOpen = false,
  onOpenChange,
  inline = false,
  shortcut = true,
  hotkey = "k",
  trigger = "Search",
  placeholder = "Type a command or search…",
  label = "Command palette",
  emptyText = "No results",
  closeOnSelect = true,
  theme = "dark",
  accent = '#FF5A1F',
  decoration = "none",
  className = "",
}: CommandPaletteProps) {
  const uid = useId();
  const [local, setLocal] = useState(defaultOpen);
  const visible = inline || (open ?? local);
  const [query, setQuery] = useState("");
  const [stack, setStack] = useState<CommandItem[]>([]);
  const [active, setActive] = useState(0);
  // Which way the page transition slides: forward into a page, back out of one.
  const [dir, setDir] = useState<"fwd" | "back">("fwd");
  // Mac shows ⌘, everything else Ctrl. The server and the first client render say Ctrl, so hydration matches.
  const mac = useSyncExternalStore(noop, isMac, () => false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(visible);

  const page = useMemo(
    () => (stack.length ? (stack[stack.length - 1]!.items ?? []) : items),
    [stack, items],
  );
  const groups = useMemo(() => {
    const out: { name: string; matches: Match[] }[] = [];
    for (const m of search(page, query)) {
      const name = m.item.group ?? "";
      let g = out.find((x) => x.name === name);
      if (!g) out.push((g = { name, matches: [] }));
      g.matches.push(m);
    }
    return out;
  }, [page, query]);
  const flat = useMemo(() => groups.flatMap((g) => g.matches), [groups]);
  const enabled = (i: number) => !!flat[i] && !flat[i]!.item.disabled;
  const firstEnabled = flat.findIndex((m) => !m.item.disabled);
  const current = enabled(active) ? active : firstEnabled;
  const optionId = (i: number) => uid + "-o" + i;
  const listId = uid + "-list";

  const change = (next: boolean) => {
    if (!next) {
      setQuery("");
      setStack([]);
    }
    if (open === undefined) setLocal(next);
    onOpenChange?.(next);
  };

  const changeRef = useRef(change);
  // Keep the latest values for the window listener without re-subscribing.
  useLayoutEffect(() => {
    changeRef.current = change;
    visibleRef.current = visible;
  });

  // Dialog: open as a modal, focus the field, give focus back on close.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (inline || !visible || !dialog) return;
    const previous = document.activeElement;
    if (!dialog.open) dialog.showModal();
    inputRef.current?.focus();
    return () => {
      if (dialog.open) dialog.close();
      if (previous instanceof HTMLElement && previous.isConnected)
        previous.focus();
    };
  }, [visible, inline]);

  // Ctrl/Cmd + K. The first palette on the page takes it; others see defaultPrevented.
  useEffect(() => {
    if (!shortcut) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (
        e.defaultPrevented ||
        e.isComposing ||
        !(e.metaKey || e.ctrlKey) ||
        e.altKey ||
        e.shiftKey
      )
        return;
      if (e.key.toLowerCase() !== hotkey.toLowerCase()) return;
      e.preventDefault();
      if (inline) inputRef.current?.focus();
      else changeRef.current(!visibleRef.current);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shortcut, hotkey, inline]);
  // Glide the marker to the active row. Runs when the row changes, never per frame.
  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    const marker = markerRef.current;
    if (!scroller || !marker) return;
    const place = () => {
      const row =
        current >= 0
          ? scroller.querySelector<HTMLElement>(
              '[data-index="' + current + '"]',
            )
          : null;
      if (!row) {
        marker.style.opacity = "0";
        return;
      }
      const top =
        row.getBoundingClientRect().top -
        scroller.getBoundingClientRect().top +
        scroller.scrollTop;
      const jump = marker.style.opacity !== "1";
      if (jump) marker.style.transition = "none";
      marker.style.transform = "translateY(" + top + "px)";
      marker.style.height = row.offsetHeight + "px";
      marker.style.opacity = "1";
      if (jump) {
        void marker.offsetHeight;
        marker.style.transition = "";
      }
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(scroller);
    return () => ro.disconnect();
  }, [current, groups, visible]);

  const reveal = (i: number) => {
    const scroller = scrollerRef.current;
    const row = scroller?.querySelector<HTMLElement>(
      '[data-index="' + i + '"]',
    );
    if (!scroller || !row) return;
    const top =
      row.getBoundingClientRect().top -
      scroller.getBoundingClientRect().top +
      scroller.scrollTop;
    if (top < scroller.scrollTop) scroller.scrollTop = top - 8;
    else if (
      top + row.offsetHeight >
      scroller.scrollTop + scroller.clientHeight
    )
      scroller.scrollTop = top + row.offsetHeight - scroller.clientHeight + 8;
  };

  const move = (step: number) => {
    if (firstEnabled < 0) return;
    let i = current;
    for (let n = 0; n < flat.length; n++) {
      i = (i + step + flat.length) % flat.length;
      if (enabled(i)) break;
    }
    setActive(i);
    reveal(i);
  };

  const choose = (item: CommandItem) => {
    if (item.disabled) return;
    if (item.items) {
      setDir("fwd");
      setStack((s) => [...s, item]);
      setQuery("");
      setActive(0);
      inputRef.current?.focus();
      return;
    }
    item.onSelect?.();
    onSelect?.(item);
    if (closeOnSelect && !inline) change(false);
    else {
      setQuery("");
      setStack([]);
    }
    if (item.href && !item.onSelect && !onSelect)
      window.location.assign(item.href);
  };

  const goToDepth = (depth: number) => {
    setDir("back");
    setStack((s) => s.slice(0, depth));
    setQuery("");
    setActive(0);
    inputRef.current?.focus();
  };
  const back = () => goToDepth(stack.length - 1);

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      move(e.key === "ArrowDown" ? 1 : -1);
    } else if (e.key === "Enter") {
      const m = flat[current];
      if (m) {
        e.preventDefault();
        choose(m.item);
      }
    } else if (e.key === "Backspace" && !query && stack.length) {
      e.preventDefault();
      back();
    } else if (e.key === "Escape" && (query || stack.length)) {
      // Clear, then go back a page; with nothing left, Escape closes the dialog natively.
      e.preventDefault();
      if (query) setQuery("");
      else back();
    }
  };

  const count = flat.length;
  const keys = (mac ? "⌘" : "Ctrl") + " " + hotkey.toUpperCase();
  const vars = { "--cmdk-accent-prop": accent } as CSSProperties;
  const parent = stack[stack.length - 1];

  const panel = (
    <div data-m="pane"
      className={"cg-cmdk__panel" + (inline ? " " + className : "")}
      data-decoration={decoration}
      data-inline={inline || undefined}
    >
      <div className="cg-cmdk__head">
        <span className="cg-cmdk__search" aria-hidden="true">
          {icon("M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4")}
        </span>
        {parent && (
          <div className="cg-cmdk__crumbs">
            {stack.length > 1 && (
              <button data-m="key"
                type="button"
                className="cg-cmdk__crumb-root"
                onClick={() => goToDepth(0)}
                aria-label="Back to start"
              >
                <span aria-hidden="true">…</span>
              </button>
            )}
            <button
              type="button"
              className="cg-cmdk__crumb"
              onClick={back}
              aria-label={"Back from " + parent.label}
            >
              <span className="cg-cmdk__chip">
                <span aria-hidden="true">‹ </span>
                {parent.label}
              </span>
            </button>
          </div>
        )}
        <input
          ref={inputRef}
          className="cg-cmdk__input"
          type="text"
          role="combobox"
          aria-label={parent ? label + ": " + parent.label : label}
          aria-expanded={count > 0}
          aria-controls={count > 0 ? listId : undefined}
          aria-autocomplete="list"
          aria-activedescendant={current >= 0 ? optionId(current) : undefined}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder={
            parent ? "Search " + parent.label.toLowerCase() + "…" : placeholder
          }
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
            if (scrollerRef.current) scrollerRef.current.scrollTop = 0;
          }}
          onKeyDown={onKeyDown}
        />
        {!inline && (
          <button data-m="key"
            type="button"
            className="cg-cmdk__esc"
            onClick={() => change(false)}
            aria-label="Close"
          >
            Esc
          </button>
        )}
      </div>
      <div ref={scrollerRef} className="cg-cmdk__scroller">
        <div data-m="glide" ref={markerRef} className="cg-cmdk__marker" aria-hidden="true" />
        <div
          key={stack.map((s) => s.id).join("/")}
          data-dir={dir}
          className="cg-cmdk__page"
        >
          {count > 0 ? (
            <div
              id={listId}
              role="listbox"
              aria-label={parent ? parent.label : label}
              className="cg-cmdk__list"
            >
              {groups.map((g, gi) => {
                const head = uid + "-g" + gi;
                return (
                  <div
                    key={g.name || gi}
                    role="group"
                    aria-labelledby={g.name ? head : undefined}
                    aria-label={g.name ? undefined : "Results"}
                    className="cg-cmdk__group"
                  >
                    {g.name && (
                      <div
                        id={head}
                        className="cg-cmdk__heading"
                        aria-hidden="true"
                      >
                        {g.name}
                      </div>
                    )}
                    {g.matches.map((m) => {
                      const i = flat.indexOf(m);
                      return (
                        <div data-m="wheel"
                          key={m.item.id}
                          id={optionId(i)}
                          role="option"
                          aria-selected={i === current}
                          aria-disabled={m.item.disabled || undefined}
                          data-index={i}
                          className="cg-cmdk__option"
                          onPointerMove={() =>
                            i !== current && enabled(i) && setActive(i)
                          }
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => choose(m.item)}
                        >
                          {m.item.icon != null && (
                            <span className="cg-cmdk__icon" aria-hidden="true">
                              {m.item.icon}
                            </span>
                          )}
                          <span className="cg-cmdk__text">
                            <span className="cg-cmdk__label">
                              <Highlight text={m.item.label} marks={m.marks} />
                            </span>
                            {m.item.hint && (
                              <span className="cg-cmdk__hint">
                                {m.item.hint}
                              </span>
                            )}
                          </span>
                          {m.item.shortcut && (
                            <span className="cg-cmdk__keys">
                              <span className="cg-cmdk__sr">
                                {", shortcut " + m.item.shortcut.join(" ")}
                              </span>
                              {m.item.shortcut.map((k, ki) => (
                                <kbd data-m="cap"
                                  key={ki}
                                  className="cg-cmdk__kbd"
                                  aria-hidden="true"
                                >
                                  {k}
                                </kbd>
                              ))}
                            </span>
                          )}
                          {m.item.items && (
                            <span className="cg-cmdk__more">
                              <span className="cg-cmdk__sr">
                                , opens more choices
                              </span>
                              <span aria-hidden="true">›</span>
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="cg-cmdk__empty">
              <strong>{emptyText}</strong>
              {query && <span>for “{query}”</span>}
            </div>
          )}
        </div>
      </div>
      <div className="cg-cmdk__foot" aria-hidden="true">
        <span>
          <kbd data-m="cap" className="cg-cmdk__kbd">↑</kbd>
          <kbd data-m="cap" className="cg-cmdk__kbd">↓</kbd> move
        </span>
        <span>
          <kbd data-m="cap" className="cg-cmdk__kbd">↵</kbd> open
        </span>
        <span>
          <kbd data-m="cap" className="cg-cmdk__kbd">Esc</kbd>{" "}
          {query || inline ? "clear" : stack.length ? "back" : "close"}
        </span>
        <span className="cg-cmdk__count">
          {count + (count === 1 ? " result" : " results")}
        </span>
      </div>
      <div className="cg-cmdk__sr" role="status" aria-live="polite">
        {query
          ? count
            ? count + (count === 1 ? " result" : " results")
            : emptyText
          : ""}
      </div>
    </div>
  );

  if (inline) {
    return (
      <div data-mech="command-palette" className="cg-cmdk cg-cmdk--inline" data-theme={theme} style={vars}>
        {panel}
      </div>
    );
  }

  return (
    <>
      {trigger != null && (
        <button data-m="key" data-mech="command-palette"
          type="button"
          className={"cg-cmdk cg-cmdk__trigger " + className}
          data-theme={theme}
          style={vars}
          aria-haspopup="dialog"
          aria-keyshortcuts={
            shortcut
              ? (mac ? "Meta+" : "Control+") + hotkey.toUpperCase()
              : undefined
          }
          onClick={() => change(true)}
        >
          <span aria-hidden="true">
            {icon("M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4")}
          </span>
          <span className="cg-cmdk__trigger-label">{trigger}</span>
          {shortcut && (
            <kbd data-m="cap"
              className="cg-cmdk__kbd cg-cmdk__trigger-keys"
              aria-hidden="true"
            >
              {keys}
            </kbd>
          )}
        </button>
      )}
      <dialog data-mech="command-palette"
        ref={dialogRef}
        className="cg-cmdk cg-cmdk__dialog"
        data-theme={theme}
        style={vars}
        aria-label={label}
        onClose={() => {
          if (visibleRef.current) change(false);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) change(false);
        }}
        onKeyDown={(e) => {
          if (e.key !== "Tab") return;
          const nodes = Array.from(
            e.currentTarget.querySelectorAll<HTMLElement>("button,input"),
          ).filter(
            (el) => !el.matches(":disabled") && el.getClientRects().length,
          );
          const first = nodes[0];
          const last = nodes[nodes.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last?.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first?.focus();
          }
        }}
      >
        {visible && panel}
      </dialog>
    </>
  );
}
`;export{e as default};