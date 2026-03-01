import { getDictionary } from '@/lib/i18n';
import Hero from '@/components/sections/Hero';
import SocialProof from '@/components/sections/SocialProof';
import FeatureGrid from '@/components/sections/FeatureGrid';
import HowItWorks from '@/components/sections/HowItWorks';
import TemplatesShowcase from '@/components/sections/TemplatesShowcase';
import FlipCards from '@/components/sections/FlipCards';
import AboutSection from '@/components/sections/AboutSection';
import Testimonials from '@/components/sections/Testimonials';
import PricingPreview from '@/components/sections/PricingPreview';
import BlogSection from '@/components/sections/BlogSection';
import FAQ from '@/components/sections/FAQ';
import ContactSection from '@/components/sections/ContactSection';
import FinalCTA from '@/components/sections/FinalCTA';

export default async function HomePage({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return (
    <>
      <Hero locale={locale} dict={dict} />
      <SocialProof dict={dict} />
      <FeatureGrid locale={locale} dict={dict} />
      <HowItWorks locale={locale} dict={dict} />
      <TemplatesShowcase locale={locale} dict={dict} />
      <FlipCards locale={locale} dict={dict} />
      <AboutSection locale={locale} dict={dict} />
      <Testimonials dict={dict} />
      <PricingPreview locale={locale} dict={dict} />
      <BlogSection locale={locale} dict={dict} />
      <FAQ locale={locale} dict={dict} />
      <ContactSection locale={locale} dict={dict} />
      <FinalCTA locale={locale} dict={dict} />
    </>
  );
}
