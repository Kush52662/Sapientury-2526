import Navigation from '@/components/shared/Navigation';
import Footer from '@/components/shared/Footer';
import HeroSection from '@/components/home/HeroSection';
import BackedBySection from '@/components/home/BackedBySection';
import SocialProofSection from '@/components/home/SocialProofSection';
import EcosystemSection from '@/components/home/EcosystemSection';
import FinalCTA from '@/components/home/FinalCTA';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <BackedBySection />
      <SocialProofSection />
      <EcosystemSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}
