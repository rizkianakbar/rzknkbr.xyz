import { describe, expect, it } from 'vitest';
import { clickPoint } from '@/features/fx/fx.lib';

describe('clickPoint', () => {
  const currentTarget = { getBoundingClientRect: () => ({ left: 100, top: 40, width: 60, height: 20 }) };
  const click = (detail: number, clientX: number, clientY: number) =>
    clickPoint({ detail, clientX, clientY, currentTarget } as unknown as React.MouseEvent);

  it('uses the pointer for real clicks and the element centre for keyboard ones', () => {
    expect(click(1, 110, 45)).toEqual({ x: 110, y: 45 });
    expect(click(0, 0, 0)).toEqual({ x: 130, y: 50 });
  });
});
