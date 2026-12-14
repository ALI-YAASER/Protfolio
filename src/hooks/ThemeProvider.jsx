import { useCallback, useEffect, useRef, useState } from "react";
import { ThemeContext } from "./themeContext.js";

const STORAGE_KEY = "portfolio-theme";

/* The inline script in index.html applies the saved theme before paint, so the
   DOM class is the source of truth on first render (defaults to light). */
const getInitialTheme = () => {
    if (typeof window === "undefined") return "light";

    try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored === "dark" || stored === "light") return stored;
    } catch {
        /* localStorage unavailable */
    }

    return document.documentElement.classList.contains("dark") ? "dark" : "light";
};

export default function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(getInitialTheme);
    const transitionTimer = useRef(null);

    useEffect(() => {
        const root = document.documentElement;
        const isDark = theme === "dark";

        root.classList.toggle("dark", isDark);
        root.style.colorScheme = theme;

        const themeColor = document.querySelector('meta[name="theme-color"]');
        if (themeColor) {
            themeColor.setAttribute("content", isDark ? "#0d1526" : "#2563eb");
        }

        try {
            window.localStorage.setItem(STORAGE_KEY, theme);
        } catch {
            /* localStorage unavailable */
        }
    }, [theme]);

    useEffect(
        () => () => {
            if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
        },
        []
    );

    const toggleTheme = useCallback(() => {
        const root = document.documentElement;

        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            root.classList.add("theme-transition");
            if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
            transitionTimer.current = window.setTimeout(() => {
                root.classList.remove("theme-transition");
                transitionTimer.current = null;
            }, 320);
        }

        setTheme((current) => (current === "dark" ? "light" : "dark"));
    }, []);

    return (
        <ThemeContext.Provider value={{ theme, isDark: theme === "dark", toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}
