import { SectionReveal } from "@/components/SectionReveal";
import { SpectraMap } from "@/components/SpectraMap";
import Link from "next/link";
import { brandGuideSections } from "@/lib/constants";

export default function BrandGuideCPage() {
  return (
    <>
      {/* Hero */}
      <SectionReveal>
        <div className="mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-[#D4A843] mb-4">
            pikipixi Brand Guide
          </p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight text-charcoal mb-4">
            브랜드 디자인 가이드
          </h1>
          <p className="text-lg text-slate leading-relaxed max-w-2xl">
            pikipixi의 시각적 정체성을 정의하는 모든 규칙.
            디자인 스튜디오 없이도 일관된 브랜드를 만들 수 있도록.
          </p>
          <div className="opacity-20 mt-6">
            <SpectraMap width={300} height={30} color="#D4A843" />
          </div>
        </div>
      </SectionReveal>

      {/* Brand DNA */}
      <SectionReveal delay={0.05}>
        <div className="rounded-3xl p-8 md:p-10 text-white mb-12" style={{ backgroundColor: "#1B2838" }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-[#D4A843] mb-3">
                Brand DNA
              </p>
              <h2 className="text-2xl font-bold tracking-tight mb-3">
                집요한 검증, 마법 같은 경험
              </h2>
              <p className="text-sm text-white/50 font-[family-name:var(--font-cormorant)] italic mb-4">
                Obsessively Picky, Delightfully Pixie
              </p>
              <p className="text-sm text-white/70 leading-relaxed">
                <strong className="text-[#D4A843]">Picky</strong> — 99개를 탈락시키고 1개를 선택하는 집요한 과학적 검증.{" "}
                <strong className="text-[#E8C07A]">Pixie</strong> — 검증된 결과가 만들어내는 마법 같은 일상의 변화.
              </p>
            </div>
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-[#D4A843] mb-3">
                One Word
              </p>
              <h2 className="text-5xl font-bold tracking-tight mb-3 font-[family-name:var(--font-outfit)]">
                Bridge
              </h2>
              <p className="text-sm text-white/70 leading-relaxed">
                과학과 감성, 연구실과 일상, 정량적 결과와 감성적 선호를 잇는 다리.
                {"\u201C"}Bridge{"\u201D"}는 슬로건이 아니라 브랜드의 모든 의사결정을 관통하는 상위 프레임.
              </p>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Origin */}
      <SectionReveal delay={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-[#FAF5EF] rounded-2xl p-6">
            <p className="text-xs tracking-[0.3em] uppercase text-[#D4A843] mb-2">
              Origin
            </p>
            <p className="text-sm font-semibold text-charcoal mb-2">PiQuant</p>
            <p className="text-xs text-slate leading-relaxed">
              분광학(Spectroscopy) 기술 기업에서 태어난 헤어케어 브랜드.
              분광 센서 기술로 제형을 분석하고 최적화하는 접근.
            </p>
          </div>
          <div className="rounded-2xl p-6" style={{ backgroundColor: "rgba(27, 40, 56, 0.05)" }}>
            <p className="text-xs tracking-[0.3em] uppercase text-[#1B2838] mb-2">
              Positioning
            </p>
            <p className="text-sm font-semibold text-charcoal mb-2">Science + Magic = Smart Luxury</p>
            <p className="text-xs text-slate leading-relaxed">
              과학 40 : 감성 60. 분광학에서 출발한 한국의 소프트 매터 사이언스 헤어케어.
              가장 대담하고 글로벌 지향적인 옵션.
            </p>
          </div>
          <div className="bg-[#FAF5EF] rounded-2xl p-6">
            <p className="text-xs tracking-[0.3em] uppercase text-[#D4A843] mb-2">
              Soft Matter
            </p>
            <p className="text-sm font-semibold text-charcoal mb-2">물리학적 기반</p>
            <p className="text-xs text-slate leading-relaxed">
              반응적, 자기 조직화, 사이에 존재하는 물질.
              리포좀, 에멀전, 콜로이드 — 제품의 물리적 기반이 브랜드 퍼스낼리티가 된다.
            </p>
          </div>
        </div>
      </SectionReveal>

      {/* Expression Direction */}
      <SectionReveal delay={0.15}>
        <div className="mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-[#D4A843] mb-4">
            Expression Direction
          </p>
          <h2 className="text-xl font-bold text-charcoal mb-2">
            옵션 C: 소프트 매터 연금술 (Soft Matter Alchemy)
          </h2>
          <p className="text-sm text-slate mb-6">
            이리데선스와 프리즘을 리드로, 다크 무디 럭셔리와 골드 악센트로 변환의 마법을 시각화한다.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              "소프트 매터 럭셔리",
              "이리데선트 다크",
              "분광학적 우아함",
              "변환의 마법",
              "프리즘 스펙트럼",
              "골드 연금술",
              "촉각적 어둠",
              "앰버 글로우",
            ].map((keyword) => (
              <div
                key={keyword}
                className="rounded-xl px-4 py-3 text-center"
                style={{ backgroundColor: "rgba(27, 40, 56, 0.05)" }}
              >
                <span className="text-xs text-charcoal font-medium">{keyword}</span>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Guide Sections */}
      <SectionReveal delay={0.2}>
        <div className="border-t border-gray-200 pt-8">
          <p className="text-xs tracking-[0.3em] uppercase text-slate mb-6">
            Guide Sections
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {brandGuideSections.slice(1).map((item) => (
              <Link
                key={item.path}
                href={`/brand3${item.path}`}
                className="group bg-white border border-gray-200 rounded-2xl p-5 hover:border-[#D4A843]/30 hover:bg-[#FAF5EF]/50 transition-all"
              >
                <p className="text-sm font-semibold text-charcoal group-hover:text-[#D4A843] transition-colors mb-1">
                  {item.nameKo}
                </p>
                <p className="text-xs text-slate">{item.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Tech References */}
      <SectionReveal delay={0.25}>
        <div className="mt-12 rounded-2xl p-6" style={{ backgroundColor: "#FAF5EF" }}>
          <p className="text-xs tracking-[0.3em] uppercase text-slate mb-4">
            Design References
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { name: "Pentagram Gush", desc: "파티클 제너레이티브 VI" },
              { name: "Dyson", desc: "엔지니어링 → 욕망" },
              { name: "Oura Ring", desc: "센서 → 럭셔리" },
              { name: "Nothing", desc: "투명 케이싱 (반전)" },
            ].map((ref) => (
              <div key={ref.name}>
                <p className="text-sm font-medium text-charcoal">{ref.name}</p>
                <p className="text-xs text-slate">{ref.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#D4A843] font-[family-name:var(--font-cormorant)] italic mt-4">
            가장 대담하고 글로벌 지향적. 미드나잇 네이비(어둠) + 트랜스뮤트 골드(빛) = 연금술적 변환.
          </p>
        </div>
      </SectionReveal>
    </>
  );
}
