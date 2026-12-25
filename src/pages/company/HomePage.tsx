import Hero from '../../components/Hero';
import Benefits from '../../components/Benefits';
import HasilKarya from '../../components/HasilKarya';
import Portfolio from '../../components/Portfolio';
import Milestones from '../../components/Milestones';
import Pricing from '../../components/Pricing';
// import FAQ from '../../components/FAQ';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Benefits />
      <HasilKarya />
      <Portfolio />
      <Milestones />
      <Pricing />
      {/* <FAQ /> */}
    </>
  );
}