import { Stagger, StaggerItem } from '../common/Reveal';
import { ServiceCard } from './ServiceCard';
import type { Service } from '../../data/services';

export function ServiceGrid({ items }: { items: Service[] }) {
  return (
    <Stagger as="ul" className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4" gap={0.07}>
      {items.map((s, i) => (
        <StaggerItem as="li" key={s.slug}>
          <ServiceCard service={s} index={i} />
        </StaggerItem>
      ))}
    </Stagger>
  );
}
