import React from "react";

const ThemeContext = React.createContext(null);

const dark = {
  mode: "dark",
  bg: "#0b0b0b",
  card: "rgba(255,255,255,0.035)",
  border: "rgba(255,255,255,0.12)",
  text: "#ffffff",
  sub: "#9aa",
  primary: "#0891b2",
  primaryText: "#001018",
  surface: "#141414",
};

const light = {
  mode: "light",
  bg: "#f6f7fb",
  card: "#ffffff",
  border: "#e6e8ef",
  text: "#0f172a",
  sub: "#475569",
  primary: "#0891b2",
  primaryText: "#ffffff",
  surface: "#f1f5f9",
};

export function ThemeProvider({ children }) {
  const [mode, setMode] = React.useState("dark");

  const theme = React.useMemo(() => (mode === "dark" ? dark : light), [mode]);

  const api = React.useMemo(
    () => ({
      theme,
      mode,
      setMode,
      toggle: () => setMode((m) => (m === "dark" ? "light" : "dark")),
    }),
    [theme, mode]
  );

  return <ThemeContext.Provider value={api}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = React.useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme debe usarse dentro de ThemeProvider");
  return ctx;
}
