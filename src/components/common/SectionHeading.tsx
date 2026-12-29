import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface Props {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
  as?: 'h1' | 'h2';
}

export function SectionHeading({ eyebrow, title, description, align = 'left', className = '', as: H = 'h2' }: Props) {
  const center = align === 'center';
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && <p className={`eyebrow mb-5 ${center ? 'eyebrow--plain' : ''}`}>{eyebrow}</p>}
      <H className="t-section text-ivory">{title}</H>
      {description && <p className={`lead mt-6 ${center ? 'mx-auto' : ''} max-w-2xl`}>{description}</p>}
    </Reveal>
  );
}
