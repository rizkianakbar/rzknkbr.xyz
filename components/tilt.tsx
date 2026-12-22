'use client';

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { type ReactNode, useRef } from 'react';

type TiltProps = {
  children: ReactNode;
  className?: string;
  max?: number;
  glow?: string;
};

/**
 * The outer element never moves: it receives the pointer and is what we measure. Measuring the
 * tilted element instead would feed its own rotation back into the next frame and make it jitter.
 */
export function Tilt(props: TiltProps) {
  const { children, className, max = 10, glow = 'rgb(255 255 255 / 0.6)' } = props;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 220, damping: 22 });
  const sy = useSpring(py, { stiffness: 220, damping: 22 });
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const lightX = useTransform(px, [0, 1], ['0%', '100%']);
  const lightY = useTransform(py, [0, 1], ['0%', '100%']);
  const light = useSpring(0, { stiffness: 260, damping: 30 });
  const spot = useMotionTemplate`radial-gradient(260px circle at ${lightX} ${lightY}, ${glow}, transparent 70%)`;
  const wash = useMotionTemplate`radial-gradient(420px circle at ${lightX} ${lightY}, color-mix(in oklab, ${glow} 12%, transparent), transparent 70%)`;

  // Reduced motion switches off the reaction, not the markup, which must match what the server rendered.
  const reacts = (e: React.PointerEvent) => e.pointerType === 'mouse' && !reduce;

  return (
    <div
      ref={ref}
      className={className}
      onPointerEnter={(e) => reacts(e) && light.set(1)}
      onPointerMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!reacts(e) || !rect) return;
        px.set((e.clientX - rect.left) / rect.width);
        py.set((e.clientY - rect.top) / rect.height);
      }}
      onPointerLeave={() => {
        px.set(0.5);
        py.set(0.5);
        light.set(0);
      }}>
      <motion.div
        className="relative h-full rounded-[inherit] transform-3d"
        style={{ rotateX, rotateY, transformPerspective: 900 }}>
        {children}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
          style={{ background: wash, opacity: light }}
        />
        <motion.div
          aria-hidden
          className="spotlight-ring pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
          style={{ background: spot, opacity: light }}
        />
      </motion.div>
    </div>
  );
}
