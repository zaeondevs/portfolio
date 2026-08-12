"use client";

import { useEffect, useState } from "react";

export type SystemTheme = "light" | "dark";

/* Tracks OS color-scheme preference and live updates */
export function useSystemTheme(): SystemTheme {
  const [theme, setTheme] = useState<SystemTheme>("light");

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const updateTheme = (isDark: boolean) => {
      setTheme(isDark ? "dark" : "light");
    };

    updateTheme(media.matches);

    const listener = (event: MediaQueryListEvent) => {
      updateTheme(event.matches);
    };

    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, []);

  return theme;
}
