import { onCleanup } from 'solid-js';

/**
 * Shrink `el` with CSS zoom so it fits below its top edge in the viewport,
 * never growing past 1. The layout stays the desktop one at every size.
 */
export const fitZoom = (el: HTMLElement) => {
  const fit = () => {
    // Measure at zoom 1 so the result doesn't depend on the current zoom.
    // Dividing a zoomed rect by the zoom feeds back into the next pass, and
    // browsers (iOS Safari especially) disagree on zoomed sizes, so the
    // observer below would keep flipping between two values.
    el.style.zoom = '1';
    const rect = el.getBoundingClientRect();
    const margin = rect.top + window.scrollY;
    const root = document.documentElement;
    const next = Math.min(
      1,
      root.clientWidth / rect.width,
      (root.clientHeight - 2 * margin) / rect.height,
    );
    el.style.zoom = String(Math.floor(next * 100) / 100);
  };

  // Content size changes too, e.g. collapsing a row or loading a sample.
  const observer = new ResizeObserver(fit);
  observer.observe(el);
  window.addEventListener('resize', fit);
  onCleanup(() => {
    observer.disconnect();
    window.removeEventListener('resize', fit);
  });
};
