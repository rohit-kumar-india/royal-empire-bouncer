import { Seo } from '../components/common/Seo';
import { HeroSection } from '../components/home/HeroSection';
import { ServiceMarquee } from '../components/home/ServiceMarquee';
import { AboutPreview } from '../components/home/AboutPreview';
import { ServicesSection } from '../components/home/ServicesSection';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { SecurityOccasions } from '../components/home/SecurityOccasions';
import { OurApproach } from '../components/home/OurApproach';
import { GalleryPreview } from '../components/home/GalleryPreview';
import { CTASection } from '../components/common/CTASection';
import { localBusinessSchema } from '../utils/seo';

export default function Home() {
  return (
    <>
      <Seo
        title="Royal Empire Bouncer Patna | Best Bouncer in Patna | Patna Bouncer | Professional Security Services"
        description="Royal Empire Bouncer offers male & female bouncers, VIP personal security, celebrity bodyguards, wedding and corporate event security in Patna, Bihar. Request a quote."
        path="/"
        jsonLd={[localBusinessSchema()]}
      />
      <HeroSection />
      <ServiceMarquee />
      <AboutPreview />
      <ServicesSection />
      <WhyChooseUs />
      <SecurityOccasions />
      <OurApproach />
      <GalleryPreview />
      <CTASection />
    </>
  );
}
