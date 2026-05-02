import Hero from '../components/Hero';
import Discover from '../components/Discover';
import OurBuilds from '../components/OurBuilds';
import NewsCarousel from '../components/NewsCarousel';
import Merchandise from '../components/Merchandise';

export default function HomePage() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      <Hero />
      <Discover />
      <OurBuilds />
      <NewsCarousel />
      <Merchandise />
    </div>
  );
}
