import { useEffect, useState } from "react";

const STORAGE_KEY = "vl-theme";
const CHANGE_EVENT = "vl-theme-change";

export function getPreferredTheme() {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "dark" || stored === "light") {
    return stored;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function getCurrentTheme() {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function applyTheme(theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  window.localStorage.setItem(STORAGE_KEY, theme);
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: theme }));
}

export function initTheme() {
  applyTheme(getPreferredTheme());
}

export function useTheme() {
  const [theme, setThemeState] = useState(getCurrentTheme);

  useEffect(() => {
    const handler = (event) => setThemeState(event.detail);
    window.addEventListener(CHANGE_EVENT, handler);
    return () => window.removeEventListener(CHANGE_EVENT, handler);
  }, []);

  return [theme, applyTheme];
}
