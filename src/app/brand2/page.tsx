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
          <p className="text-xs tracking-[0.3em] uppercase text-teal mb-4 font-[family-name:var(--font-outfit)]">
            pikipixi Brand Guide
          </p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight text-charcoal mb-4">
            빛나는 연구실의 디자인 가이드
          </h1>
          <p className="text-lg text-slate leading-relaxed max-w-2xl">
            아침 햇살이 투명한 유리를 관통하는 연구실.
            숨기지 않고 보여주는 과학, 따뜻한 빛이 감싸는 감성.
          </p>
          {/* Phase Transition Gradient Strip */}
          <div className="mt-8 h-2 rounded-full bg-gradient-to-r from-coral via-coral-light to-teal max-w-md" />
          <p className="text-[10px] text-slate/60 mt-2 font-[family-name:var(--font-cormorant)] italic">
            Phase Transition: Coral (sensory warmth) to Teal (scientific clarity)
          </p>
          <div className="opacity-15 mt-4">
            <SpectraMap width={300} height={30} color="#3B9C94" />
          </div>
        </div>
      </SectionReveal>

      {/* Brand DNA */}
      <SectionReveal delay={0.05}>
        <div className="bg-gradient-to-br from-charcoal via-charcoal to-charcoal-light rounded-3xl p-8 md:p-10 text-white mb-12 relative overflow-hidden">
          {/* Subtle coral glow in the corner */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-coral/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10">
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
                  <span className="bg-gradient-to-r from-coral to-teal bg-clip-text text-transparent">
                    Bridge
                  </span>
                </h2>
                <p className="text-sm text-white/70 leading-relaxed">
                  과학과 감성, 연구실과 일상, 정량적 결과와 감성적 선호를 잇는 다리.
                  {"\u201C"}Bridge{"\u201D"}는 슬로건이 아니라 브랜드의 모든 의사결정을 관통하는 상위 프레임.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Phase Transition Diagram */}
      <SectionReveal delay={0.08}>
        <div className="mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-teal mb-4">
            Phase Transition
          </p>
          <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-center gap-4 md:gap-8 flex-wrap">
              {/* Essence (Liquid) */}
              <div className="text-center">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-coral/20 to-coral/5 border border-coral/20 flex items-center justify-center mb-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-coral to-coral-light" />
                </div>
                <p className="text-xs font-bold text-charcoal">에센스</p>
                <p className="text-[10px] text-slate">액체 Liquid</p>
              </div>

              {/* Arrow / Transition */}
              <div className="flex flex-col items-center">
                <div className="h-1 w-16 md:w-24 rounded-full bg-gradient-to-r from-coral to-teal" />
                <p className="text-[9px] text-slate/60 mt-1 font-[family-name:var(--font-cormorant)] italic">
                  phase transition
                </p>
              </div>

              {/* Mist (Gas) */}
              <div className="text-center">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-teal/20 to-teal/5 border border-teal/20 flex items-center justify-center mb-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal to-teal-light opacity-60" />
                </div>
                <p className="text-xs font-bold text-charcoal">미스트</p>
                <p className="text-[10px] text-slate">기체 Gas</p>
              </div>
            </div>
            <p className="text-[10px] text-center text-slate mt-4">
              두 제품의 관계가 곧 브랜드의 시각 언어. 코랄의 따뜻함에서 틸의 맑음으로, 액체에서 기체로.
            </p>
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
            <p className="text-sm font-semibold text-charcoal mb-2">Science 55 : Sensory 45</p>
            <p className="text-xs text-slate leading-relaxed">
              빛나는 연구실의 균형. 분광학에서 출발한 한국의 소프트 매터 사이언스 헤어케어.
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

      {/* Transparency Principles */}
      <SectionReveal delay={0.12}>
        <div className="mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-teal mb-4">
            Principles of Transparency
          </p>
          <h2 className="text-xl font-bold text-charcoal mb-2">
            투명성의 원칙
          </h2>
          <p className="text-sm text-slate mb-6">
            Nothing이 내부 구조를 보여주듯, pikipixi는 과학을 숨기지 않는다.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                num: "01",
                title: "성분 농도를 공개한다",
                desc: "핵심 활성 성분의 함량뿐 아니라, 0.001% 마케팅 성분도 솔직히 표기한다.",
                accent: "border-coral/30",
              },
              {
                num: "02",
                title: "논문 DOI를 패키지에 넣는다",
                desc: "피어 리뷰를 통과한 과학만 클레임한다. 소비자가 직접 검증할 수 있도록.",
                accent: "border-teal/30",
              },
              {
                num: "03",
                title: "Rejection Log를 공개한다",
                desc: "99번 탈락시키고 1개를 선택한 과정. 선택 기준도 공개한다.",
                accent: "border-coral/30",
              },
              {
                num: "04",
                title: "제형을 보여주는 투명 용기",
                desc: "투명 유리는 디자인 선택이 아니라 철학의 물리적 구현이다.",
                accent: "border-teal/30",
              },
            ].map((item) => (
              <div
                key={item.num}
                className={`bg-white border-l-4 ${item.accent} rounded-xl p-5`}
              >
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="text-lg font-bold text-charcoal/15 font-[family-name:var(--font-outfit)]">
                    {item.num}
                  </span>
                  <span className="text-sm font-bold text-charcoal">{item.title}</span>
                </div>
                <p className="text-xs text-slate leading-relaxed">{item.desc}</p>
              </div>
            ))}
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
            아침 빛이 가득한 맑은 연구실. 투명한 유리 너머로 과학이 보인다.
            Nothing의 투명 케이싱처럼, 숨김 없는 구조.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { keyword: "맑은 투명함", bg: "bg-coral/5" },
              { keyword: "빛의 과학", bg: "bg-teal/5" },
              { keyword: "따뜻한 정직", bg: "bg-morning" },
              { keyword: "센서리 클린", bg: "bg-coral/5" },
              { keyword: "상전이 그라디언트", bg: "bg-teal/5" },
              { keyword: "이리데선트 악센트", bg: "bg-morning" },
              { keyword: "코랄-틸 Bridge", bg: "bg-coral/5" },
              { keyword: "인사이드-아웃", bg: "bg-teal/5" },
            ].map((item) => (
              <div
                key={item.keyword}
                className={`${item.bg} rounded-xl px-4 py-3 text-center`}
              >
                <span className="text-xs text-charcoal font-medium">{item.keyword}</span>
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
                className="group bg-white border border-gray-200 border-l-4 border-l-coral/20 rounded-2xl p-5 hover:border-l-coral/60 hover:shadow-sm transition-all"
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
        <div className="mt-12 bg-morning/50 rounded-2xl p-6">
          <p className="text-xs tracking-[0.3em] uppercase text-slate mb-4">
            Design References
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { name: "Nothing", desc: "투명 케이싱", accent: "text-teal" },
              { name: "Dyson", desc: "엔지니어링 미학", accent: "text-coral-dark" },
              { name: "Oura Ring", desc: "센서 &rarr; 뷰티", accent: "text-teal" },
              { name: "Pentagram Gush", desc: "제너레이티브 VI", accent: "text-coral-dark" },
            ].map((ref) => (
              <div key={ref.name} className="bg-white/80 rounded-xl p-3">
                <p className={`text-sm font-medium ${ref.accent}`}>{ref.name}</p>
                <p className="text-xs text-slate">{ref.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-iris font-[family-name:var(--font-cormorant)] italic mt-4 text-center">
            비뷰티 브랜드에서 가져온 투명성의 레퍼런스. 헤어케어에 없는 시각 문법.
          </p>
        </div>
      </SectionReveal>
    </>
  );
}
