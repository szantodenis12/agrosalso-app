import dynamic from 'next/dynamic';
import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/components/home/HeroSection';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { LameZapada } from '@/components/home/LameZapada';
const AboutSection = dynamic(() => import('@/components/home/AboutSection').then((m) => m.AboutSection));
const TestimonialsSection = dynamic(() => import('@/components/home/TestimonialsSection').then((m) => m.TestimonialsSection));
const IntrebariFrecvente = dynamic(() => import('@/components/home/IntrebariFrecvente').then((m) => m.IntrebariFrecvente));
const ContactSection = dynamic(() => import('@/components/home/ContactSection').then((m) => m.ContactSection));
import { Footer } from '@/components/layout/Footer';
import { TBIInstallmentsBanner } from '@/components/common/TBIInstallmentsBanner';
import OrganizationJsonLd from '@/components/seo/OrganizationJsonLd';
import FaqJsonLd from '@/components/seo/FaqJsonLd';
import { getFeaturedProducts } from '@/lib/seo/product-data';

// Pagina e ISR: produsele din Firestore se reîmprospătează pe server cel mult la 5 minute.
export const revalidate = 300;

export default async function Home() {
  const featuredProducts = await getFeaturedProducts();
  return (
    <>
      <OrganizationJsonLd />
      <FaqJsonLd />
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedProducts initialProducts={featuredProducts} />
        {/* Lame de zăpadă (ticket #38). */}
        <LameZapada />
        <AboutSection />
        <TestimonialsSection />
        <IntrebariFrecvente />
        <ContactSection />
        <TBIInstallmentsBanner />
      </main>
      <Footer />
    </>
  );
}
