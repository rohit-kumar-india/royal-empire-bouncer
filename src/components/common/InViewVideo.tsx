import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import type { SiteVideo } from '../../data/images';

interface Props {
  video: SiteVideo;
  className?: string;
  /** start immediately (above the fold) instead of waiting for intersection */
  eager?: boolean;
}

/** Muted, looping, decorative video that only plays while visible. Shows the poster for reduced-motion users. */
export function InViewVideo({ video, className = '', eager = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => undefined);
        else el.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <video
      ref={ref}
      className={className}
      poster={video.poster}
      muted
      loop
      playsInline
      preload={eager ? 'auto' : 'none'}
      autoPlay={eager && !reduce}
      aria-label={video.label}
      disablePictureInPicture
    >
      <source src={video.src} type="video/mp4" />
    </video>
  );
}
