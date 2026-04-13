import { BrandSidebar } from "@/components/brand/BrandSidebar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Brand Guide C — pikipixi",
  description: "옵션 C: 소프트 매터 연금술 (Soft Matter Alchemy). 이리데선트 다크 럭셔리, 분광학적 우아함.",
};

export default function BrandLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="pt-16">
      {/* Thin gold top border — luxury accent */}
      <div className="h-[3px] bg-gradient-to-r from-[#1B2838] via-[#D4A843] to-[#1B2838]" />
      <div className="flex">
        {/* Dark luxury sidebar */}
        <aside className="hidden lg:block w-60 shrink-0" style={{ backgroundColor: "#1B2838" }}>
          <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto py-8 px-4">
            {/* Gold decorative line */}
            <div className="h-px bg-gradient-to-r from-transparent via-[#D4A843]/40 to-transparent mb-6" />
            <BrandSidebar
              basePath="/brand3"
              label="C: Soft Matter Alchemy"
              accentColor="#D4A843"
              activeBg="rgba(212, 168, 67, 0.12)"
              activeText="#FFFFFF"
              inactiveText="rgba(255, 255, 255, 0.4)"
              sublabelColor="rgba(255, 255, 255, 0.2)"
            />
            {/* Bottom alchemical mark */}
            <div className="mt-8 pt-6 border-t border-white/5">
              <p className="text-[9px] tracking-[0.25em] uppercase text-[#D4A843]/30 text-center font-[family-name:var(--font-cormorant)]">
                Soft Matter Alchemy
              </p>
              <p className="text-[8px] text-white/10 text-center mt-1">
                Science 40 : Sensory 60
              </p>
            </div>
          </div>
        </aside>
        {/* Main content — Ivory Cream background */}
        <main className="flex-1 min-w-0">
          <div className="max-w-5xl mx-auto px-6 md:px-10 py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
