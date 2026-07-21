import {setRequestLocale} from 'next-intl/server';
import {Header} from '@/components/sections/header';
import {HeroSection} from '@/components/sections/hero';
import {SocialProofSection} from '@/components/sections/social-proof';
import {FeaturesSection} from '@/components/sections/features';
import {HowItWorksSection} from '@/components/sections/how-it-works';
import {PricingSection} from '@/components/sections/pricing';
import {FAQSection} from '@/components/sections/faq';
import {CTASection} from '@/components/sections/cta';
import {Footer} from '@/components/sections/footer';

export default async function HomePage({
  params,
}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  setRequestLocale(locale);

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <SocialProofSection />
        <FeaturesSection />
        <HowItWorksSection />
        <PricingSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
