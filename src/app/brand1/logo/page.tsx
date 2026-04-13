import { SectionReveal } from "@/components/SectionReveal";
import { SpectraMap } from "@/components/SpectraMap";

export default function LogoPageA() {
  return (
    <>
      <SectionReveal>
        <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "#5B4A8A" }}>
          Logo System
        </p>
        <h1 className="text-3xl md:text-4xl font-normal tracking-wide mb-2 font-[family-name:var(--font-cormorant)]" style={{ color: "#5B4A8A" }}>
          Identity Marks
        </h1>
        <h2 className="text-xl font-bold text-charcoal mb-4">
          로고 시스템
        </h2>
        <p className="text-sm text-charcoal/70 leading-relaxed mb-12 max-w-2xl">
          4단계 반응형 로고 시스템. 스마트워치(38mm)부터 빌보드까지,
          TikTok 아바타부터 패키징까지 작동한다.
          콤비네이션 마크(심볼+워드마크) 구조.
        </p>
      </SectionReveal>

      {/* Logo Preview — Warm Linen (light) and Deep Iris (dark) */}
      <SectionReveal delay={0.05}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">현재 워드마크</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Light bg — Warm Linen */}
            <div
              className="rounded-2xl p-10 flex flex-col items-center justify-center min-h-[220px] border"
              style={{ backgroundColor: "#EDE8E0", borderColor: "rgba(91,74,138,0.08)" }}
            >
              <div className="flex items-center gap-3">
                <div className="opacity-50">
                  <SpectraMap width={32} height={32} color="#5B4A8A" />
                </div>
                <span className="text-3xl font-semibold tracking-tight text-charcoal font-[family-name:var(--font-outfit)]">
                  pikipixi
                </span>
                <span className="text-xs tracking-widest uppercase font-medium font-[family-name:var(--font-cormorant)]" style={{ color: "#C5A55A" }}>
                  Re:Link
                </span>
              </div>
              <p className="text-[10px] text-charcoal/40 mt-4 font-[family-name:var(--font-cormorant)] italic">
                on Warm Linen
              </p>
            </div>
            {/* Dark bg — Deep Iris */}
            <div className="rounded-2xl p-10 flex flex-col items-center justify-center min-h-[220px]" style={{ backgroundColor: "#5B4A8A" }}>
              <div className="flex items-center gap-3">
                <div className="opacity-50">
                  <SpectraMap width={32} height={32} color="#C5A55A" />
                </div>
                <span className="text-3xl font-semibold tracking-tight text-white font-[family-name:var(--font-outfit)]">
                  pikipixi
                </span>
                <span className="text-xs tracking-widest uppercase font-medium font-[family-name:var(--font-cormorant)]" style={{ color: "#C5A55A" }}>
                  Re:Link
                </span>
              </div>
              <p className="text-[10px] text-white/30 mt-4 font-[family-name:var(--font-cormorant)] italic">
                on Deep Iris
              </p>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* 4-Tier System */}
      <SectionReveal delay={0.1}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-2">4단계 반응형 로고</h2>
          <p className="text-xs font-[family-name:var(--font-cormorant)] italic mb-6" style={{ color: "#5B4A8A" }}>
            Responsive identity from billboard to smartwatch
          </p>
          <div className="space-y-4">
            {[
              {
                tier: "Tier 1: 풀 락업",
                desc: "심볼 + pikipixi + Re:Link",
                usage: "패키징 정면, 상세페이지 히어로, 대형 배너",
                min: "인쇄 40mm \u00B7 디지털 200px",
                preview: (
                  <div className="flex items-center gap-3">
                    <div className="opacity-40">
                      <SpectraMap width={28} height={28} color="#5B4A8A" />
                    </div>
                    <span className="text-xl font-semibold tracking-tight text-charcoal font-[family-name:var(--font-outfit)]">
                      pikipixi
                    </span>
                    <span className="text-[9px] tracking-widest uppercase font-medium font-[family-name:var(--font-cormorant)]" style={{ color: "#C5A55A" }}>
                      Re:Link
                    </span>
                  </div>
                ),
              },
              {
                tier: "Tier 2: 심플 락업",
                desc: "심볼 + pikipixi",
                usage: "SNS 프로필 헤더, 패키징 측면, 이메일 시그니처",
                min: "인쇄 25mm \u00B7 디지털 120px",
                preview: (
                  <div className="flex items-center gap-2">
                    <div className="opacity-40">
                      <SpectraMap width={20} height={20} color="#5B4A8A" />
                    </div>
                    <span className="text-lg font-semibold tracking-tight text-charcoal font-[family-name:var(--font-outfit)]">
                      pikipixi
                    </span>
                  </div>
                ),
              },
              {
                tier: "Tier 3: 심볼 단독",
                desc: "심볼만",
                usage: "앱 아이콘, 인스타 프로필, 왁스 씰, 미니어처",
                min: "인쇄 15mm \u00B7 디지털 48px",
                preview: (
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: "rgba(91,74,138,0.08)" }}
                  >
                    <SpectraMap width={28} height={28} color="#5B4A8A" />
                  </div>
                ),
              },
              {
                tier: "Tier 4: 모노그램",
                desc: "pp 모노그램 또는 심볼 극소화",
                usage: "파비콘(16x16), 스마트워치",
                min: "16px",
                preview: (
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: "#5B4A8A" }}
                  >
                    <span className="text-xs font-bold text-white font-[family-name:var(--font-outfit)]">
                      pp
                    </span>
                  </div>
                ),
              },
            ].map((item) => (
              <div
                key={item.tier}
                className="rounded-2xl p-6 flex flex-col md:flex-row md:items-center gap-6 border"
                style={{ borderColor: "rgba(91,74,138,0.08)", backgroundColor: "rgba(91,74,138,0.02)" }}
              >
                <div className="md:w-48 shrink-0 flex items-center justify-center">
                  {item.preview}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-charcoal mb-1">{item.tier}</p>
                  <p className="text-xs text-charcoal/60 mb-2">{item.desc}</p>
                  <p className="text-xs text-charcoal/40">{item.usage}</p>
                  <p className="text-[10px] font-mono mt-1" style={{ color: "#5B4A8A" }}>최소: {item.min}</p>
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
          <p className="text-xs text-charcoal/60 mb-6">
            {"\u201C"}pikipixi{"\u201D"}의 {"\u2018"}p{"\u2019"} x-height를 기준 단위(X). 로고 사면에 최소 X/2 확보.
          </p>
          <div className="rounded-2xl p-10 flex items-center justify-center border" style={{ borderColor: "rgba(91,74,138,0.08)", backgroundColor: "rgba(91,74,138,0.02)" }}>
            <div className="border-2 border-dashed p-8 rounded-xl relative" style={{ borderColor: "rgba(91,74,138,0.25)" }}>
              <span className="text-2xl font-semibold tracking-tight text-charcoal font-[family-name:var(--font-outfit)]">
                pikipixi
              </span>
              {/* Guide labels */}
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-mono" style={{ color: "#5B4A8A" }}>
                X/2
              </span>
              <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[9px] font-mono" style={{ color: "#5B4A8A" }}>
                X/2
              </span>
              <span className="absolute top-1/2 -left-6 -translate-y-1/2 text-[9px] font-mono -rotate-90" style={{ color: "#5B4A8A" }}>
                X/2
              </span>
              <span className="absolute top-1/2 -right-6 -translate-y-1/2 text-[9px] font-mono rotate-90" style={{ color: "#5B4A8A" }}>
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
          <div className="rounded-2xl p-6 border" style={{ borderColor: "rgba(91,74,138,0.1)", backgroundColor: "rgba(91,74,138,0.03)" }}>
            <p className="text-sm text-charcoal/70 leading-relaxed mb-5">
              분광 파형 곡선이 두 점(과학/감성)을 잇는 아치(Bridge) 형태.
              황금비 기반 설계로 과학적 정체성을 구조에 내재화.
            </p>
            <div className="flex items-center gap-4">
              <div className="rounded-xl p-4 flex-1 text-center" style={{ backgroundColor: "rgba(91,74,138,0.04)" }}>
                <div className="flex justify-center mb-2">
                  <SpectraMap width={120} height={40} color="#5B4A8A" />
                </div>
                <p className="text-[10px] text-charcoal/50 font-[family-name:var(--font-cormorant)] italic">
                  Spectral waveform &rarr; Bridge arch
                </p>
              </div>
              <div className="rounded-xl p-4 flex-1 text-center" style={{ backgroundColor: "rgba(197,165,90,0.06)" }}>
                <div className="flex justify-center mb-2">
                  <SpectraMap width={120} height={40} color="#C5A55A" />
                </div>
                <p className="text-[10px] text-charcoal/50 font-[family-name:var(--font-cormorant)] italic">
                  SpectraMap in Burnished Gold
                </p>
              </div>
            </div>
            <p className="text-[10px] text-charcoal/40 mt-4 font-[family-name:var(--font-cormorant)] italic">
              Pentagram Gush model: spectral data points become generative visual identity
            </p>
          </div>
        </div>
      </SectionReveal>

      {/* Do's & Don'ts — Deep Iris tints, NOT coral/teal */}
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
              <div key={rule} className="flex items-start gap-3 rounded-xl px-4 py-3 border" style={{ borderColor: "rgba(197,165,90,0.12)", backgroundColor: "rgba(197,165,90,0.03)" }}>
                <span className="font-bold text-sm shrink-0" style={{ color: "#9E7F38" }}>&#x2715;</span>
                <span className="text-xs text-charcoal/70">{rule}</span>
              </div>
            ))}
          </div>

          {/* Do's */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              "항상 원본 비율 유지",
              "충분한 클리어 스페이스 확보",
              "단색 배경 위 사용 권장",
              "최소 크기 가이드라인 준수",
            ].map((rule) => (
              <div key={rule} className="flex items-start gap-3 rounded-xl px-4 py-3 border" style={{ borderColor: "rgba(91,74,138,0.12)", backgroundColor: "rgba(91,74,138,0.03)" }}>
                <span className="font-bold text-sm shrink-0" style={{ color: "#5B4A8A" }}>&#x2713;</span>
                <span className="text-xs text-charcoal/70">{rule}</span>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
