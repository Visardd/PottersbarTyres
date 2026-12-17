import React, { useCallback, useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "pb-theme";
const THEME_COLORS = { dark: "#05060a", light: "#f5f6f8" };

const readTheme = () =>
  document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";

/** Current theme plus a toggle. The choice is remembered on this device. */
export const useTheme = () => {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme]);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {
      // private browsing etc. - theme just won't be remembered
    }
  }, [theme]);

  const toggle = useCallback(() => {
    const root = document.documentElement;
    root.classList.add("theme-switching");
    setTheme((t) => (t === "dark" ? "light" : "dark"));
    window.setTimeout(() => root.classList.remove("theme-switching"), 500);
  }, []);

  return [theme, toggle];
};

/** Sun / moon button that switches between dark and light mode. */
const ThemeToggle = ({ theme, onToggle, className = "" }) => {
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className={`relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-white/15 bg-white/5 text-white backdrop-blur transition hover:border-accent hover:text-accent ${className}`}
    >
      <Sun
        size={18}
        className={`absolute transition-all duration-500 ${isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}`}
      />
      <Moon
        size={18}
        className={`absolute transition-all duration-500 ${isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}`}
      />
    </button>
  );
};

export default ThemeToggle;
