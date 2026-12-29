import type { ReactNode } from 'react';
import { Breadcrumb, breadcrumbSchema } from './Breadcrumb';
import { Seo } from './Seo';
import { PendingNote } from './PendingNote';

interface Props {
  title: string;
  path: string;
  description: string;
  updated: string;
  children: ReactNode;
}

export function LegalLayout({ title, path, description, updated, children }: Props) {
  const crumbs = [
    { label: 'Home', to: '/' },
    { label: title, to: path },
  ];
  return (
    <>
      <Seo title={`${title} | Royal Empire Bouncer`} description={description} path={path} jsonLd={[breadcrumbSchema(crumbs)]} />
      <section className="border-b border-line bg-charcoal pb-16 pt-40 md:pb-20 md:pt-48">
        <div className="container-x max-w-4xl">
          <Breadcrumb items={crumbs} />
          <h1 className="t-section mt-8 uppercase text-ivory">{title}</h1>
          <p className="mt-5 text-[13px] uppercase tracking-[0.18em] text-muted">Last updated: {updated}</p>
        </div>
      </section>
      <section className="section !pt-14">
        <div className="container-x max-w-4xl">
          <PendingNote className="mb-12">
            <strong className="font-semibold text-ivory">Draft for business review.</strong> This content is a template and must be
            reviewed, edited and approved by Royal Empire Bouncer (and ideally a qualified legal advisor) before publication. Text in
            [square brackets] needs to be completed.
          </PendingNote>
          <article className="prose-legal">{children}</article>
        </div>
      </section>
    </>
  );
}
