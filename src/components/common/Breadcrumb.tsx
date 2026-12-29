import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { absoluteUrl } from '../../config/site';

export interface Crumb {
  label: string;
  to: string;
}

export function breadcrumbSchema(items: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: absoluteUrl(c.to),
    })),
  };
}

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={c.to} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-champagne">{c.label}</span>
              ) : (
                <>
                  <Link to={c.to} className="transition-colors hover:text-ivory">{c.label}</Link>
                  <ChevronRight size={12} strokeWidth={1.5} aria-hidden="true" className="text-gold/60" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
