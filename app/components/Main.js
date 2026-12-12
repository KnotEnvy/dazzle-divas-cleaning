import DisplayType from './home/DisplayType';
import Layout from './Layout';
import FAQ from './FAQ';
import HomeHeader from './home/HomeHeader';
import HeroSection from './home/HeroSection';
import ProofSection from './home/ProofSection';
import ServicesSection from './home/ServicesSection';
import GallerySection from './home/GallerySection';
import BenefitsSection from './home/BenefitsSection';
import TestimonialsSection from './home/TestimonialsSection';
import AreasSection from './home/AreasSection';
import ContactSection from './home/ContactSection';
import MobileActions from './home/MobileActions';

export default function Main({ lastYear }) {
  return (
    <Layout>
      <DisplayType />
      <HomeHeader />
      <HeroSection />
      <ProofSection />
      <ServicesSection lastYear={lastYear} />
      <GallerySection />
      <BenefitsSection lastYear={lastYear} />
      <TestimonialsSection />
      <AreasSection />
      <FAQ />
      <ContactSection />
      <MobileActions />
    </Layout>
  );
}
