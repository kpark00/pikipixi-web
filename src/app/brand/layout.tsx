import { BrandSidebar } from "@/components/brand/BrandSidebar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Brand Guide — pikipixi",
  description: "pikipixi 브랜드 디자인 가이드. 컬러 시스템, 타이포그래피, 로고, 비주얼 언어, 패키징, 보이스 & 톤.",
};

export default function BrandLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="pt-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex gap-8">
          {/* Sidebar — sticky, hidden on mobile */}
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="sticky top-24 py-8">
              <BrandSidebar />
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0 py-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
