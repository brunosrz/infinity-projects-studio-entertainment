import {
  LazyMotion,
  domAnimation,
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { useState } from 'react';
import type { PointerEvent, ReactNode } from 'react';

const maximumTilt = 6;

export function PointerTilt({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [tiltActive, setTiltActive] = useState(false);
  const targetRotateX = useMotionValue(0);
  const targetRotateY = useMotionValue(0);
  const rotateX = useSpring(targetRotateX, {
    stiffness: 140,
    damping: 24,
    mass: 0.55,
  });
  const rotateY = useSpring(targetRotateY, {
    stiffness: 140,
    damping: 24,
    mass: 0.55,
  });

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion !== false || event.pointerType === 'touch') return;

    const bounds = event.currentTarget.getBoundingClientRect();
    if (bounds.width === 0 || bounds.height === 0) return;

    const pointerX = (event.clientX - bounds.left) / bounds.width;
    const pointerY = (event.clientY - bounds.top) / bounds.height;

    targetRotateX.set((0.5 - pointerY) * maximumTilt * 2);
    targetRotateY.set((pointerX - 0.5) * maximumTilt * 2);
    setTiltActive(true);
  }

  function resetTilt() {
    targetRotateX.set(0);
    targetRotateY.set(0);
    setTiltActive(false);
  }

  return (
    <LazyMotion features={domAnimation}>
      <m.div
        className={className}
        style={{
          rotateX,
          rotateY,
          transformPerspective: 1200,
          transformStyle: 'preserve-3d',
          backfaceVisibility: 'hidden',
        }}
        data-tilt-active={tiltActive}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}
