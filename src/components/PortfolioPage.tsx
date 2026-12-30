import { AwardsSection } from "@/components/AwardsSection";
import { DirectionSection } from "@/components/DirectionSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { NavBar } from "@/components/NavBar";
import { ProductSection } from "@/components/ProductSection";
import type { PortfolioVersion } from "@/types";

export function PortfolioPage({ version }: { version?: PortfolioVersion }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <NavBar />
      <main>
        <Hero content={version?.hero} />
        <DirectionSection intro={version?.directionIntro} directions={version?.directions} />
        <ProductSection products={version?.products} />
        <AwardsSection />
        <ExperienceSection experience={version?.experience} />
      </main>
      <Footer />
    </div>
  );
}
