import { SectionReveal } from "@/components/SectionReveal";
import { SpectraMap } from "@/components/SpectraMap";
import Link from "next/link";
import { brandGuideSections } from "@/lib/constants";

export default function BrandGuideCPage() {
  return (
    <>
      {/* Hero — dramatic dark entry */}
      <SectionReveal>
        <div className="relative -mx-6 md:-mx-10 -mt-8 mb-16 overflow-hidden rounded-b-3xl" style={{ backgroundColor: "#1B2838" }}>
          {/* Iridescent shimmer overlay */}
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              background: "linear-gradient(135deg, #D4A843 0%, #E8C07A 20%, #3B9C94 40%, #5B4A8A 60%, #D4A843 80%, #E8C07A 100%)",
            }}
          />
          <div className="relative px-8 md:px-14 py-16 md:py-24">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#D4A843]/60 mb-6 font-mono">
              pikipixi Brand Guide &mdash; Option C
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.95] text-white mb-4 font-[family-name:var(--font-cormorant)]">
              Soft Matter
              <br />
              <span className="text-[#D4A843]">Alchemy</span>
            </h1>
            <p className="text-lg md:text-xl text-white/40 font-[family-name:var(--font-cormorant)] italic max-w-xl mb-8">
              A midnight laboratory where science becomes gold.
            </p>
            <div className="flex items-center gap-4 mb-8">
              <span className="text-xs tracking-[0.2em] uppercase text-white/30">Science 40</span>
              <div className="flex h-1 w-32 rounded-full overflow-hidden">
                <div className="w-[40%] bg-white/20" />
                <div className="w-[60%] bg-[#D4A843]/40" />
              </div>
              <span className="text-xs tracking-[0.2em] uppercase text-[#D4A843]/50">Sensory 60</span>
            </div>
            <div className="opacity-15">
              <SpectraMap width={400} height={40} color="#D4A843" />
            </div>
          </div>
          {/* Gold bottom edge */}
          <div className="h-[2px] bg-gradient-to-r from-transparent via-[#D4A843]/50 to-transparent" />
        </div>
      </SectionReveal>

      {/* Brand DNA — full dark luxury card */}
      <SectionReveal delay={0.05}>
        <div className="rounded-3xl overflow-hidden mb-16">
          <div className="p-8 md:p-12 text-white" style={{ backgroundColor: "#1B2838" }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* Left — DNA */}
              <div>
                <p className="text-[10px] tracking-[0.4em] uppercase text-[#D4A843]/50 mb-4 font-mono">
                  Brand DNA
                </p>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-3">
                  집요한 검증,
                  <br />
                  <span className="text-[#D4A843]">마법 같은 경험</span>
                </h2>
                <p className="text-sm text-white/30 font-[family-name:var(--font-cormorant)] italic mb-6">
                  Obsessively Picky, Delightfully Pixie
                </p>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <span className="w-1 rounded-full bg-[#D4A843]" />
                    <div>
                      <p className="text-sm font-semibold text-[#D4A843]">Picky</p>
                      <p className="text-xs text-white/50">99개를 탈락시키고 1개를 선택하는 집요한 과학적 검증.</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="w-1 rounded-full bg-[#E8C07A]" />
                    <div>
                      <p className="text-sm font-semibold text-[#E8C07A]">Pixie</p>
                      <p className="text-xs text-white/50">검증된 결과가 만들어내는 마법 같은 일상의 변화.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right — Bridge */}
              <div className="flex flex-col justify-center">
                <p className="text-[10px] tracking-[0.4em] uppercase text-[#D4A843]/50 mb-4 font-mono">
                  One Word
                </p>
                <h2 className="text-6xl md:text-8xl font-bold tracking-tight text-[#D4A843] font-[family-name:var(--font-cormorant)] mb-4">
                  Bridge
                </h2>
                <p className="text-sm text-white/40 leading-relaxed">
                  과학과 감성, 연구실과 일상, 정량적 결과와 감성적 선호를 잇는 다리.
                </p>
                <p className="text-xs text-white/20 mt-2">
                  {"\u201C"}Bridge{"\u201D"}는 슬로건이 아니라 브랜드의 모든 의사결정을 관통하는 상위 프레임.
                </p>
              </div>
            </div>
          </div>
          {/* Gold divider strip */}
          <div className="h-1 bg-gradient-to-r from-[#1B2838] via-[#D4A843] to-[#1B2838]" />
        </div>
      </SectionReveal>

      {/* Origin trio */}
      <SectionReveal delay={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          <div className="rounded-2xl p-6 border border-[#D4A843]/10" style={{ backgroundColor: "#1B2838" }}>
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#D4A843]/50 mb-3 font-mono">
              Origin
            </p>
            <p className="text-sm font-semibold text-white mb-2">PiQuant</p>
            <p className="text-xs text-white/40 leading-relaxed">
              분광학(Spectroscopy) 기술 기업에서 태어난 헤어케어 브랜드.
              분광 센서 기술로 제형을 분석하고 최적화하는 접근.
            </p>
          </div>
          <div className="rounded-2xl p-6 border border-[#D4A843]/10" style={{ backgroundColor: "#1B2838" }}>
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#D4A843]/50 mb-3 font-mono">
              Positioning
            </p>
            <p className="text-sm font-semibold text-[#D4A843] mb-2">Science + Magic = Smart Luxury</p>
            <p className="text-xs text-white/40 leading-relaxed">
              과학 40 : 감성 60. 분광학에서 출발한 한국의 소프트 매터 사이언스 헤어케어.
              가장 대담하고 글로벌 지향적인 옵션.
            </p>
          </div>
          <div className="rounded-2xl p-6 border border-[#D4A843]/10" style={{ backgroundColor: "#1B2838" }}>
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#D4A843]/50 mb-3 font-mono">
              Soft Matter
            </p>
            <p className="text-sm font-semibold text-[#E8C07A] mb-2">물리학적 기반</p>
            <p className="text-xs text-white/40 leading-relaxed">
              반응적, 자기 조직화, 사이에 존재하는 물질.
              리포좀, 에멀전, 콜로이드 — 제품의 물리적 기반이 브랜드 퍼스낼리티가 된다.
            </p>
          </div>
        </div>
      </SectionReveal>

      {/* Alchemy Principles — new section */}
      <SectionReveal delay={0.12}>
        <div className="mb-16">
          <div className="rounded-3xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
            <div className="p-8 md:p-10">
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#D4A843]/50 mb-4 font-mono">
                Principles of Alchemy
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 font-[family-name:var(--font-cormorant)]">
                <span className="text-[#D4A843]">연금술</span>의 원리
              </h2>
              <p className="text-xs text-white/30 mb-8 max-w-lg">
                비금속을 금으로 변환하는 연금술처럼, 손상된 모발을 빛나는 아름다움으로 변환한다.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Step 1: Base Matter */}
                <div className="rounded-xl p-5 border border-white/5" style={{ backgroundColor: "rgba(255,255,255,0.03)" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-xs font-mono text-white/30">01</span>
                    <span className="text-xs font-bold text-white/60">Prima Materia</span>
                  </div>
                  <p className="text-sm font-semibold text-white mb-1">손상된 모발</p>
                  <p className="text-[10px] text-white/30 leading-relaxed">
                    열, 화학 처리, 자외선으로 끊어진 이황결합.
                    연금술의 원재료 = 변환의 시작점.
                  </p>
                </div>

                {/* Arrow */}
                <div className="rounded-xl p-5 border border-[#D4A843]/15" style={{ backgroundColor: "rgba(212, 168, 67, 0.05)" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-8 rounded-lg bg-[#D4A843]/10 flex items-center justify-center text-xs font-mono text-[#D4A843]">02</span>
                    <span className="text-xs font-bold text-[#D4A843]">Transmutation</span>
                  </div>
                  <p className="text-sm font-semibold text-[#D4A843] mb-1">Corelink-S + Keratin Plussome</p>
                  <p className="text-[10px] text-white/40 leading-relaxed">
                    pH 5.5에서 활성화, 200-250nm 나노입자가
                    모발 내부까지 침투. 과학적 변환 과정.
                  </p>
                </div>

                {/* Step 3: Gold */}
                <div className="rounded-xl p-5 border border-[#E8C07A]/15" style={{ backgroundColor: "rgba(232, 192, 122, 0.05)" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-8 rounded-lg bg-[#E8C07A]/10 flex items-center justify-center text-xs font-mono text-[#E8C07A]">03</span>
                    <span className="text-xs font-bold text-[#E8C07A]">Aurum</span>
                  </div>
                  <p className="text-sm font-semibold text-[#E8C07A] mb-1">빛나는 모발</p>
                  <p className="text-[10px] text-white/40 leading-relaxed">
                    단백질 유실 64% 감소, 이황결합 재건.
                    연금술의 완성 = 금(Gold) = 아름다움.
                  </p>
                </div>
              </div>

              {/* Transformation arrow */}
              <div className="flex items-center justify-center mt-6 gap-4">
                <span className="text-[10px] text-white/20 font-mono">Base Metal</span>
                <div className="h-px flex-1 max-w-[200px] bg-gradient-to-r from-white/10 via-[#D4A843]/40 to-[#E8C07A]/40" />
                <span className="text-xs font-bold text-[#D4A843] font-[family-name:var(--font-cormorant)] italic">Transmutation</span>
                <div className="h-px flex-1 max-w-[200px] bg-gradient-to-r from-[#D4A843]/40 via-[#E8C07A]/40 to-white/10" />
                <span className="text-[10px] text-[#E8C07A]/40 font-mono">Gold</span>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Expression Direction — dark keyword grid */}
      <SectionReveal delay={0.15}>
        <div className="mb-16">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#D4A843]/60 mb-4 font-mono">
            Expression Direction
          </p>
          <h2 className="text-xl font-bold text-charcoal mb-2">
            옵션 C: 소프트 매터 연금술
          </h2>
          <p className="text-sm text-slate mb-8">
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
                className="rounded-xl px-4 py-4 text-center border border-[#D4A843]/15"
                style={{ backgroundColor: "#1B2838" }}
              >
                <span className="text-xs text-[#D4A843] font-medium">{keyword}</span>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Guide Sections — premium dark cards with gold borders */}
      <SectionReveal delay={0.2}>
        <div className="mb-16">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#D4A843]/50 mb-6 font-mono">
            Guide Sections
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {brandGuideSections.slice(1).map((item) => (
              <Link
                key={item.path}
                href={`/brand3${item.path}`}
                className="group relative rounded-2xl p-6 border border-[#D4A843]/10 transition-all duration-300 hover:border-[#D4A843]/40 hover:shadow-[0_0_30px_rgba(212,168,67,0.08)]"
                style={{ backgroundColor: "#1B2838" }}
              >
                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "radial-gradient(circle at center, rgba(212,168,67,0.04) 0%, transparent 70%)" }} />
                <div className="relative">
                  <p className="text-sm font-semibold text-white group-hover:text-[#D4A843] transition-colors mb-1">
                    {item.nameKo}
                  </p>
                  <p className="text-xs text-white/30 font-[family-name:var(--font-cormorant)] italic">{item.name}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Tech References — gallery wall style */}
      <SectionReveal delay={0.25}>
        <div className="rounded-3xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
          <div className="p-8 md:p-10">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#D4A843]/50 mb-6 font-mono">
              Design References
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  name: "Pentagram Gush",
                  desc: "파티클 제너레이티브 VI",
                  detail: "분광 데이터 포인트를 살아 움직이는 비주얼 시스템으로 전환. SpectraMap 패턴의 영감.",
                },
                {
                  name: "Dyson",
                  desc: "엔지니어링 디자이어",
                  detail: "기술을 욕망의 대상으로 만드는 프리미엄 전략. 과학적 우월성을 감성적 럭셔리로 번역.",
                },
                {
                  name: "Oura Ring",
                  desc: "센서 → 럭셔리 오브제",
                  detail: "헬스 센서를 주얼리로 재정의. PiQuant의 분광 센서를 헤어케어 럭셔리로 변환하는 메타포.",
                },
                {
                  name: "Nothing",
                  desc: "투명 케이싱의 반전",
                  detail: "기술의 내부를 드러내는 투명성. Rejection Log와 성분 투명 공개의 디자인적 영감.",
                },
              ].map((ref) => (
                <div
                  key={ref.name}
                  className="rounded-xl p-5 border border-white/5"
                  style={{ backgroundColor: "rgba(255,255,255,0.02)" }}
                >
                  <div className="flex items-baseline gap-3 mb-2">
                    <p className="text-sm font-bold text-[#D4A843]">{ref.name}</p>
                    <p className="text-[10px] text-white/30">{ref.desc}</p>
                  </div>
                  <p className="text-xs text-white/40 leading-relaxed">{ref.detail}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-white/5">
              <p className="text-sm text-[#D4A843]/60 font-[family-name:var(--font-cormorant)] italic">
                가장 대담하고 글로벌 지향적. 미드나잇 네이비(어둠) + 트랜스뮤트 골드(빛) = 연금술적 변환.
              </p>
            </div>
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
