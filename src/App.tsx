import { AppAccessSection } from './components/AppAccessSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { MemberSpotlights } from './components/MemberSpotlights';
import { Navbar } from './components/Navbar';
import { SafetyAndAccountSection } from './components/SafetyAndAccountSection';
import { StoriesSection } from './components/StoriesSection';
import { VibeTribeShowcase } from './components/VibeTribeShowcase';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111110]">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <StoriesSection />
        <VibeTribeShowcase />
        <MemberSpotlights />
        <HowItWorksSection />
        <SafetyAndAccountSection />
        <AppAccessSection />
      </main>

      <Footer />
    </div>
  );
}
