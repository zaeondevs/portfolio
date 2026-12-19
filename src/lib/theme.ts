export const THEME = {
  light: {
    bgPrimary: "#ffffff",
    bgSecondary: "#f7f7f7",
    textPrimary: "#000000",
    textSecondary: "#1f1f1f",
    textMuted: "#595959",
    border: "#d9d9d9",
  },
  dark: {
    bgPrimary: "#000000",
    bgSecondary: "#111111",
    textPrimary: "#ffffff",
    textSecondary: "#e5e5e5",
    textMuted: "#9f9f9f",
    border: "#2d2d2d",
  },
} as const;

export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

/* Runs in <head> before first paint: applies the saved choice, else the OS
   preference, so the page never flashes the wrong theme. */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.theme=t;}catch(e){}})();`;

export function setTheme(theme: Theme) {
  const root = document.documentElement;
  /* Pause every CSS transition for the switch, so all surfaces (page, header,
     cards, borders) change in the same frame instead of fading at different speeds */
  root.classList.add("theme-switching");
  root.dataset.theme = theme;
  void root.offsetHeight; // apply the new colours while transitions are off
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* storage blocked: the choice lasts for this page view only */
  }
}
