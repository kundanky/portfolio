/**
 * Switch the site theme instantly.
 *
 * Page surfaces carry `transition-colors` for hover/scroll states, and
 * next-themes is configured with `disableTransitionOnChange={false}`, so a
 * plain theme flip crossfades the whole page. Adding `.theme-instant` to
 * <html> suppresses transitions everywhere except inside the ninja toggle
 * (see globals.css), so the page snaps to the new theme while the toggle's
 * own slow scene animation keeps playing.
 */
export function switchThemeInstantly(apply: () => void) {
  const root = document.documentElement;
  root.classList.add("theme-instant");
  apply();
  // Keep the guard on until next-themes has flipped the class and the new
  // colors have painted, then restore normal transitions.
  window.setTimeout(() => {
    root.classList.remove("theme-instant");
  }, 80);
}
