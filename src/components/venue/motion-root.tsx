"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Desliga as animações de entrada para quem pediu menos movimento no sistema. */
export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
