"use client";

/**
 * Ninja theme toggle — a miniature Japanese scene inside a pill switch.
 *
 * Light mode: warm dawn sky, red sun disc, pagoda silhouette, and a white
 * ninja resting on the left. Dark mode: indigo night sky, pale moon and
 * stars, torii gate, and the ninja — now in black — flipped across to the
 * right. Toggling throws a small cherry-blossom petal burst.
 *
 * Timing matches the sunflower toggle it replaces: a slow-starting roll
 * (~0.45s to halfway, ~0.95s to settle; sunflower spring omega=5.6, zeta=0.84 with
 * stiffness ramping over 0.3s) and a ~0.95s daylight crossfade.
 *
 * A real switch underneath: keyboard operable, labelled for screen readers,
 * and still (no slide, no petals) under prefers-reduced-motion.
 */

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface NinjaToggleProps {
  /** Whether dark mode is active. */
  checked: boolean;
  onChange: (dark: boolean) => void;
  label: string;
  className?: string;
}

/** Deterministic petal burst: [x, y, rotation, delay] per petal. */
const PETALS: ReadonlyArray<readonly [number, number, number, number]> = [
  [-34, -20, -70, 0],
  [-22, -30, -35, 0.066],
  [-6, -34, 10, 0.132],
  [12, -32, 45, 0.044],
  [28, -24, 80, 0.11],
  [36, -8, 120, 0.176],
  [-38, -4, -110, 0.154],
  [20, 16, 160, 0.198],
  [-18, 18, -150, 0.22],
];

function NinjaFace({ dark }: { dark: boolean }) {
  const hood = dark ? "#1f2937" : "#f8fafc";
  const hoodStroke = dark ? "#374151" : "#d6d3d1";
  return (
    <svg
      viewBox="0 0 26 26"
      className="h-full w-full overflow-visible"
      aria-hidden="true"
      focusable="false"
    >
      {/* Headband tails, trailing behind the direction of travel */}
      <g
        className="transition-transform duration-[950ms]"
        style={{
          transform: dark ? "scaleX(-1)" : "scaleX(1)",
          transformOrigin: "13px 9px",
        }}
      >
        <path
          d="M6 8.5 C2.5 7.5 0.5 9 -1.5 11.5 C1 11.8 3.5 11.4 6 10.6 Z"
          fill="#b91c1c"
        />
        <path
          d="M6.2 10.8 C3.2 10.8 1.2 12.4 -0.4 15 C2.2 14.6 4.4 13.6 6.4 12.4 Z"
          fill="#dc2626"
        />
      </g>
      {/* Hood */}
      <path
        d="M4.2 21.5 C2.6 9.5 7.4 3.2 13 3.2 C18.6 3.2 23.4 9.5 21.8 21.5 L17.6 23.4 H8.4 Z"
        fill={hood}
        stroke={hoodStroke}
        strokeWidth="0.8"
        className="transition-colors duration-[950ms]"
      />
      {/* Face band */}
      <rect x="7" y="11.2" width="12" height="5.6" rx="2.8" fill="#f2c9a4" />
      {/* Eyes */}
      <circle cx="10.4" cy="14" r="1.05" fill="#1c1917" />
      <circle cx="15.6" cy="14" r="1.05" fill="#1c1917" />
      {/* Headband */}
      <rect x="4.9" y="7.4" width="16.2" height="3.6" rx="1.8" fill="#dc2626" />
      <circle cx="6.4" cy="9.2" r="1.5" fill="#991b1b" />
    </svg>
  );
}

function Scene({ dark }: { dark: boolean }) {
  return (
    <svg
      viewBox="0 0 72 34"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="ninja-sky-light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde8d7" />
          <stop offset="100%" stopColor="#fff7ed" />
        </linearGradient>
        <linearGradient id="ninja-sky-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e2a4a" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* Sky crossfade */}
      <rect width="72" height="34" fill="url(#ninja-sky-light)" />
      <rect
        width="72"
        height="34"
        fill="url(#ninja-sky-dark)"
        className={cn(
          "transition-opacity duration-[950ms]",
          dark ? "opacity-100" : "opacity-0"
        )}
      />

      {/* Stars */}
      <g
        fill="#fde68a"
        className={cn(
          "transition-opacity duration-[1200ms]",
          dark ? "opacity-90" : "opacity-0"
        )}
      >
        <circle cx="30" cy="6" r="0.8" />
        <circle cx="40" cy="10" r="0.6" />
        <circle cx="24" cy="13" r="0.6" />
        <circle cx="62" cy="7" r="0.7" />
        <circle cx="48" cy="4.5" r="0.55" />
      </g>

      {/* Red sun (light) sinking away */}
      <circle
        cx="55"
        cy="11"
        r="6"
        fill="#dc2626"
        className="transition-all duration-[950ms]"
        style={{
          opacity: dark ? 0 : 0.92,
          transform: dark ? "translateY(9px)" : "translateY(0)",
        }}
      />
      {/* Pale moon (dark) rising in */}
      <g
        className="transition-all duration-[950ms]"
        style={{
          opacity: dark ? 1 : 0,
          transform: dark ? "translateY(0)" : "translateY(9px)",
        }}
      >
        <circle cx="28" cy="9.5" r="5" fill="#fef3c7" />
        <circle cx="30.6" cy="7.8" r="4.2" fill="#1b2947" />
      </g>

      {/* Torii gate, revealed on the left in dark mode */}
      <g fill={dark ? "#7f1d1d" : "#b45309"} className="transition-colors duration-[950ms]">
        <rect x="6" y="13" width="16" height="2.2" rx="1" />
        <rect x="8" y="17.4" width="12" height="1.6" />
        <rect x="9.4" y="15" width="2" height="13" />
        <rect x="16.6" y="15" width="2" height="13" />
      </g>

      {/* Pagoda silhouette, revealed on the right in light mode */}
      <g fill={dark ? "#111827" : "#44403c"} className="transition-colors duration-[950ms]">
        <path d="M46 15 L55 10.5 L64 15 L61.5 15.8 H48.5 Z" />
        <rect x="51.5" y="15.8" width="7" height="3.4" />
        <path d="M47.5 21.4 L55 17.6 L62.5 21.4 L60.4 22.1 H49.6 Z" />
        <rect x="52" y="22.1" width="6" height="5.9" />
        <rect x="54.6" y="7.6" width="0.8" height="3.2" />
      </g>

      {/* Ground hill */}
      <path
        d="M0 34 L0 29.5 C14 26.5 26 28.6 38 29.4 C50 30.2 62 28.8 72 30 L72 34 Z"
        fill={dark ? "#0b1120" : "#a8a29e"}
        className="transition-colors duration-[950ms]"
      />

      {/* Cherry-blossom branch, top-right */}
      <path
        d="M72 1.5 C66 2.6 61.5 4.6 58.5 8"
        fill="none"
        stroke={dark ? "#292524" : "#57534e"}
        strokeWidth="1.4"
        strokeLinecap="round"
        className="transition-colors duration-[950ms]"
      />
      <g fill="#f472b6">
        <circle cx="69" cy="2.8" r="2" />
        <circle cx="64.5" cy="4.2" r="1.7" />
        <circle cx="60.5" cy="6.6" r="1.4" />
        <circle cx="66.8" cy="6.4" r="1.2" opacity="0.85" />
      </g>
    </svg>
  );
}

export function NinjaToggle({ checked, onChange, label, className }: NinjaToggleProps) {
  const reduceMotion = useReducedMotion();
  const [burst, setBurst] = React.useState(0);
  const burstTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(
    () => () => {
      if (burstTimer.current) clearTimeout(burstTimer.current);
    },
    []
  );

  const handleClick = () => {
    if (!reduceMotion) {
      setBurst((b) => b + 1);
      if (burstTimer.current) clearTimeout(burstTimer.current);
      burstTimer.current = setTimeout(() => setBurst(0), 1500);
    }
    onChange(!checked);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={handleClick}
      className={cn(
        "relative h-10 w-[76px] shrink-0 cursor-pointer rounded-full",
        className
      )}
    >
      {/* Track: the scene */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-[2px] top-1/2 block h-[34px] -translate-y-1/2 overflow-hidden rounded-full border shadow-inner transition-colors duration-[950ms]",
          checked ? "border-slate-700" : "border-orange-200"
        )}
      >
        <Scene dark={checked} />
      </span>

      {/* Cherry-blossom petal burst */}
      {burst > 0 &&
        PETALS.map(([x, y, rotate, delay], i) => (
          <motion.span
            key={`${burst}-${i}`}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 block h-[9px] w-[7px] rounded-[80%_0_80%_0] border border-pink-400/50 bg-pink-300"
            initial={{ x: -3.5, y: -4.5, opacity: 1, rotate: 0, scale: 0.6 }}
            animate={{ x: x - 3.5, y: y - 4.5, opacity: 0, rotate, scale: 1 }}
            transition={{ duration: 1.15, delay, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}

      {/* Ninja thumb */}
      <motion.span
        aria-hidden="true"
        className={cn(
          "absolute left-[5px] top-1/2 z-20 block h-[26px] w-[26px] rounded-full p-[1px] shadow-md ring-1 transition-colors duration-[950ms]",
          checked
            ? "bg-slate-900 ring-slate-600"
            : "bg-white ring-stone-300"
        )}
        initial={false}
        animate={{
          x: checked ? 40 : 0,
          y: "-50%",
          rotate: reduceMotion ? 0 : checked ? 360 : 0,
        }}
        whileTap={reduceMotion ? undefined : { scale: 0.92 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { type: "spring", stiffness: 16, damping: 6.4, mass: 0.9 }
        }
      >
        <NinjaFace dark={checked} />
      </motion.span>
    </button>
  );
}
