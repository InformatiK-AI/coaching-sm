'use client';

import { MotionConfig } from 'framer-motion';

interface MotionWrapperProps {
  children: React.ReactNode;
}

/**
 * Wraps the app with MotionConfig so Framer Motion respects
 * the user's prefers-reduced-motion system preference globally.
 */
export function MotionWrapper({ children }: MotionWrapperProps) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
    </MotionConfig>
  );
}
