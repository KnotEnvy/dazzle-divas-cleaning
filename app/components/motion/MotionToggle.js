'use client';

import { useSyncExternalStore } from 'react';

const KEY = 'dazzle-motion';
const subscribe = () => () => {};
const isOff = () => document.documentElement.dataset.motion === 'off';

/** Lets anyone switch the site's motion off, whatever their OS setting says. */
export default function MotionToggle({ className = '' }) {
  const off = useSyncExternalStore(subscribe, isOff, () => false);
  const toggle = () => {
    try {
      if (off) localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, 'off');
    } catch {
      document.documentElement.dataset.motion = off ? '' : 'off';
      return;
    }
    // Scenes choose their layout once, at mount. The browser restores scroll.
    window.location.reload();
  };
  return (
    <button type="button" onClick={toggle} aria-pressed={off} className={className}>
      {off ? 'Turn motion on' : 'Turn motion off'}
    </button>
  );
}
