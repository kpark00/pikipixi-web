import { SectionReveal } from "@/components/SectionReveal";
import { ColorSwatch } from "@/components/brand/ColorSwatch";

export default function ColorsPage() {
  return (
    <>
      <SectionReveal>
        <p className="text-xs tracking-[0.3em] uppercase text-[#D4A843] mb-4">
          Color System
        </p>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-charcoal mb-2">
          컬러 시스템
        </h1>
        <p className="text-sm text-slate leading-relaxed mb-4 max-w-2xl">
          LAB 색공간에서 먼저 정의하고 Pantone/CMYK/RGB/HEX로 파생한다.
          PiQuant의 분광 센서가 LAB 값을 측정하여 품질을 관리하듯,
          브랜드 컬러도 과학적 정밀성으로 운영한다.
        </p>
        <p className="text-xs text-[#D4A843] font-[family-name:var(--font-cormorant)] italic mb-12">
          각 컬러를 클릭하면 값이 클립보드에 복사됩니다.
        </p>
      </SectionReveal>

      {/* 60-30-10 Ratio Visualization */}
      <SectionReveal delay={0.05}>
        <div className="mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-charcoal/40 mb-4">
            60-30-10 Rule
          </p>
          <div className="flex h-16 rounded-2xl overflow-hidden">
            <div className="flex-[6] bg-[#FAF5EF] flex items-center justify-center">
              <span className="text-xs font-medium text-charcoal/40">60% Ivory Cream</span>
            </div>
            <div className="flex-[3] flex items-center justify-center" style={{ backgroundColor: "#1B2838" }}>
              <span className="text-xs font-medium text-white">30% Midnight Navy</span>
            </div>
            <div className="flex-[1] bg-[#D4A843] flex items-center justify-center">
              <span className="text-[10px] font-medium text-white">10%</span>
            </div>
          </div>
          <p className="text-xs text-slate mt-2">
            도미넌트(배경/여백) · 프라이머리(패키징/핵심 그래픽) · 악센트(호일/CTA/기술 배지)
          </p>
        </div>
      </SectionReveal>

      {/* Primary Palette */}
      <SectionReveal delay={0.1}>
        <div className="mb-12">
          <h2 className="text-lg font-bold text-charcoal mb-6">프라이머리 팔레트</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ColorSwatch
              name="아이보리 크림"
              nameEn="Ivory Cream"
              hex="#FAF5EF"
              lab="L:97 a:1 b:4"
              pantone="7527 C"
              oklch="oklch(0.98 0.01 80)"
              role="도미넌트 (60%) — 배경, 여백, 상세페이지"
              ratio="60%"
              wcag="배경색"
              large
            />
            <ColorSwatch
              name="미드나잇 네이비"
              nameEn="Midnight Navy"
              hex="#1B2838"
              lab="L:18 a:2 b:-15"
              pantone="533 C"
              oklch="oklch(0.22 0.04 260)"
              role="프라이머리 (30%) — 패키징 본체, 박스, 핵심 그래픽"
              ratio="30%"
              wcag="AAA (on Ivory Cream 14.7:1)"
            />
            <ColorSwatch
              name="트랜스뮤트 골드"
              nameEn="Transmute Gold"
              hex="#D4A843"
              lab="L:73 a:5 b:40"
              pantone="7405 C"
              oklch="oklch(0.78 0.12 85)"
              role="악센트 (10%) — 호일 인쇄, CTA, 기술 배지"
              ratio="10%"
              wcag="대형 텍스트 AA (on Ivory Cream 3.1:1)"
            />
          </div>
        </div>
      </SectionReveal>

      {/* Support Colors */}
      <SectionReveal delay={0.15}>
        <div className="mb-12">
          <h2 className="text-lg font-bold text-charcoal mb-6">서포트 & 스페셜</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ColorSwatch
              name="소프트 그레이"
              nameEn="Soft Grey"
              hex="#9CA3AF"
              lab="L:70 a:0 b:-2"
              pantone="Cool Gray 5 C"
              oklch="oklch(0.72 0.01 250)"
              role="데이터 텍스트, 보조 정보"
              ratio=""
            />
            <ColorSwatch
              name="엘릭서 앰버"
              nameEn="Elixir Amber"
              hex="#E8C07A"
              lab="L:82 a:5 b:30"
              oklch="oklch(0.84 0.10 80)"
              role="제형 색감, 배경 그라디언트"
              ratio=""
            />
            <ColorSwatch
              name="차콜"
              nameEn="Charcoal"
              hex="#374151"
              lab="L:28 a:0 b:-2"
              pantone="Black 7 C"
              oklch="oklch(0.35 0.01 260)"
              role="본문 텍스트 (라이트 배경)"
              ratio=""
              wcag="AAA (on Ivory Cream 11.5:1)"
            />
            <ColorSwatch
              name="슬레이트"
              nameEn="Slate"
              hex="#6B7280"
              lab="L:52 a:0 b:-3"
              pantone="Cool Gray 9 C"
              oklch="oklch(0.55 0.01 250)"
              role="보조 텍스트, 메타 정보"
              ratio=""
            />
          </div>
        </div>
      </SectionReveal>

      {/* Special: Prism Spectrum */}
      <SectionReveal delay={0.2}>
        <div className="mb-12">
          <h2 className="text-lg font-bold text-charcoal mb-6">스페셜: 프리즘 스펙트럼</h2>
          <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
            <div className="h-24 w-full bg-gradient-to-r from-red-400 via-yellow-300 via-green-400 via-cyan-400 via-blue-500 to-violet-500 opacity-60" />
            <div className="p-6">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-sm font-bold text-white">프리즘 스펙트럼</span>
                <span className="text-xs text-white/50">Prism Spectrum</span>
                <span className="text-[9px] font-medium text-[#D4A843] bg-[#D4A843]/10 px-1.5 py-0.5 rounded">
                  SPECIAL
                </span>
              </div>
              <p className="text-xs text-white/60 leading-relaxed mb-3">
                홀로그래픽 포일로 구현하는 이리데선트 스펙트럼. 단일 색상이 아닌 구조색 — 각도에 따라 변하는 빛의 분산.
                박스 내부 라미네이션, 씰, 한정판 패키징에 사용.
              </p>
              <div className="flex gap-3 text-[10px] text-white/40">
                <span>Pantone Metallic Series</span>
                <span>|</span>
                <span>홀로그래픽 포일 인쇄</span>
                <span>|</span>
                <span>이리데선트 라미네이션</span>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Extended Palette */}
      <SectionReveal delay={0.25}>
        <div className="mb-12">
          <h2 className="text-lg font-bold text-charcoal mb-6">확장 팔레트</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: "Navy Light", hex: "#2A3D54" },
              { name: "Navy Muted", hex: "#3D5068" },
              { name: "Gold Light", hex: "#E2BE66" },
              { name: "Gold Dark", hex: "#B08A2E" },
              { name: "Amber Light", hex: "#F0D49A" },
              { name: "Cream Deep", hex: "#F0E8D8" },
            ].map((c) => (
              <div key={c.hex} className="group">
                <div
                  className="rounded-xl aspect-square mb-2 cursor-pointer hover:shadow-md transition-shadow"
                  style={{ backgroundColor: c.hex }}
                />
                <p className="text-[10px] font-mono text-slate">{c.hex}</p>
                <p className="text-[10px] text-charcoal">{c.name}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* WCAG Contrast Grid */}
      <SectionReveal delay={0.3}>
        <div className="mb-12">
          <h2 className="text-lg font-bold text-charcoal mb-4">WCAG 2.1 AA 대비 기준</h2>
          <p className="text-xs text-slate mb-6">
            일반 텍스트 4.5:1 이상, 대형 텍스트(18pt+) 3:1 이상, UI 요소 3:1 이상
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 pr-4 text-charcoal/40 font-medium">조합</th>
                  <th className="text-left py-2 pr-4 text-charcoal/40 font-medium">대비</th>
                  <th className="text-left py-2 pr-4 text-charcoal/40 font-medium">일반 텍스트</th>
                  <th className="text-left py-2 text-charcoal/40 font-medium">대형 텍스트</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { combo: "Midnight Navy on Ivory Cream", ratio: "14.7:1", normal: "AAA", large: "AAA" },
                  { combo: "Charcoal on Ivory Cream", ratio: "11.5:1", normal: "AAA", large: "AAA" },
                  { combo: "Ivory Cream on Midnight Navy", ratio: "14.7:1", normal: "AAA", large: "AAA" },
                  { combo: "Transmute Gold on Midnight Navy", ratio: "7.3:1", normal: "AA", large: "AAA" },
                  { combo: "Transmute Gold on Ivory Cream", ratio: "3.1:1", normal: "Fail", large: "AA" },
                  { combo: "Elixir Amber on Midnight Navy", ratio: "9.1:1", normal: "AAA", large: "AAA" },
                  { combo: "Soft Grey on Ivory Cream", ratio: "3.0:1", normal: "Fail", large: "AA" },
                  { combo: "Soft Grey on Midnight Navy", ratio: "4.9:1", normal: "AA", large: "AAA" },
                ].map((row) => (
                  <tr key={row.combo} className="border-b border-gray-100">
                    <td className="py-2 pr-4 text-charcoal">{row.combo}</td>
                    <td className="py-2 pr-4 font-mono">{row.ratio}</td>
                    <td className="py-2 pr-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        row.normal.includes("AA") ? "bg-[#D4A843]/10 text-[#B08A2E]" : "bg-red-50 text-red-500"
                      }`}>
                        {row.normal}
                      </span>
                    </td>
                    <td className="py-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        row.large.includes("AA") ? "bg-[#D4A843]/10 text-[#B08A2E]" : "bg-red-50 text-red-500"
                      }`}>
                        {row.large}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SectionReveal>

      {/* Holographic / Metallic Note */}
      <SectionReveal delay={0.35}>
        <div className="rounded-2xl p-6" style={{ backgroundColor: "#FAF5EF" }}>
          <h2 className="text-lg font-bold text-charcoal mb-4">메탈릭 & 홀로그래픽 인쇄 노트</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-bold text-charcoal mb-2">호일 스탬핑</p>
              <p className="text-xs text-slate leading-relaxed">
                트랜스뮤트 골드(#D4A843)는 인쇄 시 메탈릭 골드 호일로 구현.
                디지털에서는 HEX 값을, 인쇄에서는 Pantone 7405 C + 골드 호일을 병용한다.
                Midnight Navy 위 골드 호일은 최대 럭셔리 효과.
              </p>
            </div>
            <div>
              <p className="text-xs font-bold text-charcoal mb-2">이리데선트 라미네이션</p>
              <p className="text-xs text-slate leading-relaxed">
                프리즘 스펙트럼은 CMYK로 재현 불가. 홀로그래픽 포일 라미네이션으로만 구현.
                박스 내부에 전면 적용하여 언박싱 시 빛의 분산 효과를 체험.
                인쇄 업체와 사전 테스트 필수.
              </p>
            </div>
          </div>
          <p className="text-xs text-[#D4A843] font-[family-name:var(--font-cormorant)] italic mt-4">
            어둠(Midnight Navy) 위 빛(Transmute Gold) = 연금술적 변환. 가장 비용이 높지만 가장 강한 인상.
          </p>
        </div>
      </SectionReveal>
    </>
  );
}
