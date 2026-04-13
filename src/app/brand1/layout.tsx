import { BrandSidebar } from "@/components/brand/BrandSidebar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Brand Guide A — pikipixi",
  description: "옵션 A: 연구자의 서재 (Scholar\u2019s Atelier). 정제된 과학과 지적 따스함을 오팔레선트 프로스트로.",
};

export default function BrandLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="pt-16" style={{ backgroundColor: "#F5F0E8" }}>
      {/* Subtle top border — Deep Iris academic accent */}
      <div className="h-[3px]" style={{ backgroundColor: "#5B4A8A" }} />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex gap-8">
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="sticky top-24 py-8">
              <BrandSidebar
                basePath="/brand1"
                label="A: Scholar's Atelier"
                accentColor="#5B4A8A"
                activeBg="rgba(91,74,138,0.08)"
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
