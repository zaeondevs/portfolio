"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";

/* Reading controls for blog posts: weight, oblique, and size within a fixed range.
   Saved in localStorage so the choice follows the reader across posts. */

const WEIGHTS = [
  { label: "Light", value: 300 },
  { label: "Regular", value: 400 },
  { label: "Medium", value: 500 },
  { label: "SemiBold", value: 600 },
  { label: "Bold", value: 700 },
  { label: "Black", value: 900 },
] as const;

/* Fixed range: big enough to help, small enough that the layout holds */
export const READER_SIZE_MIN = 12;
export const READER_SIZE_MAX = 28;

type Settings = { weight: number; oblique: boolean; size: number };

const DEFAULTS: Settings = { weight: 400, oblique: false, size: 17 };
const STORAGE_KEY = "reader-settings";
const EVENT = "reader-settings-change";

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

function parse(raw: string | null): Settings {
  if (!raw) return DEFAULTS;
  try {
    const v = JSON.parse(raw) as Partial<Settings>;
    const weight = WEIGHTS.some((w) => w.value === v.weight) ? (v.weight as number) : DEFAULTS.weight;
    const size = Number.isFinite(v.size) ? clamp(Math.round(v.size as number), READER_SIZE_MIN, READER_SIZE_MAX) : DEFAULTS.size;
    return { weight, oblique: v.oblique === true, size };
  } catch {
    return DEFAULTS;
  }
}

/* Snapshot must be referentially stable between renders, so cache by raw string */
let cachedRaw: string | null | undefined;
let cachedValue: Settings = DEFAULTS;
function getSnapshot(): Settings {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    /* storage blocked */
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedValue = parse(raw);
  }
  return cachedValue;
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function save(next: Settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage blocked: nothing persists, controls still reflect defaults */
  }
  window.dispatchEvent(new Event(EVENT));
}

export function ReaderSettings({ children }: { children: ReactNode }) {
  const settings = useSyncExternalStore(subscribe, getSnapshot, () => DEFAULTS);
  const update = (patch: Partial<Settings>) => save({ ...settings, ...patch });
  const isDefault =
    settings.weight === DEFAULTS.weight && settings.oblique === DEFAULTS.oblique && settings.size === DEFAULTS.size;

  const vars = {
    "--reader-size": `${settings.size}px`,
    "--reader-weight": settings.weight,
    "--reader-style": settings.oblique ? "italic" : "normal",
  } as CSSProperties;

  return (
    <>
      <div className="reader-bar" role="group" aria-label="Reading settings">
        <WeightMenu value={settings.weight} onChange={(weight) => update({ weight })} />

        <button
          type="button"
          className="reader-oblique"
          aria-pressed={settings.oblique}
          onClick={() => update({ oblique: !settings.oblique })}
          title={settings.oblique ? "Turn oblique off" : "Turn oblique on"}
        >
          <span className="reader-oblique__text">Oblique</span>
          {/* Slash = off; it erases when oblique is turned on */}
          <svg className="reader-oblique__slash" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden>
            <line x1="2" y1="26" x2="98" y2="4" />
          </svg>
        </button>

        <label className="reader-size">
          <span className="reader-size__end" aria-hidden>
            {READER_SIZE_MIN}px
          </span>
          <span className="sr-only">Text size</span>
          <input
            type="range"
            min={READER_SIZE_MIN}
            max={READER_SIZE_MAX}
            step={1}
            value={settings.size}
            onChange={(e) => update({ size: Number(e.target.value) })}
            aria-valuetext={`${settings.size} pixels`}
            title={`${settings.size}px`}
          />
          <span className="reader-size__end" aria-hidden>
            {READER_SIZE_MAX}px
          </span>
        </label>

        <button
          type="button"
          className="reader-reset"
          onClick={() => save(DEFAULTS)}
          data-hidden={isDefault ? "true" : undefined}
          tabIndex={isDefault ? -1 : undefined}
          aria-hidden={isDefault || undefined}
        >
          Reset
        </button>
      </div>

      <div className="reader-body" style={vars}>
        {children}
      </div>
    </>
  );
}

/* Weight picker styled like a plain text menu: button shows the current weight,
   the popover lists all weights (each previewed in its own weight). */
function WeightMenu({ value, onChange }: { value: number; onChange: (weight: number) => void }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const current = WEIGHTS.find((w) => w.value === value) ?? WEIGHTS[1];

  /* Close on outside click */
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  /* Move focus into the list when it opens */
  useEffect(() => {
    if (open) listRef.current?.focus();
  }, [open]);

  const openMenu = () => {
    setActive(Math.max(0, WEIGHTS.findIndex((w) => w.value === value)));
    setOpen(true);
  };
  const choose = (index: number) => {
    onChange(WEIGHTS[index].value);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onListKey = (e: KeyboardEvent<HTMLUListElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(WEIGHTS.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(WEIGHTS.length - 1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      choose(active);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div className="weight-menu" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="weight-menu__button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={`Font weight: ${current.label}`}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            openMenu();
          }
        }}
      >
        {current.label}
        <svg className="weight-menu__chevron" width="12" height="12" viewBox="0 0 12 12" aria-hidden>
          <path d="M2.5 7.5 6 4l3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-label="Font weight"
          aria-activedescendant={`${listId}-${active}`}
          className="weight-menu__list"
          onKeyDown={onListKey}
        >
          {WEIGHTS.map((w, i) => (
            <li
              key={w.value}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={w.value === value}
              data-active={i === active ? "true" : undefined}
              className="weight-menu__option"
              style={{ fontWeight: w.value }}
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(i)}
            >
              {w.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
