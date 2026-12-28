"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { SunflowerToggle } from "@/components/sunflower-toggle/SunflowerToggle";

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
        className="h-[30px] w-[69px] shrink-0 rounded-full"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <div id="theme-toggle" className="flex shrink-0 items-center">
      <SunflowerToggle
        checked={isDark}
        onChange={(dark) => setTheme(dark ? "dark" : "light")}
        size={30}
        roam="page"
        label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className="focus-ring"
      />
    </div>
  );
}
