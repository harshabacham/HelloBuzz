import { AppAccessSection } from '../components/AppAccessSection';
import { HeroSection } from '../components/HeroSection';
import { VibeTribeShowcase } from '../components/VibeTribeShowcase';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <VibeTribeShowcase />
      <AppAccessSection />
    </>
  );
}
