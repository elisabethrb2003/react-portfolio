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
