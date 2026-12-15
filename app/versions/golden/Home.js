import Layout from '../../components/Layout';
import FAQ from '../../components/FAQ';
import HomeHeader from '../../components/home/HomeHeader';
import GallerySection from '../../components/home/GallerySection';
import MobileActions from '../../components/home/MobileActions';
import Hero from './Hero';
import Proof from './Proof';
import Services from './Services';
import FilmBand from './FilmBand';
import Benefits from './Benefits';
import Reviews from './Reviews';
import Coast from './Coast';
import Contact from './Contact';

// Golden Hour: the calm, editorial version. See docs/motion.md.
export default function Home({ lastYear }) {
  return (
    <Layout>
      <div data-home-display="">
        <HomeHeader />
        <Hero />
        <Proof />
        <Services lastYear={lastYear} />
        <FilmBand />
        <GallerySection />
        <Benefits lastYear={lastYear} />
        <Reviews />
        <Coast />
        <FAQ />
        <Contact />
        <MobileActions />
      </div>
    </Layout>
  );
}
