import { addTicker, wakeEngine } from '../../components/motion/engine';

/**
 * Lets layers follow the mouse a little, each by its own data-depth (px at the
 * screen edge). Mouse only: touch screens and reduced motion never call this.
 * Returns a cleanup function.
 */
export function pointerDrift(root) {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {};
  const layers = [...root.querySelectorAll('[data-depth]')].map((el) => [el, Number(el.dataset.depth)]);
  const target = { x: 0, y: 0 };
  const now = { x: 0, y: 0 };

  const move = (event) => {
    target.x = (event.clientX / window.innerWidth) * 2 - 1;
    target.y = (event.clientY / window.innerHeight) * 2 - 1;
    wakeEngine();
  };
  root.addEventListener('pointermove', move, { passive: true });

  const stop = addTicker((dt) => {
    const dx = target.x - now.x;
    const dy = target.y - now.y;
    if (Math.abs(dx) + Math.abs(dy) < 0.002) return false;
    const k = 1 - Math.exp(-dt * 4);
    now.x += dx * k;
    now.y += dy * k;
    for (const [el, depth] of layers) {
      el.style.transform = `translate3d(${(-now.x * depth).toFixed(1)}px, ${(-now.y * depth * 0.6).toFixed(1)}px, 0)`;
    }
    return true;
  });

  return () => {
    stop();
    root.removeEventListener('pointermove', move);
  };
}

/** Beats these butterflies' wings while the page moves and lets them settle after. */
export function flapWhileMoving(butterflies) {
  let timer = 0;
  const set = (state) => butterflies.forEach((el) => { el.dataset.state = state; });
  return () => {
    if (!timer) set('fly');
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      timer = 0;
      set('rest');
    }, 900);
  };
}
