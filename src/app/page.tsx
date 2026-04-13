import { HeroSection } from "@/components/home/HeroSection";
import { BridgeSection } from "@/components/home/BridgeSection";
import { ProductsPreview } from "@/components/home/ProductsPreview";
import { ScienceTeaser } from "@/components/home/ScienceTeaser";
import { TransparencyTeaser } from "@/components/home/TransparencyTeaser";
import { FragranceTeaser } from "@/components/home/FragranceTeaser";
import { CTASection } from "@/components/home/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <BridgeSection />
      <ProductsPreview />
      <ScienceTeaser />
      <TransparencyTeaser />
      <FragranceTeaser />
      <CTASection />
    </>
  );
}
