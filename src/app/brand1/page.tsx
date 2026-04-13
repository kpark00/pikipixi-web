import { SectionReveal } from "@/components/SectionReveal";
import { SpectraMap } from "@/components/SpectraMap";
import Link from "next/link";
import { brandGuideSections } from "@/lib/constants";

export default function BrandGuideAPage() {
  return (
    <>
      {/* Hero */}
      <SectionReveal>
        <div className="mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-iris mb-4">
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
            <SpectraMap width={300} height={30} color="#5B4A8A" />
          </div>
        </div>
      </SectionReveal>

      {/* Brand DNA */}
      <SectionReveal delay={0.05}>
        <div className="bg-charcoal rounded-3xl p-8 md:p-10 text-white mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-iris mb-3" style={{ color: "#C5A55A" }}>
                Brand DNA
              </p>
              <h2 className="text-2xl font-bold tracking-tight mb-3">
                집요한 검증, 마법 같은 경험
              </h2>
              <p className="text-sm text-white/50 font-[family-name:var(--font-cormorant)] italic mb-4">
                Obsessively Picky, Delightfully Pixie
              </p>
              <p className="text-sm text-white/70 leading-relaxed">
                <strong style={{ color: "#C5A55A" }}>Picky</strong> — 99개를 탈락시키고 1개를 선택하는 집요한 과학적 검증.{" "}
                <strong className="text-iris" style={{ color: "#8B7AB8" }}>Pixie</strong> — 검증된 결과가 만들어내는 마법 같은 일상의 변화.
              </p>
            </div>
            <div>
              <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#C5A55A" }}>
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
          <div className="rounded-2xl p-6" style={{ backgroundColor: "#F5F0E8" }}>
            <p className="text-xs tracking-[0.3em] uppercase mb-2" style={{ color: "#C5A55A" }}>
              Origin
            </p>
            <p className="text-sm font-semibold text-charcoal mb-2">PiQuant</p>
            <p className="text-xs text-slate leading-relaxed">
              분광학(Spectroscopy) 기술 기업에서 태어난 헤어케어 브랜드.
              분광 센서 기술로 제형을 분석하고 최적화하는 접근.
            </p>
          </div>
          <div className="bg-iris/5 rounded-2xl p-6">
            <p className="text-xs tracking-[0.3em] uppercase text-iris mb-2">
              Positioning
            </p>
            <p className="text-sm font-semibold text-charcoal mb-2">Science + Magic = Smart Luxury</p>
            <p className="text-xs text-slate leading-relaxed">
              과학 70 : 감성 30. 분광학에서 출발한 한국의 소프트 매터 사이언스 헤어케어.
              정제된 과학이 곧 럭셔리가 되는 포지셔닝.
            </p>
          </div>
          <div className="rounded-2xl p-6" style={{ backgroundColor: "#E8EDF5" }}>
            <p className="text-xs tracking-[0.3em] uppercase text-iris mb-2">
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
          <p className="text-xs tracking-[0.3em] uppercase text-iris mb-4">
            Expression Direction
          </p>
          <h2 className="text-xl font-bold text-charcoal mb-2">
            옵션 A: 연구자의 서재 (Scholar{"\u2019"}s Atelier)
          </h2>
          <p className="text-sm text-slate mb-6">
            정제된 과학과 지적 따스함을 오팔레선트 프로스트로 표현한다. Dyson의 엔지니어링 미학 + Linear의 절제된 팔레트.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              "정제된 과학",
              "지적 따스함",
              "오팔레선트 프로스트",
              "조용한 자신감",
              "프로스트 글라스",
              "번니시드 골드",
              "아이리스와 리넨의 Bridge",
              "학술적 우아함",
            ].map((keyword) => (
              <div
                key={keyword}
                className="rounded-xl px-4 py-3 text-center"
                style={{ backgroundColor: "#F5F0E8" }}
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
                href={`/brand1${item.path}`}
                className="group bg-white border border-gray-200 rounded-2xl p-5 hover:border-iris/30 hover:bg-iris/[0.02] transition-all"
              >
                <p className="text-sm font-semibold text-charcoal group-hover:text-iris transition-colors mb-1">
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
        <div className="mt-12 rounded-2xl p-6" style={{ backgroundColor: "#F5F0E8" }}>
          <p className="text-xs tracking-[0.3em] uppercase text-slate mb-4">
            Design References
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { name: "Dyson", desc: "엔지니어링 미학" },
              { name: "Linear", desc: "절제된 팔레트" },
              { name: "Oura Ring", desc: "센서\u2192뷰티" },
              { name: "Pentagram Gush", desc: "제너레이티브 VI" },
            ].map((ref) => (
              <div key={ref.name}>
                <p className="text-sm font-medium text-charcoal">{ref.name}</p>
                <p className="text-xs text-slate">{ref.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
