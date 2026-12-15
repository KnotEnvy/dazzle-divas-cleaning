import Layout from '../../components/Layout';
import FAQ from '../../components/FAQ';
import HomeHeader from '../../components/home/HomeHeader';
import GallerySection from '../../components/home/GallerySection';
import MobileActions from '../../components/home/MobileActions';
import Hud from './Hud';
import Dawn from './Dawn';
import Checkout from './Checkout';
import Crew from './Crew';
import Bed from './Bed';
import Parade from './Parade';
import Tunnel from './Tunnel';
import Flock from './Flock';
import Rooms from './Rooms';
import Benefits from './Benefits';
import Voices from './Voices';
import Coast from './Coast';
import Dusk from './Dusk';

// Full Flight: the scroll film. Each chapter wraps itself in an element with
// data-chapter="Name" and data-clock="11:00 AM", which the Hud reads.
export default function Home({ lastYear }) {
  return (
    <Layout>
      <div data-home-display="">
        <HomeHeader />
        <Hud />
        <Dawn />
        <Checkout />
        <Crew />
        <Bed />
        <Parade />
        <Tunnel />
        <GallerySection />
        <Flock />
        <Rooms lastYear={lastYear} />
        <Benefits lastYear={lastYear} />
        <Voices />
        <Coast />
        <FAQ />
        <Dusk />
        {/* From md up the Hud carries the quote link instead. */}
        <div className="md:hidden"><MobileActions /></div>
      </div>
    </Layout>
  );
}
