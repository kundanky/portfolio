"use client";

/**
 * Toaster — Sonner (https://github.com/emilkowalski/sonner, MIT), themed
 * to the portfolio's monochrome tokens and following the site theme.
 */
import { useTheme } from "next-themes";
import { Toaster as SonnerToaster } from "sonner";

export function Toaster() {
  const { resolvedTheme } = useTheme();
  return (
    <SonnerToaster
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      position="bottom-center"
      duration={2200}
      toastOptions={{
        style: {
          background: "var(--background)",
          color: "var(--foreground)",
          border: "1px solid var(--border)",
          borderRadius: "10px",
          fontSize: "13px",
          boxShadow: "0 8px 24px rgb(0 0 0 / 0.12)",
        },
      }}
    />
  );
}
