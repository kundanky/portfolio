"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { NinjaToggle } from "@/components/ninja-toggle";
import { switchThemeInstantly } from "@/lib/instant-theme";

const subscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="h-10 w-[76px] shrink-0 rounded-full"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <div id="theme-toggle" className="flex shrink-0 items-center">
      <NinjaToggle
        checked={isDark}
        onChange={(dark) =>
          switchThemeInstantly(() => setTheme(dark ? "dark" : "light"))
        }
        label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className="focus-ring"
      />
    </div>
  );
}
