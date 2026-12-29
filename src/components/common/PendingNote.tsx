import { Info } from 'lucide-react';
import type { ReactNode } from 'react';

/** Visible marker for content that requires business verification before publishing. */
export function PendingNote({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-start gap-3 rounded-md border border-gold/30 bg-gold/[0.06] px-4 py-3 text-[13px] leading-relaxed text-champagne/90 ${className}`}>
      <Info size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
