"use client";

import Link from "next/link";
import { SectionReveal } from "@/components/SectionReveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

const stats = [
  { value: "p<0.0001", label: "모발 표면 거칠기 감소", source: "Kang et al. 2025" },
  { value: "64%", label: "단백질 유실 감소", source: "Bui et al. 2025" },
  { value: "200nm", label: "Keratin Plussome 입자 크기", source: "Bui et al. 2025" },
];

export function ScienceTeaser() {
  return (
    <section className="py-24 md:py-32 bg-charcoal text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: SEM image */}
          <SectionReveal className="lg:col-span-5">
            <ImagePlaceholder
              alt="SEM 주사전자현미경 이미지: 손상 모발(좌) vs Corelink-S 처리 후(우), 3000배 확대"
              prompt="Split comparison scanning electron microscope (SEM) micrograph of hair fiber surface at 3000x magnification, left side showing damaged hair with lifted cuticles and rough surface texture, right side showing smooth restored cuticle surface after Corelink-S treatment, scientific imaging style, scale bar visible, grayscale electron microscopy"
              aspect="square"
              bgColor="linear-gradient(135deg, #1B2838, #374151)"
            />
          </SectionReveal>

          {/* Right: Stats + copy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <SectionReveal>
              <p className="text-xs tracking-[0.3em] uppercase text-teal mb-6">
                Paper-Validated Science
              </p>
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight leading-tight mb-4">
                현미경이 본 차이,
                <br />
                손끝이 느끼는 변화
              </h2>
              <p className="text-base text-white/60 leading-relaxed mb-10 max-w-lg">
                &ldquo;본드 리페어&rdquo;라고 다 같은 게 아닙니다.
                pikipixi는 논문을 붙입니다.
                피어 리뷰 통과한 국제 학술지 논문 2편.
              </p>
            </SectionReveal>

            {/* Stats grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
              {stats.map((stat, i) => (
                <SectionReveal key={stat.label} delay={i * 0.1}>
                  <div className="border-t border-white/10 pt-4">
                    <p className="text-2xl md:text-3xl font-bold text-teal tracking-tight mb-1">
                      {stat.value}
                    </p>
                    <p className="text-sm text-white/70 mb-1">{stat.label}</p>
                    <p className="text-xs text-white/30 font-[family-name:var(--font-cormorant)] italic">
                      {stat.source}
                    </p>
                  </div>
                </SectionReveal>
              ))}
            </div>

            <SectionReveal delay={0.3}>
              <Link
                href="/science"
                className="inline-flex items-center gap-2 text-sm text-teal hover:text-teal-light transition-colors"
              >
                과학 더 보기 →
              </Link>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
