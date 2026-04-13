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
      <div className="h-[2px] bg-gradient-to-r from-transparent via-[#D4A843] to-transparent" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex gap-8">
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="sticky top-24 py-8">
              <BrandSidebar
                basePath="/brand3"
                label="C: Soft Matter Alchemy"
                accentColor="#D4A843"
                activeBg="#FAF5EF"
              />
            </div>
          </aside>
          <main className="flex-1 min-w-0 py-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
