import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { SiteImage } from '../../data/images';
import { ResponsiveImage, StockTag } from './ResponsiveImage';
import { Breadcrumb, type Crumb } from './Breadcrumb';
import { EASE } from '../../utils/motion';

interface Props {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  image: SiteImage;
  crumbs: Crumb[];
  children?: ReactNode;
  size?: 'lg' | 'md';
}

/** Full-width cinematic hero used by every inner page. */
export function PageHero({ eyebrow, title, description, image, crumbs, children, size = 'md' }: Props) {
  const reduce = useReducedMotion();
  return (
    <section className={`grain relative isolate flex items-end overflow-hidden ${size === 'lg' ? 'min-h-[88svh]' : 'min-h-[72svh] md:min-h-[78svh]'}`}>
      <motion.div
        className="absolute inset-0 -z-10"
        initial={reduce ? false : { scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: EASE }}
      >
        <ResponsiveImage image={image} priority grade="deep" className="h-full w-full object-cover" />
      </motion.div>
      <div className="overlay-hero absolute inset-0 -z-10" />
      {image.source === 'stock' && <StockTag className="absolute right-4 top-28" />}

      <div className="container-x relative z-10 pb-16 pt-40 md:pb-24">
        <motion.div initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}>
          <motion.div variants={item}><Breadcrumb items={crumbs} /></motion.div>
          <motion.p variants={item} className="eyebrow mt-8">{eyebrow}</motion.p>
          <motion.h1 variants={item} className="t-hero mt-5 max-w-5xl uppercase text-ivory">{title}</motion.h1>
          {description && <motion.p variants={item} className="lead mt-7 max-w-2xl">{description}</motion.p>}
          {children && <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">{children}</motion.div>}
        </motion.div>
      </div>
    </section>
  );
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};
