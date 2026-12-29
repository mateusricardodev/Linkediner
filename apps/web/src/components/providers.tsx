'use client';

import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

/** "user": segue o "reduzir movimento" do sistema; os deslocamentos somem e ficam só os fundidos. */
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
