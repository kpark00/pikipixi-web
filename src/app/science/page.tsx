import { SectionReveal } from "@/components/SectionReveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { TechBadge } from "@/components/TechBadge";
import { SpectraMap } from "@/components/SpectraMap";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Science — pikipixi",
  description: "Corelink-S x Keratin Plussome. 논문 검증된 듀얼 테크놀로지. SEM p<0.0001.",
};

export default function SciencePage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-charcoal text-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal>
            <p className="text-xs tracking-[0.3em] uppercase text-teal mb-6">
              Paper-Validated Science
            </p>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight mb-6 max-w-3xl">
              다른 브랜드가 &ldquo;본드 리페어&rdquo;를 말할 때,
              우리는 논문 번호를 말합니다
            </h1>
            <p className="text-lg text-white/60 leading-relaxed max-w-xl">
              Kang et al. 2025. Bui et al. 2025.
              피어 리뷰 통과한 국제 학술지 논문 2편.
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* Dual Technology */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal>
            <p className="text-xs tracking-[0.3em] uppercase text-teal mb-4">
              Dual Technology
            </p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight text-charcoal mb-4">
              바르는 것과 도달하는 것은 다릅니다
            </h2>
            <p className="text-base text-slate leading-relaxed mb-16 max-w-2xl">
              대부분의 에센스는 표면에 머뭅니다. pikipixi는 다른 질문을 던졌습니다:
              &ldquo;성분이 정말로 도달해야 할 곳에 도달하고 있는가?&rdquo;
            </p>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Corelink-S */}
            <SectionReveal>
              <div className="bg-gray-50 rounded-3xl p-8 h-full">
                <TechBadge name="Corelink-S" variant="teal" />
                <h3 className="text-xl font-bold text-charcoal mt-4 mb-2">
                  차지 컨버전 본딩
                </h3>
                <p className="text-xs text-iris font-[family-name:var(--font-cormorant)] italic mb-4">
                  Kang et al. 2025, Advanced Healthcare Materials
                </p>
                <div className="space-y-4 text-sm text-slate leading-relaxed">
                  <p>
                    음전하 상태로 모발 깊숙이 침투한 다음,
                    모발의 자연 pH 5.5에서 자동 활성화.
                    끊어진 이황결합(S-S bond)을 재건합니다.
                  </p>
                  <div className="bg-white rounded-xl p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-charcoal font-medium">표면 거칠기 감소</span>
                      <span className="text-teal font-bold">p&lt;0.0001</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-charcoal font-medium">인장강도 회복</span>
                      <span className="text-teal font-bold">p&lt;0.001</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-charcoal font-medium">활성 pH</span>
                      <span className="text-teal font-bold">5.5 (자연 pH)</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate/60">
                    Cosmax 독점 기술. 다른 브랜드에서 사용 불가.
                  </p>
                </div>
              </div>
            </SectionReveal>

            {/* Keratin Plussome */}
            <SectionReveal delay={0.1}>
              <div className="bg-gray-50 rounded-3xl p-8 h-full">
                <TechBadge name="K-Plussome" variant="teal" />
                <h3 className="text-xl font-bold text-charcoal mt-4 mb-2">
                  양이온 스마트 전달체
                </h3>
                <p className="text-xs text-iris font-[family-name:var(--font-cormorant)] italic mb-4">
                  Bui et al. 2025, International Journal of Cosmetic Science
                </p>
                <div className="space-y-4 text-sm text-slate leading-relaxed">
                  <p>
                    200nm 크기의 양이온 리포좀.
                    손상 모발(음전하)을 정전기적으로 찾아가 선택적 부착.
                    건강한 곳은 지나치고, 손상된 곳에만 멈춥니다.
                  </p>
                  <div className="bg-white rounded-xl p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-charcoal font-medium">단백질 유실 감소</span>
                      <span className="text-teal font-bold">64%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-charcoal font-medium">입자 크기</span>
                      <span className="text-teal font-bold">200-250nm</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-charcoal font-medium">침투 확인</span>
                      <span className="text-teal font-bold">수질층(medulla)</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate/60">
                    24시간 내 cortex 침투 확인 (FITC 형광).
                  </p>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* SEM Comparison */}
      <section className="py-24 md:py-32 bg-charcoal text-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal>
            <div className="max-w-2xl mb-12">
              <p className="text-xs tracking-[0.3em] uppercase text-teal mb-4">
                SEM Evidence
              </p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight mb-4">
                현미경이 본 차이
              </h2>
              <p className="text-base text-white/60 leading-relaxed">
                주사전자현미경(SEM)으로 3,000배 확대한 모발 표면.
                왼쪽은 끊어진 상태, 오른쪽은 다시 이어진 상태.
                이 사이를 잇는 것 — Corelink-S.
              </p>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: "Competitor A", result: "n.s.", desc: "통계적으로 유의미하지 않음" },
                { label: "Competitor B", result: "n.s.", desc: "통계적으로 유의미하지 않음" },
                { label: "Corelink-S", result: "p<0.0001", desc: "통계적으로 극히 유의미", highlight: true },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`rounded-2xl overflow-hidden ${item.highlight ? "ring-2 ring-teal" : ""}`}
                >
                  <ImagePlaceholder
                    alt={`SEM 이미지: ${item.label} 처리 후 모발 표면 3000배`}
                    prompt={`Scanning electron microscope SEM micrograph of hair fiber surface at 3000x magnification, ${item.highlight ? "smooth restored cuticle surface showing treatment efficacy" : "damaged rough cuticle with lifted scales"}, grayscale scientific imaging, scale bar 10um`}
                    aspect="square"
                    bgColor={item.highlight ? "#1B283890" : "#37415190"}
                  />
                  <div className="p-4 bg-white/5">
                    <p className="text-sm font-medium text-white">{item.label}</p>
                    <p className={`text-lg font-bold ${item.highlight ? "text-teal" : "text-white/40"}`}>
                      {item.result}
                    </p>
                    <p className="text-xs text-white/40">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionReveal>

          <SectionReveal delay={0.2}>
            <p className="text-center text-sm text-white/40 mt-10 font-[family-name:var(--font-cormorant)] italic">
              통계가 결론입니다. — Kang et al. 2025
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* Soft Matter Visualization */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal>
            <div className="max-w-2xl mx-auto text-center mb-16">
              <p className="text-xs tracking-[0.3em] uppercase text-teal mb-4">
                Soft Matter Science
              </p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight text-charcoal mb-4">
                건강한 곳은 지나치고,
                손상된 곳에만 멈춥니다
              </h2>
              <p className="text-base text-slate leading-relaxed">
                이것은 비유가 아닙니다.
                물리학에서는 &ldquo;자기 조직화&rdquo;라고 부릅니다.
              </p>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <div className="max-w-3xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { step: "1", title: "리포좀 분산", desc: "양이온 리포좀(200nm)이 제형 안에 균일하게 분산", color: "bg-morning" },
                  { step: "2", title: "손상 감지", desc: "손상 모발의 음전하를 정전기적으로 감지하며 접근", color: "bg-coral/5" },
                  { step: "3", title: "선택적 부착", desc: "건강한 모발은 지나치고 손상 부위에만 부착", color: "bg-teal/5" },
                  { step: "4", title: "수질층 전달", desc: "케라틴을 모발 가장 깊은 곳(medulla)까지 전달", color: "bg-iris/5" },
                ].map((item) => (
                  <div key={item.step} className={`${item.color} rounded-2xl p-6`}>
                    <span className="text-2xl font-bold text-charcoal/10 mb-2 block">
                      {item.step}
                    </span>
                    <p className="text-sm font-semibold text-charcoal mb-2">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-center text-xs text-iris font-[family-name:var(--font-cormorant)] italic mt-8">
                Bui et al. 2025 — 64% protein loss reduction, FITC cortex penetration confirmed
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Price Differentiation */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal>
            <div className="max-w-2xl mb-12">
              <p className="text-xs tracking-[0.3em] uppercase text-coral mb-4">
                Bond Repair Differentiation
              </p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight text-charcoal mb-4">
                본드 리페어라고 다 같은 건 아닙니다
              </h2>
              <p className="text-base text-slate leading-relaxed">
                가격이 5배인 데는 이유가 있습니다.
              </p>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm bg-white rounded-2xl overflow-hidden">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left p-4 text-xs tracking-widest uppercase text-charcoal/40 font-medium"></th>
                    <th className="text-left p-4 text-xs tracking-widest uppercase text-charcoal/40 font-medium">매스마켓 &ldquo;본드&rdquo;</th>
                    <th className="text-left p-4 text-xs tracking-widest uppercase text-teal font-medium">pikipixi Corelink-S</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: "가격", mass: "₩8,900", piki: "₩45,000" },
                    { label: "논문", mass: "없음", piki: "피어 리뷰 2편" },
                    { label: "SEM 비교", mass: "없음", piki: "p<0.0001" },
                    { label: "침투 깊이", mass: "표면 추정", piki: "수질층 확인 (FITC)" },
                    { label: "Cosmax 독점", mass: "X", piki: "O" },
                    { label: "성분 투명성", mass: "미공개", piki: "0.001%까지 공개" },
                  ].map((row) => (
                    <tr key={row.label} className="border-t border-gray-100">
                      <td className="p-4 font-medium text-charcoal">{row.label}</td>
                      <td className="p-4 text-slate">{row.mass}</td>
                      <td className="p-4 text-teal font-medium">{row.piki}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Papers CTA */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <SectionReveal>
            <div className="opacity-20 flex justify-center mb-8">
              <SpectraMap width={300} height={40} color="#5B4A8A" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight text-charcoal mb-4">
              구매 전에 논문부터 읽어보셔도 됩니다
            </h2>
            <p className="text-base text-slate leading-relaxed mb-8">
              진짜로. DOI 링크 걸어뒀습니다.
              읽고 나서 사면, 더 만족스러울 겁니다.
            </p>
            <div className="space-y-2 text-sm">
              <p className="font-[family-name:var(--font-cormorant)] italic text-iris">
                Kang et al. 2025 &mdash; DOI: 10.1002/adhm.202503538
              </p>
              <p className="font-[family-name:var(--font-cormorant)] italic text-iris">
                Bui et al. 2025 &mdash; International Journal of Cosmetic Science
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
