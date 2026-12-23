"use client";

import { createContext, useContext, useEffect, useMemo, useState, useSyncExternalStore } from "react";

const themes = ["neon", "minimal", "solarized"] as const;
export type ThemeName = (typeof themes)[number];

type ThemeContextValue = {
  theme: ThemeName;
  setTheme: (value: ThemeName) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const subscribe = () => () => {};

function readPreference(): ThemeName {
  try {
    const stored = window.localStorage.getItem("theme") as ThemeName | null;
    return stored && themes.includes(stored) ? stored : "neon";
  } catch {
    return "neon";
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const saved = useSyncExternalStore(subscribe, readPreference, (): ThemeName => "neon");
  const [choice, setTheme] = useState<ThemeName>();
  const theme = choice ?? saved;

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("theme-transition");
    root.dataset.theme = theme;
    if (choice) {
      try {
        window.localStorage.setItem("theme", choice);
      } catch {
        // Keep the preference in memory when browser storage is unavailable.
      }
    }
    const timeout = window.setTimeout(() => {
      root.classList.remove("theme-transition");
    }, 500);

    return () => window.clearTimeout(timeout);
  }, [theme, choice]);

  const value = useMemo(() => ({ theme, setTheme }), [theme]);

  return (
    <ThemeContext.Provider value={value}>
      <div data-theme={theme} className="min-h-screen">
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
