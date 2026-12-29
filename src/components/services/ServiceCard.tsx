import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Service } from '../../data/services';
import { ResponsiveImage, StockTag } from '../common/ResponsiveImage';

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const { icon: Icon } = service;
  return (
    <Link
      to={`/services/${service.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-[10px] border border-line bg-graphite transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-[0_30px_60px_-30px_rgba(201,164,76,0.35)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <ResponsiveImage
          image={service.image}
          sizes="(min-width:1280px) 25vw, (min-width:768px) 50vw, 100vw"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/10 to-transparent" />
        {service.image.source === 'stock' && <StockTag />}
        <span className="absolute left-5 top-5 font-display text-lg text-ivory/70">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="relative flex flex-1 flex-col px-6 pb-7">
        <span className="-mt-7 mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-line bg-ink text-gold transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
          <Icon size={22} strokeWidth={1.4} aria-hidden="true" />
        </span>
        <h3 className="t-card text-ivory transition-colors group-hover:text-champagne">{service.title}</h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{service.summary}</p>
        <span className="link-arrow mt-6">
          Explore Service <ArrowRight size={14} aria-hidden="true" />
        </span>
      </div>
      <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-700 group-hover:scale-x-100" aria-hidden="true" />
    </Link>
  );
}
