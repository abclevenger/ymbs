import { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light" | "system";

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
};

type ThemeProviderState = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

const initialState: ThemeProviderState = {
  theme: "light",
  setTheme: () => null,
};

const ThemeProviderContext = createContext<ThemeProviderState>(initialState);

/**
 * Resolve a stored preference to a concrete theme.
 *
 * The public site is light-first: the marketing pages are built on the cream /
 * white / navy palette, and several sections hard-code light surfaces. When the
 * provider followed `prefers-color-scheme`, a visitor whose operating system was
 * in dark mode got the whole site inverted — cream sections turned near-black
 * and headings that resolve against `--brand-navy` went dark-on-dark.
 *
 * So "system" (and any unrecognised or missing value) resolves to light. Only an
 * explicit stored choice of "dark" is honoured.
 */
const resolveTheme = (stored: string | null, fallback: Theme): Theme => {
  if (stored === "dark" || stored === "light") return stored;
  return fallback === "dark" ? "dark" : "light";
};

export function ThemeProvider({
  children,
  defaultTheme = "light",
  storageKey = "vite-ui-theme",
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() =>
    resolveTheme(localStorage.getItem(storageKey), defaultTheme),
  );

  useEffect(() => {
    const root = window.document.documentElement;

    root.classList.remove("light", "dark");
    root.classList.add(theme === "dark" ? "dark" : "light");
  }, [theme]);

  const value = {
    theme,
    setTheme: (theme: Theme) => {
      localStorage.setItem(storageKey, theme);
      setTheme(theme);
    },
  };

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);

  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider");

  return context;
};
