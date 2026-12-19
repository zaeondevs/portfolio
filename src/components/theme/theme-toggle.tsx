"use client";

import { useSyncExternalStore } from "react";
import { setTheme, type Theme } from "@/lib/theme";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function getTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

/* Upper half only, so rays never cross the screw base */
const RAYS = [-90, -45, 0, 45, 90];

/* Animated bulb: light mode = bulb lit (glass fills, rays burst out, slight swing);
   dark mode = bulb off (rays retract, a slash draws across). Pure SVG + CSS transitions. */
export function ThemeToggle({ size = 20 }: { size?: number }) {
  const theme = useSyncExternalStore<Theme | null>(subscribe, getTheme, () => null);
  const on = theme === "light";
  const next: Theme = on ? "dark" : "light";
  const label = theme ? `Switch to ${next} mode` : "Toggle light and dark mode";

  return (
    <button
      type="button"
      className="theme-toggle"
      data-on={on ? "true" : "false"}
      onClick={() => setTheme(next)}
      aria-label={label}
      title={theme ? label : undefined}
    >
      <svg
        className="bulb"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <g className="bulb__rays">
          {RAYS.map((deg) => (
            <line key={deg} x1="12" y1="1.2" x2="12" y2="2.6" transform={`rotate(${deg} 12 9.5)`} />
          ))}
        </g>
        <g className="bulb__body">
          <path
            className="bulb__glass"
            d="M8.6 15.2c0-1.6-2.1-2.9-2.1-5.6a5.5 5.5 0 0 1 11 0c0 2.7-2.1 4-2.1 5.6Z"
          />
          <path d="M9.5 18h5" />
          <path d="M10.3 20.6h3.4" />
          <path className="bulb__filament" d="M10.4 15.2v-3.1l1.6 1.3 1.6-1.3v3.1" />
        </g>
        <line className="bulb__slash" x1="4" y1="3.5" x2="20" y2="21" />
      </svg>
    </button>
  );
}
