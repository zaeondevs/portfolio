"use client";

import { useEffect } from "react";
import { useSystemTheme } from "@/hooks/use-system-theme";

/* Applies system theme to root data attribute for token switching */
export function SystemThemeSync() {
  const theme = useSystemTheme();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return null;
}
