import type { SiteImage } from '../../data/images';

interface Props {
  image: SiteImage;
  className?: string;
  sizes?: string;
  priority?: boolean;
  grade?: 'none' | 'soft' | 'deep';
  /** Show an "Illustrative image" tag on stock photography */
  showStockTag?: boolean;
  alt?: string;
}

export function ResponsiveImage({ image, className = '', sizes = '100vw', priority = false, grade = 'soft', showStockTag = false, alt }: Props) {
  const gradeClass = grade === 'soft' ? 'grade' : grade === 'deep' ? 'grade-deep' : '';
  return (
    <>
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={alt ?? image.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        style={{ objectPosition: image.focus }}
        className={`${gradeClass} ${className}`}
      />
      {showStockTag && image.source === 'stock' && <StockTag />}
    </>
  );
}

export function StockTag({ className = 'absolute right-3 top-3' }: { className?: string }) {
  return (
    <span className={`${className} z-10 rounded-sm border border-white/15 bg-black/60 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory/80 backdrop-blur-sm`}>
      Illustrative image
    </span>
  );
}
