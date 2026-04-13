import { SectionReveal } from "@/components/SectionReveal";
import { SpectraMap } from "@/components/SpectraMap";
import Link from "next/link";
import { brandGuideSections } from "@/lib/constants";

export default function BrandGuidePage() {
  return (
    <>
      {/* Hero */}
      <SectionReveal>
        <div className="mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-teal mb-4">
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
            <SpectraMap width={300} height={30} color="#3B9C94" />
          </div>
        </div>
      </SectionReveal>

      {/* Brand DNA */}
      <SectionReveal delay={0.05}>
        <div className="bg-charcoal rounded-3xl p-8 md:p-10 text-white mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-teal mb-3">
                Brand DNA
              </p>
              <h2 className="text-2xl font-bold tracking-tight mb-3">
                집요한 검증, 마법 같은 경험
              </h2>
              <p className="text-sm text-white/50 font-[family-name:var(--font-cormorant)] italic mb-4">
                Obsessively Picky, Delightfully Pixie
              </p>
              <p className="text-sm text-white/70 leading-relaxed">
                <strong className="text-coral">Picky</strong> — 99개를 탈락시키고 1개를 선택하는 집요한 과학적 검증.{" "}
                <strong className="text-teal">Pixie</strong> — 검증된 결과가 만들어내는 마법 같은 일상의 변화.
              </p>
            </div>
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-coral mb-3">
                One Word
              </p>
              <h2 className="text-5xl font-bold tracking-tight mb-3 font-[family-name:var(--font-outfit)]">
                Bridge
              </h2>
              <p className="text-sm text-white/70 leading-relaxed">
                과학과 감성, 연구실과 일상, 정량적 결과와 감성적 선호를 잇는 다리.
                "Bridge"는 슬로건이 아니라 브랜드의 모든 의사결정을 관통하는 상위 프레임.
              </p>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Origin */}
      <SectionReveal delay={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-morning rounded-2xl p-6">
            <p className="text-xs tracking-[0.3em] uppercase text-coral-dark mb-2">
              Origin
            </p>
            <p className="text-sm font-semibold text-charcoal mb-2">PiQuant</p>
            <p className="text-xs text-slate leading-relaxed">
              분광학(Spectroscopy) 기술 기업에서 태어난 헤어케어 브랜드.
              분광 센서 기술로 제형을 분석하고 최적화하는 접근.
            </p>
          </div>
          <div className="bg-teal/5 rounded-2xl p-6">
            <p className="text-xs tracking-[0.3em] uppercase text-teal mb-2">
              Positioning
            </p>
            <p className="text-sm font-semibold text-charcoal mb-2">Science + Magic = Smart Luxury</p>
            <p className="text-xs text-slate leading-relaxed">
              과학 60 : 감성 40. 분광학에서 출발한 한국의 소프트 매터 사이언스 헤어케어.
              이 포지션을 시각적으로 체현하는 브랜드는 글로벌에 전무.
            </p>
          </div>
          <div className="bg-iris/5 rounded-2xl p-6">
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
          <p className="text-xs tracking-[0.3em] uppercase text-teal mb-4">
            Expression Direction
          </p>
          <h2 className="text-xl font-bold text-charcoal mb-2">
            옵션 B: 빛나는 연구실 (Luminous Lab)
          </h2>
          <p className="text-sm text-slate mb-6">
            과학과 감성의 교차점을 빛과 투명함으로 표현한다. Nothing의 투명 케이싱 철학.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              "맑은 투명함",
              "빛의 과학",
              "따뜻한 정직",
              "센서리 클린",
              "상전이 그라디언트",
              "이리데선트 악센트",
              "코랄과 틸의 Bridge",
              "인사이드-아웃",
            ].map((keyword) => (
              <div
                key={keyword}
                className="bg-gray-50 rounded-xl px-4 py-3 text-center"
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
                href={`/brand2${item.path}`}
                className="group bg-white border border-gray-200 rounded-2xl p-5 hover:border-teal/30 hover:bg-teal/[0.02] transition-all"
              >
                <p className="text-sm font-semibold text-charcoal group-hover:text-teal transition-colors mb-1">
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
        <div className="mt-12 bg-gray-50 rounded-2xl p-6">
          <p className="text-xs tracking-[0.3em] uppercase text-slate mb-4">
            Design References
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { name: "Nothing", desc: "투명 케이싱" },
              { name: "Dyson", desc: "엔지니어링 미학" },
              { name: "Oura Ring", desc: "센서→뷰티" },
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
