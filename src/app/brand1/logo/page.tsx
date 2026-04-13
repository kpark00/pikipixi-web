import { SectionReveal } from "@/components/SectionReveal";
import { SpectraMap } from "@/components/SpectraMap";

export default function LogoPageA() {
  return (
    <>
      <SectionReveal>
        <p className="text-xs tracking-[0.3em] uppercase text-iris mb-4">
          Logo System
        </p>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-charcoal mb-2">
          로고 시스템
        </h1>
        <p className="text-sm text-slate leading-relaxed mb-12 max-w-2xl">
          4단계 반응형 로고 시스템. 스마트워치(38mm)부터 빌보드까지,
          TikTok 아바타부터 패키징까지 작동한다.
          콤비네이션 마크(심볼+워드마크) 구조.
        </p>
      </SectionReveal>

      {/* Logo Preview */}
      <SectionReveal delay={0.05}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">현재 워드마크</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Light bg — Warm Linen */}
            <div
              className="rounded-2xl p-10 flex flex-col items-center justify-center min-h-[200px]"
              style={{ backgroundColor: "#F5F0E8" }}
            >
              <div className="flex items-center gap-3">
                <div className="opacity-40">
                  <SpectraMap width={32} height={32} color="#5B4A8A" />
                </div>
                <span className="text-3xl font-semibold tracking-tight text-charcoal font-[family-name:var(--font-outfit)]">
                  pikipixi
                </span>
                <span className="text-xs tracking-widest uppercase font-medium" style={{ color: "#C5A55A" }}>
                  Re:Link
                </span>
              </div>
              <p className="text-[10px] text-slate mt-4">Warm Linen background</p>
            </div>
            {/* Dark bg */}
            <div className="bg-charcoal rounded-2xl p-10 flex flex-col items-center justify-center min-h-[200px]">
              <div className="flex items-center gap-3">
                <div className="opacity-40">
                  <SpectraMap width={32} height={32} color="#C5A55A" />
                </div>
                <span className="text-3xl font-semibold tracking-tight text-white font-[family-name:var(--font-outfit)]">
                  pikipixi
                </span>
                <span className="text-xs tracking-widest uppercase font-medium" style={{ color: "#C5A55A" }}>
                  Re:Link
                </span>
              </div>
              <p className="text-[10px] text-white/30 mt-4">Dark background</p>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* 4-Tier System */}
      <SectionReveal delay={0.1}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">4단계 반응형 로고</h2>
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
                    <span className="text-[9px] tracking-widest uppercase font-medium" style={{ color: "#C5A55A" }}>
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
                    style={{ backgroundColor: "rgba(91,74,138,0.1)" }}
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
                className="rounded-2xl p-6 flex flex-col md:flex-row md:items-center gap-6"
                style={{ backgroundColor: "#F5F0E8" }}
              >
                <div className="md:w-48 shrink-0 flex items-center justify-center">
                  {item.preview}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-charcoal mb-1">{item.tier}</p>
                  <p className="text-xs text-slate mb-2">{item.desc}</p>
                  <p className="text-xs text-charcoal/60">{item.usage}</p>
                  <p className="text-[10px] font-mono text-iris mt-1">최소: {item.min}</p>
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
          <div className="rounded-2xl p-10 flex items-center justify-center" style={{ backgroundColor: "#F5F0E8" }}>
            <div className="border-2 border-dashed p-8 rounded-xl relative" style={{ borderColor: "rgba(91,74,138,0.3)" }}>
              <span className="text-2xl font-semibold tracking-tight text-charcoal font-[family-name:var(--font-outfit)]">
                pikipixi
              </span>
              {/* Guide labels */}
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] text-iris font-mono">
                X/2
              </span>
              <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[9px] text-iris font-mono">
                X/2
              </span>
              <span className="absolute top-1/2 -left-6 -translate-y-1/2 text-[9px] text-iris font-mono -rotate-90">
                X/2
              </span>
              <span className="absolute top-1/2 -right-6 -translate-y-1/2 text-[9px] text-iris font-mono rotate-90">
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
          <div className="rounded-2xl p-6" style={{ backgroundColor: "#F5F0E8" }}>
            <p className="text-sm text-charcoal leading-relaxed mb-4">
              분광 파형 곡선이 두 점(과학/감성)을 잇는 아치(Bridge) 형태.
              황금비 기반 설계로 과학적 정체성을 구조에 내재화.
            </p>
            <div className="flex items-center gap-4">
              <div className="bg-white/80 rounded-xl p-4 flex-1 text-center">
                <div className="flex justify-center mb-2">
                  <SpectraMap width={120} height={40} color="#5B4A8A" />
                </div>
                <p className="text-[10px] text-slate">분광 파형 → 아치(Bridge) 형태</p>
              </div>
              <div className="bg-white/80 rounded-xl p-4 flex-1 text-center">
                <div className="flex justify-center mb-2">
                  <SpectraMap width={120} height={40} color="#C5A55A" />
                </div>
                <p className="text-[10px] text-slate">제품별 고유 패턴 생성</p>
              </div>
            </div>
            <p className="text-[10px] text-slate/60 mt-3">
              Pentagram Gush 모델: 분광 데이터 포인트를 제너레이티브 비주얼 시스템으로 전환
            </p>
          </div>
        </div>
      </SectionReveal>

      {/* Do's & Don'ts */}
      <SectionReveal delay={0.25}>
        <div className="mb-12">
          <h2 className="text-lg font-bold text-charcoal mb-6">Do&apos;s &amp; Don&apos;ts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Don'ts */}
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
              <div key={rule} className="flex items-start gap-3 rounded-xl px-4 py-3" style={{ backgroundColor: "rgba(197,165,90,0.05)" }}>
                <span className="font-bold text-sm shrink-0" style={{ color: "#9E7F38" }}>&#x2715;</span>
                <span className="text-xs text-charcoal">{rule}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {[
              "항상 원본 비율 유지",
              "충분한 클리어 스페이스 확보",
              "단색 배경 위 사용 권장",
              "최소 크기 가이드라인 준수",
            ].map((rule) => (
              <div key={rule} className="flex items-start gap-3 bg-iris/5 rounded-xl px-4 py-3">
                <span className="text-iris font-bold text-sm shrink-0">&#x2713;</span>
                <span className="text-xs text-charcoal">{rule}</span>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
