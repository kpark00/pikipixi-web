import { SectionReveal } from "@/components/SectionReveal";
import { SpectraMap } from "@/components/SpectraMap";
import Link from "next/link";
import { brandGuideSections } from "@/lib/constants";

export default function BrandGuideAPage() {
  return (
    <>
      {/* Hero — Academic journal opening */}
      <SectionReveal>
        <div className="mb-20">
          <p className="text-xs tracking-[0.3em] uppercase mb-6" style={{ color: "#C5A55A" }}>
            pikipixi Brand Guide
          </p>
          <h1 className="text-4xl md:text-5xl font-normal tracking-wide leading-tight mb-4 font-[family-name:var(--font-cormorant)]" style={{ color: "#5B4A8A" }}>
            Scholar{"\u2019"}s Atelier
          </h1>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight text-charcoal mb-6">
            연구자의 서재
          </h2>
          <p className="text-base text-charcoal/70 leading-relaxed max-w-2xl font-[family-name:var(--font-cormorant)] italic" style={{ color: "#5B4A8A", opacity: 0.6 }}>
            Refined science, intellectual warmth, and the quiet confidence
            of light scattered through frosted glass.
          </p>
          <div className="mt-8 flex items-center gap-4">
            <div className="h-px flex-1" style={{ backgroundColor: "rgba(91,74,138,0.15)" }} />
            <div className="opacity-30">
              <SpectraMap width={120} height={20} color="#5B4A8A" />
            </div>
            <div className="h-px flex-1" style={{ backgroundColor: "rgba(91,74,138,0.15)" }} />
          </div>
        </div>
      </SectionReveal>

      {/* Brand DNA — Warm Linen card, NOT dark charcoal */}
      <SectionReveal delay={0.05}>
        <div className="rounded-3xl p-8 md:p-10 mb-14 border" style={{ backgroundColor: "rgba(91,74,138,0.04)", borderColor: "rgba(91,74,138,0.12)" }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#C5A55A" }}>
                Brand DNA
              </p>
              <h2 className="text-2xl font-bold tracking-tight mb-3 text-charcoal">
                집요한 검증, 마법 같은 경험
              </h2>
              <p className="text-sm font-[family-name:var(--font-cormorant)] italic mb-4" style={{ color: "#5B4A8A" }}>
                Obsessively Picky, Delightfully Pixie
              </p>
              <p className="text-sm text-charcoal/70 leading-relaxed">
                <strong style={{ color: "#C5A55A" }}>Picky</strong> — 99개를 탈락시키고 1개를 선택하는 집요한 과학적 검증.{" "}
                <strong style={{ color: "#5B4A8A" }}>Pixie</strong> — 검증된 결과가 만들어내는 마법 같은 일상의 변화.
              </p>
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#C5A55A" }}>
                One Word
              </p>
              <h2 className="text-5xl md:text-6xl font-normal tracking-wide mb-3 font-[family-name:var(--font-cormorant)]" style={{ color: "#5B4A8A" }}>
                Bridge
              </h2>
              <p className="text-sm text-charcoal/60 leading-relaxed">
                과학과 감성, 연구실과 일상, 정량적 결과와 감성적 선호를 잇는 다리.
                {"\u201C"}Bridge{"\u201D"}는 슬로건이 아니라 브랜드의 모든 의사결정을 관통하는 상위 프레임.
              </p>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Origin — Three scholarly cards */}
      <SectionReveal delay={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          <div className="rounded-2xl p-6 border" style={{ borderColor: "rgba(197,165,90,0.2)", backgroundColor: "rgba(197,165,90,0.04)" }}>
            <p className="text-xs tracking-[0.3em] uppercase mb-2" style={{ color: "#C5A55A" }}>
              Origin
            </p>
            <p className="text-sm font-[family-name:var(--font-cormorant)] font-medium mb-2" style={{ color: "#5B4A8A" }}>PiQuant</p>
            <p className="text-xs text-charcoal/60 leading-relaxed">
              분광학(Spectroscopy) 기술 기업에서 태어난 헤어케어 브랜드.
              분광 센서 기술로 제형을 분석하고 최적화하는 접근.
            </p>
          </div>
          <div className="rounded-2xl p-6 border" style={{ borderColor: "rgba(91,74,138,0.15)", backgroundColor: "rgba(91,74,138,0.03)" }}>
            <p className="text-xs tracking-[0.3em] uppercase mb-2" style={{ color: "#5B4A8A" }}>
              Positioning
            </p>
            <p className="text-sm font-[family-name:var(--font-cormorant)] font-medium mb-2" style={{ color: "#5B4A8A" }}>
              Science + Magic = Smart Luxury
            </p>
            <p className="text-xs text-charcoal/60 leading-relaxed">
              과학 70 : 감성 30. 분광학에서 출발한 한국의 소프트 매터 사이언스 헤어케어.
              정제된 과학이 곧 럭셔리가 되는 포지셔닝.
            </p>
          </div>
          <div className="rounded-2xl p-6 border" style={{ borderColor: "rgba(91,74,138,0.15)", backgroundColor: "rgba(232,237,245,0.5)" }}>
            <p className="text-xs tracking-[0.3em] uppercase mb-2" style={{ color: "#5B4A8A" }}>
              Soft Matter
            </p>
            <p className="text-sm font-[family-name:var(--font-cormorant)] font-medium mb-2" style={{ color: "#5B4A8A" }}>
              물리학적 기반
            </p>
            <p className="text-xs text-charcoal/60 leading-relaxed">
              반응적, 자기 조직화, 사이에 존재하는 물질.
              리포좀, 에멀전, 콜로이드 — 제품의 물리적 기반이 브랜드 퍼스낼리티가 된다.
            </p>
          </div>
        </div>
      </SectionReveal>

      {/* 서재의 규칙 — Academic principles, NOT generic keywords */}
      <SectionReveal delay={0.15}>
        <div className="mb-14">
          <div className="flex items-baseline gap-3 mb-6">
            <p className="text-xs tracking-[0.3em] uppercase" style={{ color: "#5B4A8A" }}>
              Principles
            </p>
            <div className="h-px flex-1" style={{ backgroundColor: "rgba(91,74,138,0.12)" }} />
          </div>
          <h2 className="text-xl font-bold text-charcoal mb-2">
            서재의 규칙
          </h2>
          <p className="text-xs text-charcoal/50 mb-6 font-[family-name:var(--font-cormorant)] italic">
            The principles that govern the Scholar{"\u2019"}s Atelier
          </p>

          <div className="space-y-3">
            {[
              {
                num: "I",
                title: "오팔레선스가 리드한다",
                titleEn: "Opalescence Leads",
                desc: "프로스트 글라스를 통과하는 빛의 산란 — 모든 비주얼의 출발점.",
              },
              {
                num: "II",
                title: "과학은 드러내되 자랑하지 않는다",
                titleEn: "Science Speaks Quietly",
                desc: "데이터와 논문 인용은 항상 존재하지만, 목소리를 높이지 않는다.",
              },
              {
                num: "III",
                title: "촉각이 가치를 전달한다",
                titleEn: "Touch Communicates Value",
                desc: "프로스트 글라스, 벨벳 캡, 코튼 카드 — 손끝으로 느끼는 학술적 럭셔리.",
              },
              {
                num: "IV",
                title: "세리프가 지성을 말한다",
                titleEn: "Serif Speaks Intellect",
                desc: "Cormorant Garamond가 학문적 깊이를, Pretendard가 명료한 한글을 담당한다.",
              },
              {
                num: "V",
                title: "투명성은 윤리가 아니라 태도다",
                titleEn: "Transparency Is an Attitude",
                desc: "Rejection Log, 농도 정직 표기, DOI 공개 — 보여주는 것이 기본.",
              },
            ].map((rule) => (
              <div
                key={rule.num}
                className="flex gap-5 rounded-xl px-5 py-4 border"
                style={{ borderColor: "rgba(91,74,138,0.08)", backgroundColor: "rgba(91,74,138,0.02)" }}
              >
                <span className="text-2xl font-[family-name:var(--font-cormorant)] font-normal shrink-0 w-8 text-center" style={{ color: "#C5A55A" }}>
                  {rule.num}
                </span>
                <div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-sm font-semibold text-charcoal">{rule.title}</span>
                    <span className="text-xs font-[family-name:var(--font-cormorant)] italic" style={{ color: "#5B4A8A" }}>
                      {rule.titleEn}
                    </span>
                  </div>
                  <p className="text-xs text-charcoal/55 leading-relaxed">{rule.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Guide Sections — Book index style, NOT cards */}
      <SectionReveal delay={0.2}>
        <div className="mb-14">
          <div className="flex items-baseline gap-3 mb-6">
            <p className="text-xs tracking-[0.3em] uppercase" style={{ color: "#5B4A8A" }}>
              Table of Contents
            </p>
            <div className="h-px flex-1" style={{ backgroundColor: "rgba(91,74,138,0.12)" }} />
          </div>

          <div className="space-y-0">
            {brandGuideSections.slice(1).map((item, index) => (
              <Link
                key={item.path}
                href={`/brand1${item.path}`}
                className="group flex items-baseline gap-4 py-4 border-b transition-colors hover:bg-[rgba(91,74,138,0.03)]"
                style={{ borderColor: "rgba(91,74,138,0.08)" }}
              >
                <span className="text-xs font-[family-name:var(--font-cormorant)] font-normal w-6 text-right shrink-0" style={{ color: "#C5A55A" }}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-semibold text-charcoal group-hover:text-iris transition-colors flex-1">
                  {item.nameKo}
                </span>
                <span className="text-xs font-[family-name:var(--font-cormorant)] tracking-wide" style={{ color: "rgba(91,74,138,0.4)" }}>
                  {item.name}
                </span>
                <span className="text-xs text-charcoal/20 group-hover:text-charcoal/40 transition-colors">&rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Design References — Academic citation style, NOT grid cards */}
      <SectionReveal delay={0.25}>
        <div className="mb-8 rounded-2xl p-6 border" style={{ borderColor: "rgba(91,74,138,0.1)", backgroundColor: "rgba(91,74,138,0.02)" }}>
          <div className="flex items-baseline gap-3 mb-5">
            <p className="text-xs tracking-[0.3em] uppercase" style={{ color: "#5B4A8A" }}>
              Design References
            </p>
          </div>
          <p className="text-xs text-charcoal/50 mb-4 font-[family-name:var(--font-cormorant)] italic">
            Visual and structural references that inform the Scholar{"\u2019"}s Atelier identity
          </p>

          <div className="space-y-3">
            {[
              { name: "Dyson", role: "엔지니어링 미학", note: "Precision engineering as visual language. The confidence of engineering excellence made tactile." },
              { name: "Linear", role: "절제된 팔레트", note: "Quiet design. Minimal UI where every color earns its place." },
              { name: "Oura Ring", role: "센서에서 뷰티로", note: "Sensor technology translated into consumer wellness \u2014 pikipixi\u2019s SpectraMap lineage." },
              { name: "Pentagram \u00D7 Gush", role: "제너레이티브 VI", note: "Generative identity systems where data creates unique visual patterns." },
            ].map((ref) => (
              <div key={ref.name} className="flex gap-4 items-baseline">
                <span className="text-sm font-[family-name:var(--font-cormorant)] font-medium shrink-0 w-36" style={{ color: "#5B4A8A" }}>
                  {ref.name}
                </span>
                <span className="text-xs text-charcoal/40 shrink-0 w-28">{ref.role}</span>
                <span className="text-xs text-charcoal/50 leading-relaxed font-[family-name:var(--font-cormorant)] italic">
                  {ref.note}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-4 flex justify-center opacity-20" style={{ borderTop: "1px solid rgba(91,74,138,0.1)" }}>
            <SpectraMap width={300} height={25} color="#5B4A8A" />
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
