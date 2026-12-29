import { useParams } from 'react-router-dom';
import { Seo } from '../components/common/Seo';
import { breadcrumbSchema } from '../components/common/Breadcrumb';
import { ServiceDetailLayout } from '../components/services/ServiceDetailLayout';
import { getService } from '../data/services';
import { serviceFaqs } from '../data/faqs';
import { serviceSchema, faqSchema } from '../utils/seo';
import NotFound from './NotFound';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <NotFound />;

  const path = `/services/${service.slug}`;
  const crumbs = [
    { label: 'Home', to: '/' },
    { label: 'Services', to: '/services' },
    { label: service.title, to: path },
  ];

  return (
    <>
      <Seo
        title={service.seo.title}
        description={service.seo.description}
        path={path}
        image={service.heroImage.src}
        jsonLd={[breadcrumbSchema(crumbs), serviceSchema(service.title, service.seo.description, path), faqSchema(serviceFaqs[service.slug])]}
      />
      <ServiceDetailLayout key={service.slug} service={service} crumbs={crumbs} />
    </>
  );
}
