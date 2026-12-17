import { useCallback, useEffect, useState } from "react";

const getInitialTheme = () =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";

export default function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f7f7fb" : "#0e0e13");
  }, [theme]);

  // Follow the system theme until the visitor picks one explicitly.
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = (e) => {
      if (!localStorage.getItem("theme")) setTheme(e.matches ? "light" : "dark");
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable: theme still changes for this visit */
    }
    setTheme(next);
  }, [theme]);

  return { theme, toggleTheme };
}
