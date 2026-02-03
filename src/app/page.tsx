import { Navigation } from "@/components/shared/Navigation";
import { Hero } from "@/components/sections/Hero";
import { LogoCarousel } from "@/components/sections/LogoCarousel";
import { Services } from "@/components/sections/Services";
import { CampaignShowcase } from "@/components/sections/CampaignShowcase";
import { Credibility } from "@/components/sections/Credibility";
import { Process } from "@/components/sections/Process";
import { MetricsDashboard } from "@/components/sections/MetricsDashboard";
import { PlatformReach } from "@/components/sections/PlatformReach";
import { SocialProof } from "@/components/sections/SocialProof";
import { Fascinations } from "@/components/sections/Fascinations";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/shared/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <Hero />
      <LogoCarousel />
      <Services />
      <CampaignShowcase />
      <Credibility />
      <Process />
      <MetricsDashboard />
      <PlatformReach />
      <SocialProof />
      <Fascinations />
      <FinalCTA />
      <Footer />
    </main>
  );
}
