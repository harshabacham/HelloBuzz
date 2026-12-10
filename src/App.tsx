import { useState } from 'react';
import { AppAccessSection } from './components/AppAccessSection';
import { CommunityCount } from './components/CommunityCount';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { MemberSpotlights } from './components/MemberSpotlights';
import { Navbar } from './components/Navbar';
import { NeighborhoodExplorer } from './components/NeighborhoodExplorer';
import { SafetyAndAccountSection } from './components/SafetyAndAccountSection';
import { StoriesSection } from './components/StoriesSection';
import { VibeTribeShowcase } from './components/VibeTribeShowcase';
import { HappeningCategory, NEIGHBORHOODS } from './data/helloData';

export default function App() {
  const [activeNeighborhoodId, setActiveNeighborhoodId] = useState<string>(NEIGHBORHOODS[0].id);
  const [activeCategory, setActiveCategory] = useState<HappeningCategory>('All');

  const scrollToCircles = (category?: HappeningCategory) => {
    if (category) {
      setActiveCategory(category);
    }
    const target = document.getElementById('circles');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111110]">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <CommunityCount />
        <NeighborhoodExplorer
          activeNeighborhoodId={activeNeighborhoodId}
          activeCategory={activeCategory}
          onActiveSelectionChange={(neighborhoodId, category) => {
            setActiveNeighborhoodId(neighborhoodId);
            if (category) setActiveCategory(category);
          }}
        />
        <StoriesSection />
        <VibeTribeShowcase onJumpToCategory={(category) => scrollToCircles(category)} />
        <MemberSpotlights />
        <HowItWorksSection />
        <SafetyAndAccountSection />
        <AppAccessSection />
      </main>

      <Footer />
    </div>
  );
}
