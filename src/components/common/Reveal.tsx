import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { fadeUp, stagger, viewport } from '../../utils/motion';

type Tag = 'div' | 'section' | 'ul' | 'ol' | 'li' | 'article' | 'header';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: Tag;
}

/** Fades & lifts its content into view once, when it enters the viewport. */
export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={{ hidden: fadeUp.hidden, show: { ...(fadeUp.show as object), transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay } } }}
    >
      {children}
    </M>
  );
}

/** Parent that staggers <StaggerItem> children as they enter the viewport. */
export function Stagger({ children, className, as = 'div', gap = 0.09 }: RevealProps & { gap?: number }) {
  const M = motion[as];
  return (
    <M className={className} initial="hidden" whileInView="show" viewport={viewport} variants={stagger(gap)}>
      {children}
    </M>
  );
}

export function StaggerItem({ children, className, as = 'div' }: RevealProps) {
  const M = motion[as];
  return (
    <M className={className} variants={fadeUp}>
      {children}
    </M>
  );
}
