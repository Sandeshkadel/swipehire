import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Appearance, Platform, useColorScheme } from "react-native";

const THEME_KEY = "swipehire:theme";

interface ThemeValue {
  scheme: "light" | "dark";
  toggle: () => void;
  set: (mode: "light" | "dark") => void;
}

const ThemeContext = createContext<ThemeValue | null>(null);

function apply(mode: "light" | "dark") {
  if (Platform.OS === "web" && typeof document !== "undefined") {
    document.documentElement.style.colorScheme = mode;
    document.body.style.background = mode === "dark" ? "#101014" : "#fafafa";
  } else {
    Appearance.setColorScheme(mode);
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme();
  const [override, setOverride] = useState<"light" | "dark" | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(THEME_KEY);
        if (raw === "light" || raw === "dark") setOverride(raw);
      } finally {
        setReady(true);
      }
    })();
  }, []);

  const scheme: "light" | "dark" = override ?? (system === "dark" ? "dark" : "light");

  useEffect(() => {
    if (!ready) return;
    apply(scheme);
  }, [scheme, ready]);

  const set = useCallback((mode: "light" | "dark") => {
    setOverride(mode);
    AsyncStorage.setItem(THEME_KEY, mode).catch(() => {});
  }, []);

  const toggle = useCallback(() => {
    setOverride((prev) => {
      const mode = (prev ?? system ?? "light") === "light" ? "dark" : "light";
      AsyncStorage.setItem(THEME_KEY, mode).catch(() => {});
      return mode;
    });
  }, [system]);

  const value = useMemo(() => ({ scheme, toggle, set }), [scheme, toggle, set]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
