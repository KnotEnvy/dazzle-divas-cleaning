import { useSyncExternalStore } from 'react';

const query = '(prefers-reduced-motion: reduce)';

function subscribe(onChange) {
  const media = window.matchMedia(query);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

function getSnapshot() {
  return document.documentElement.dataset.motion === 'off' || window.matchMedia(query).matches;
}

// Keep decorative elements out of both server HTML and the first hydration
// render. Mount them only after the browser confirms motion is welcome.
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, () => true);
}
