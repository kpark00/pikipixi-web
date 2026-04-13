import { SectionReveal } from "@/components/SectionReveal";
import { SpectraMap } from "@/components/SpectraMap";

export default function LogoPage() {
  return (
    <>
      {/* Hero — dark, dramatic */}
      <SectionReveal>
        <div className="relative -mx-6 md:-mx-10 -mt-8 mb-12 rounded-b-3xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
          <div className="px-8 md:px-14 py-12 md:py-16">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#D4A843]/50 mb-4 font-mono">
              Logo System
            </p>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-3 font-[family-name:var(--font-cormorant)]">
              로고 <span className="text-[#D4A843]">시스템</span>
            </h1>
            <p className="text-sm text-white/40 leading-relaxed max-w-lg">
              4단계 반응형 로고 시스템. 스마트워치(38mm)부터 빌보드까지,
              TikTok 아바타부터 다크 네이비 패키징까지 작동한다.
            </p>
          </div>
          <div className="h-[2px] bg-gradient-to-r from-transparent via-[#D4A843]/40 to-transparent" />
        </div>
      </SectionReveal>

      {/* Logo Preview — Dark primary, large format */}
      <SectionReveal delay={0.05}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">현재 워드마크</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {/* Dark bg — PRIMARY, takes 3 cols */}
            <div className="md:col-span-3 rounded-3xl flex flex-col items-center justify-center min-h-[280px] relative overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
              {/* Subtle gold radial glow */}
              <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 50%, rgba(212,168,67,0.03) 0%, transparent 60%)" }} />
              <div className="relative flex flex-col items-center gap-4">
                <div className="opacity-30">
                  <SpectraMap width={48} height={48} color="#D4A843" />
                </div>
                <span className="text-5xl md:text-6xl font-bold tracking-tight text-[#D4A843] font-[family-name:var(--font-cormorant)]">
                  pikipixi
                </span>
                <span className="text-xs tracking-[0.3em] uppercase text-[#E8C07A]/50 font-[family-name:var(--font-outfit)]">
                  Re:Link
                </span>
              </div>
              <p className="absolute bottom-4 text-[10px] text-white/15 font-mono">
                Midnight Navy background &mdash; primary usage
              </p>
            </div>
            {/* Light bg — secondary, takes 2 cols */}
            <div className="md:col-span-2 bg-[#FAF5EF] border border-gray-100 rounded-2xl flex flex-col items-center justify-center min-h-[200px]">
              <div className="flex flex-col items-center gap-3">
                <div className="opacity-30">
                  <SpectraMap width={32} height={32} color="#D4A843" />
                </div>
                <span className="text-3xl font-bold tracking-tight font-[family-name:var(--font-cormorant)]" style={{ color: "#1B2838" }}>
                  pikipixi
                </span>
                <span className="text-[10px] tracking-[0.25em] uppercase text-[#D4A843]/60 font-[family-name:var(--font-outfit)]">
                  Re:Link
                </span>
              </div>
              <p className="text-[10px] text-slate/40 mt-4 font-mono">Ivory Cream &mdash; secondary</p>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* pp Monogram showcase */}
      <SectionReveal delay={0.07}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">pp 모노그램</h2>
          <div className="rounded-2xl p-8 flex items-center justify-center gap-8" style={{ backgroundColor: "#1B2838" }}>
            {/* Large monogram on navy circle */}
            <div className="w-24 h-24 rounded-full border-2 border-[#D4A843] flex items-center justify-center" style={{ backgroundColor: "rgba(212,168,67,0.05)" }}>
              <span className="text-3xl font-bold font-[family-name:var(--font-cormorant)] text-[#D4A843]">
                pp
              </span>
            </div>
            {/* Medium */}
            <div className="w-16 h-16 rounded-full bg-[#D4A843] flex items-center justify-center">
              <span className="text-xl font-bold font-[family-name:var(--font-cormorant)]" style={{ color: "#1B2838" }}>
                pp
              </span>
            </div>
            {/* Small */}
            <div className="w-10 h-10 rounded-lg bg-[#D4A843] flex items-center justify-center">
              <span className="text-sm font-bold font-[family-name:var(--font-cormorant)]" style={{ color: "#1B2838" }}>
                pp
              </span>
            </div>
            {/* Favicon */}
            <div className="w-6 h-6 rounded bg-[#D4A843] flex items-center justify-center">
              <span className="text-[8px] font-bold font-[family-name:var(--font-cormorant)]" style={{ color: "#1B2838" }}>
                pp
              </span>
            </div>
          </div>
          <p className="text-[10px] text-slate mt-3 text-center">
            파비콘(16px), 스마트워치(38mm), 앱 아이콘, 인스타 프로필에서 사용.
            골드 배경 + 네이비 텍스트 = 소형에서도 최대 가시성.
          </p>
        </div>
      </SectionReveal>

      {/* 4-Tier System — all dark */}
      <SectionReveal delay={0.1}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">4단계 반응형 로고</h2>
          <div className="space-y-4">
            {[
              {
                tier: "Tier 1: 풀 락업",
                desc: "심볼 + pikipixi + Re:Link",
                usage: "패키징 정면, 상세페이지 히어로, 대형 배너",
                min: "인쇄 40mm / 디지털 200px",
                preview: (
                  <div className="flex items-center gap-3">
                    <div className="opacity-30">
                      <SpectraMap width={32} height={32} color="#D4A843" />
                    </div>
                    <span className="text-2xl font-bold tracking-tight text-[#D4A843] font-[family-name:var(--font-cormorant)]">
                      pikipixi
                    </span>
                    <span className="text-[9px] tracking-[0.2em] uppercase text-[#E8C07A]/50 font-[family-name:var(--font-outfit)]">
                      Re:Link
                    </span>
                  </div>
                ),
              },
              {
                tier: "Tier 2: 심플 락업",
                desc: "심볼 + pikipixi",
                usage: "SNS 프로필 헤더, 패키징 측면, 이메일 시그니처",
                min: "인쇄 25mm / 디지털 120px",
                preview: (
                  <div className="flex items-center gap-2">
                    <div className="opacity-30">
                      <SpectraMap width={22} height={22} color="#D4A843" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-[#D4A843] font-[family-name:var(--font-cormorant)]">
                      pikipixi
                    </span>
                  </div>
                ),
              },
              {
                tier: "Tier 3: 심볼 단독",
                desc: "SpectraMap 심볼만",
                usage: "앱 아이콘, 인스타 프로필, 왁스 씰, 미니어처",
                min: "인쇄 15mm / 디지털 48px",
                preview: (
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center border border-[#D4A843]/20" style={{ backgroundColor: "rgba(212,168,67,0.08)" }}>
                    <SpectraMap width={32} height={32} color="#D4A843" />
                  </div>
                ),
              },
              {
                tier: "Tier 4: 모노그램",
                desc: "pp 모노그램 또는 심볼 극소화",
                usage: "파비콘(16x16), 스마트워치",
                min: "16px",
                preview: (
                  <div className="w-10 h-10 rounded-lg bg-[#D4A843] flex items-center justify-center">
                    <span className="text-sm font-bold font-[family-name:var(--font-cormorant)]" style={{ color: "#1B2838" }}>
                      pp
                    </span>
                  </div>
                ),
              },
            ].map((item) => (
              <div
                key={item.tier}
                className="rounded-2xl p-6 flex flex-col md:flex-row md:items-center gap-6 border border-[#D4A843]/10"
                style={{ backgroundColor: "#1B2838" }}
              >
                <div className="md:w-56 shrink-0 flex items-center justify-center py-2">
                  {item.preview}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-white mb-1">{item.tier}</p>
                  <p className="text-xs text-white/30 mb-2">{item.desc}</p>
                  <p className="text-xs text-white/20">{item.usage}</p>
                  <p className="text-[10px] font-mono text-[#D4A843]/50 mt-1">최소: {item.min}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Clear Space */}
      <SectionReveal delay={0.15}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-4">클리어 스페이스</h2>
          <p className="text-xs text-slate mb-6">
            {"\u201C"}pikipixi{"\u201D"}의 {"\u2018"}p{"\u2019"} x-height를 기준 단위(X). 로고 사면에 최소 X/2 확보.
          </p>
          <div className="rounded-2xl p-12 flex items-center justify-center" style={{ backgroundColor: "#1B2838" }}>
            <div className="border-2 border-dashed border-[#D4A843]/20 p-10 rounded-xl relative">
              <span className="text-3xl font-bold tracking-tight text-[#D4A843] font-[family-name:var(--font-cormorant)]">
                pikipixi
              </span>
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] text-[#D4A843]/40 font-mono">
                X/2
              </span>
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] text-[#D4A843]/40 font-mono">
                X/2
              </span>
              <span className="absolute top-1/2 -left-7 -translate-y-1/2 text-[9px] text-[#D4A843]/40 font-mono -rotate-90">
                X/2
              </span>
              <span className="absolute top-1/2 -right-7 -translate-y-1/2 text-[9px] text-[#D4A843]/40 font-mono rotate-90">
                X/2
              </span>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Symbol Direction */}
      <SectionReveal delay={0.2}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-4">심볼 디자인 방향</h2>
          <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
            <div className="p-8">
              <p className="text-sm text-white/50 leading-relaxed mb-6">
                분광 파형 곡선이 두 점(과학/감성)을 잇는 아치(Bridge) 형태.
                Transmute Gold 컬러로 연금술적 변환을 상징.
                Pentagram Gush에서 영감 &mdash; 분광 데이터를 제너레이티브 비주얼로.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-xl p-6 text-center border border-[#D4A843]/10" style={{ backgroundColor: "rgba(212,168,67,0.05)" }}>
                  <div className="flex justify-center mb-4">
                    <SpectraMap width={200} height={60} color="#D4A843" />
                  </div>
                  <p className="text-xs font-medium text-[#D4A843]">골드 SpectraMap</p>
                  <p className="text-[10px] text-white/30">분광 파형 &rarr; 연금술 아치</p>
                </div>
                <div className="rounded-xl p-6 text-center border border-white/5" style={{ backgroundColor: "rgba(255,255,255,0.02)" }}>
                  <div className="flex justify-center mb-4">
                    <SpectraMap width={200} height={60} color="#E8C07A" />
                  </div>
                  <p className="text-xs font-medium text-[#E8C07A]">앰버 SpectraMap</p>
                  <p className="text-[10px] text-white/30">럭셔리 변형 &mdash; 배경 패턴용</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Logo on packaging context */}
      <SectionReveal delay={0.22}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-4">패키징 적용 컨텍스트</h2>
          <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
            <div className="p-8 md:p-10">
              <p className="text-xs text-white/20 mb-6 font-mono">Dark packaging mockup context</p>
              <div className="flex flex-col md:flex-row items-center gap-8">
                {/* Bottle front */}
                <div className="flex-1 rounded-xl p-6 border border-[#D4A843]/10 text-center" style={{ backgroundColor: "rgba(212,168,67,0.03)" }}>
                  <p className="text-[10px] text-white/20 mb-4">Essence Front Label</p>
                  <div className="opacity-25 flex justify-center mb-3">
                    <SpectraMap width={28} height={28} color="#D4A843" />
                  </div>
                  <p className="text-2xl font-bold text-[#D4A843] font-[family-name:var(--font-cormorant)]">pikipixi</p>
                  <p className="text-xs text-[#E8C07A]/60 font-[family-name:var(--font-outfit)] tracking-wide mt-1">Re:Link Essence</p>
                  <div className="flex justify-center gap-2 mt-2">
                    <span className="text-[8px] px-1.5 py-0.5 rounded-full border border-[#D4A843]/20 text-[#D4A843]/50">Corelink-S</span>
                    <span className="text-[8px] px-1.5 py-0.5 rounded-full border border-[#D4A843]/20 text-[#D4A843]/50">K-Plussome</span>
                  </div>
                  <p className="text-[9px] text-white/15 mt-2 font-mono">100ml</p>
                </div>

                {/* Box front */}
                <div className="flex-1 rounded-xl p-6 border border-[#D4A843]/15 text-center" style={{ backgroundColor: "rgba(212,168,67,0.06)" }}>
                  <p className="text-[10px] text-white/20 mb-4">Box Front (Gold Foil Embossing)</p>
                  <div className="opacity-30 flex justify-center mb-3">
                    <SpectraMap width={36} height={36} color="#D4A843" />
                  </div>
                  <p className="text-3xl font-bold text-[#D4A843] font-[family-name:var(--font-cormorant)]">pikipixi</p>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#D4A843]/30 mt-1 font-[family-name:var(--font-cormorant)] italic">Soft Matter Alchemy</p>
                  <div className="h-px w-12 mx-auto bg-[#D4A843]/15 mt-3" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Do's & Don'ts — dark navy cards */}
      <SectionReveal delay={0.25}>
        <div className="mb-12">
          <h2 className="text-lg font-bold text-charcoal mb-6">Do&apos;s &amp; Don&apos;ts</h2>

          {/* Don'ts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
            {[
              "비율 왜곡 금지 (가로/세로 늘리기)",
              "임의 회전 금지",
              "브랜드 팔레트 외 색상 적용 금지",
              "드롭 섀도우, 엠보싱 등 이펙트 추가 금지",
              "대비 미달 배경 위 배치 금지",
              "서체 대체 금지 (유사 폰트 불가)",
              "심볼-워드마크 간 비율/간격 변경 금지",
              "복잡한 사진 위 직접 배치 금지",
            ].map((rule) => (
              <div key={rule} className="flex items-start gap-3 rounded-xl px-4 py-3 border border-red-900/10" style={{ backgroundColor: "#1B2838" }}>
                <span className="text-red-400 font-bold text-sm shrink-0">&#x2715;</span>
                <span className="text-xs text-white/50">{rule}</span>
              </div>
            ))}
          </div>

          {/* Do's */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              "항상 원본 비율 유지",
              "충분한 클리어 스페이스 확보",
              "단색 배경 위 사용 권장 (Midnight Navy 우선)",
              "최소 크기 가이드라인 준수",
            ].map((rule) => (
              <div key={rule} className="flex items-start gap-3 rounded-xl px-4 py-3 border border-[#D4A843]/15" style={{ backgroundColor: "#1B2838" }}>
                <span className="text-[#D4A843] font-bold text-sm shrink-0">&#x2713;</span>
                <span className="text-xs text-white/50">{rule}</span>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
