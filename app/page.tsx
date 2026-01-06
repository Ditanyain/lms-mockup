import { HeroSection } from "./_components/hero-section";
import { FeaturesSection } from "./_components/features-section";
import { CurriculumList } from "./_components/curriculum-list";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <CurriculumList />
    </div>
  );
}
