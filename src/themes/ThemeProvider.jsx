import { useState, useEffect, useCallback, useMemo } from "react";
import {
  THEME_CONFIG,
  THEME_IDS,
  THEME_STORAGE_KEY,
  isValidThemeId,
} from "./themeConfig";
import { ThemeContext } from "./ThemeContext";
import { useTimeTheme } from "../hooks/useTimeTheme";

function readStoredThemeOverride() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isValidThemeId(saved) ? saved : "auto";
  } catch {
    return "auto";
  }
}

export function ThemeProvider({ children }) {
  const { istTheme, istHour, istTimeLabel } = useTimeTheme();
  const [mode, setMode] = useState(() => readStoredThemeOverride());

  const activeThemeId = mode === "auto" ? istTheme : mode;
  const theme = THEME_CONFIG[activeThemeId] || THEME_CONFIG[THEME_IDS.GOLDEN];

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", activeThemeId);
    root.style.colorScheme = activeThemeId === THEME_IDS.DOOMSDAY ? "dark" : "light";
  }, [activeThemeId]);

  const setThemeMode = useCallback((nextMode) => {
    if (nextMode === "auto") {
      try {
        window.localStorage.removeItem(THEME_STORAGE_KEY);
      } catch {
        // Ignore storage errors in restricted browsing contexts
      }
      setMode("auto");
      return;
    }

    if (isValidThemeId(nextMode)) {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, nextMode);
      } catch {
        // Ignore storage errors in restricted browsing contexts
      }
      setMode(nextMode);
    }
  }, []);

  const value = useMemo(
    () => ({
      mode,
      activeThemeId,
      theme,
      istTheme,
      istHour,
      istTimeLabel,
      isAuto: mode === "auto",
      setThemeMode,
    }),
    [mode, activeThemeId, theme, istTheme, istHour, istTimeLabel, setThemeMode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
