/** Fire-and-forget visual effects, drawn by the single <FxCanvas /> mounted in the layout. */

export type BurstOptions = {
  count?: number;
  spread?: number;
  colors?: string[];
};

type FxRenderer = {
  ripple: (x: number, y: number, strength?: number) => void;
  burst: (x: number, y: number, opts?: BurstOptions) => void;
  confetti: (count?: number) => void;
  rainbow: (ms: number) => void;
};

let renderer: FxRenderer | null = null;

export function registerFx(r: FxRenderer | null): void {
  renderer = r;
}

export const fx: FxRenderer = {
  ripple: (x, y, strength) => renderer?.ripple(x, y, strength),
  burst: (x, y, opts) => renderer?.burst(x, y, opts),
  confetti: (count) => renderer?.confetti(count),
  rainbow: (ms) => renderer?.rainbow(ms),
};

/** Where a click's effects start: the pointer, or the element's centre for keyboard clicks (which report 0,0). */
export function clickPoint(e: React.MouseEvent): { x: number; y: number } {
  if (e.detail > 0) return { x: e.clientX, y: e.clientY };
  const rect = e.currentTarget.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
