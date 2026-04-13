import { BrandSidebar } from "@/components/brand/BrandSidebar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Brand Guide B — pikipixi",
  description: "옵션 B: 빛나는 연구실 (Luminous Lab). 과학과 감성의 교차점을 빛과 투명함으로.",
};

export default function Brand2Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="pt-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex gap-8">
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="sticky top-24 py-8">
              <BrandSidebar
                basePath="/brand2"
                label="B: Luminous Lab"
                accentColor="#3B9C94"
                activeBg="#FEF3E2"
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
