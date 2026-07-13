/**
 * Shared flag that signals a programmatic navbar navigation is in progress.
 *
 * When the navbar teleports the scroll position past the Doors section,
 * framer-motion fires intermediate `scrollYProgress` change events, which
 * would normally trigger the Doors snap — pushing the user back into the
 * section. This flag lets the snap handler bail out during nav jumps.
 */
let _active = false;
let _timer: ReturnType<typeof setTimeout> | null = null;

/**
 * Call this just before issuing a programmatic scroll from the navbar.
 *
 * @param durationMs  How long to hold the flag active.
 *   - 400 ms (default) covers in-page smooth-scroll settling.
 *   - Use 1800 ms for cross-page navigations (blog → /#faq etc.)
 *     because Next.js client-side route transitions + hash scroll
 *     can take longer to settle.
 */
export function beginNavScroll(durationMs = 400) {
  _active = true;
  if (_timer) clearTimeout(_timer);
  _timer = setTimeout(() => {
    _active = false;
  }, durationMs);
}

/** Returns true while a navbar-initiated scroll is in flight. */
export function isNavScrollActive(): boolean {
  return _active;
}
