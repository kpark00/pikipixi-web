import { SectionReveal } from "@/components/SectionReveal";
import { ColorSwatch } from "@/components/brand/ColorSwatch";

export default function ColorsPageA() {
  return (
    <>
      <SectionReveal>
        <p className="text-xs tracking-[0.3em] uppercase text-iris mb-4">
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
        <p className="text-xs text-iris font-[family-name:var(--font-cormorant)] italic mb-12">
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
            <div
              className="flex-[6] flex items-center justify-center"
              style={{ backgroundColor: "#F5F0E8" }}
            >
              <span className="text-xs font-medium text-charcoal/60">60% Warm Linen</span>
            </div>
            <div
              className="flex-[3] flex items-center justify-center"
              style={{ backgroundColor: "#5B4A8A" }}
            >
              <span className="text-xs font-medium text-white">30% Deep Iris</span>
            </div>
            <div
              className="flex-[1] flex items-center justify-center"
              style={{ backgroundColor: "#C5A55A" }}
            >
              <span className="text-[10px] font-medium text-white">10%</span>
            </div>
          </div>
          <p className="text-xs text-slate mt-2">
            도미넌트(배경/여백) · 프라이머리(브랜드 퍼스낼리티) · 악센트(CTA/하이라이트)
          </p>
        </div>
      </SectionReveal>

      {/* Primary Palette */}
      <SectionReveal delay={0.1}>
        <div className="mb-12">
          <h2 className="text-lg font-bold text-charcoal mb-6">프라이머리 팔레트</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ColorSwatch
              name="웜 리넨"
              nameEn="Warm Linen"
              hex="#F5F0E8"
              lab="L:95 a:1 b:5"
              pantone="7527 C"
              oklch="oklch(0.96 0.015 80)"
              role="도미넌트 (60%) — 배경, 여백, 박스. Cloud Dancer 정합"
              ratio="60%"
              wcag="배경색"
              large
            />
            <ColorSwatch
              name="딥 아이리스"
              nameEn="Deep Iris"
              hex="#5B4A8A"
              lab="L:38 a:22 b:-35"
              pantone="2685 C"
              oklch="oklch(0.40 0.12 290)"
              role="프라이머리 (30%) — 로고, 핵심 헤드라인, 라벨 주조색"
              ratio="30%"
              wcag="일반 텍스트 AA (on Warm Linen 6.8:1)"
            />
            <ColorSwatch
              name="번니시드 골드"
              nameEn="Burnished Gold"
              hex="#C5A55A"
              lab="L:72 a:3 b:35"
              pantone="7405 C"
              oklch="oklch(0.76 0.10 85)"
              role="악센트 (10%) — CTA, 기술 배지, 골드 인쇄"
              ratio="10%"
              wcag="대형 텍스트 AA (on Warm Linen 3.1:1)"
            />
          </div>
        </div>
      </SectionReveal>

      {/* Support Colors */}
      <SectionReveal delay={0.15}>
        <div className="mb-12">
          <h2 className="text-lg font-bold text-charcoal mb-6">서포트 & 하이라이트</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ColorSwatch
              name="슬레이트 그레이"
              nameEn="Slate Grey"
              hex="#6B7280"
              lab="L:52 a:0 b:-3"
              pantone="Cool Gray 9 C"
              oklch="oklch(0.55 0.01 250)"
              role="데이터 텍스트, 보조 정보"
              ratio=""
              wcag="AA (on Warm Linen 4.8:1)"
            />
            <ColorSwatch
              name="글래스 클리어"
              nameEn="Glass Clear"
              hex="#E8EDF5"
              lab="L:94 a:-1 b:-3"
              oklch="oklch(0.95 0.01 260)"
              role="투명 배경, 오팔레선스 표현"
              ratio=""
            />
            <ColorSwatch
              name="차콜"
              nameEn="Charcoal"
              hex="#374151"
              lab="L:28 a:0 b:-2"
              pantone="Black 7 C"
              oklch="oklch(0.35 0.01 260)"
              role="본문 텍스트, 다크 배경"
              ratio=""
              wcag="AAA (on Warm Linen 10.6:1)"
            />
            <ColorSwatch
              name="소프트 코랄"
              nameEn="Soft Coral"
              hex="#E8967A"
              lab="L:70 a:22 b:18"
              pantone="2339 C"
              oklch="oklch(0.75 0.10 45)"
              role="B 옵션 교차 참조, 워밍 포인트"
              ratio=""
            />
          </div>
        </div>
      </SectionReveal>

      {/* Extended Palette */}
      <SectionReveal delay={0.2}>
        <div className="mb-12">
          <h2 className="text-lg font-bold text-charcoal mb-6">확장 팔레트</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: "Iris Light", hex: "#7B6AAA" },
              { name: "Iris Deep", hex: "#3D3066" },
              { name: "Gold Light", hex: "#D4BC7E" },
              { name: "Gold Dark", hex: "#9E7F38" },
              { name: "Linen Warm", hex: "#FAF5EF" },
              { name: "Linen Cool", hex: "#EDE8E0" },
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
      <SectionReveal delay={0.25}>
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
                  { combo: "Deep Iris on Warm Linen", ratio: "6.8:1", normal: "AA", large: "AAA" },
                  { combo: "Charcoal on Warm Linen", ratio: "10.6:1", normal: "AAA", large: "AAA" },
                  { combo: "Burnished Gold on Warm Linen", ratio: "3.1:1", normal: "Fail", large: "AA" },
                  { combo: "Slate Grey on Warm Linen", ratio: "4.8:1", normal: "AA", large: "AAA" },
                  { combo: "Deep Iris on White", ratio: "7.0:1", normal: "AA", large: "AAA" },
                  { combo: "White on Deep Iris", ratio: "7.0:1", normal: "AA", large: "AAA" },
                  { combo: "Burnished Gold on Deep Iris", ratio: "2.2:1", normal: "Fail", large: "Fail" },
                ].map((row) => (
                  <tr key={row.combo} className="border-b border-gray-100">
                    <td className="py-2 pr-4 text-charcoal">{row.combo}</td>
                    <td className="py-2 pr-4 font-mono">{row.ratio}</td>
                    <td className="py-2 pr-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        row.normal.includes("AA") ? "bg-iris/10 text-iris" : "bg-coral/10 text-coral-dark"
                      }`}>
                        {row.normal}
                      </span>
                    </td>
                    <td className="py-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        row.large.includes("AA") ? "bg-iris/10 text-iris" : "bg-coral/10 text-coral-dark"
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

      {/* 2026 Trend Alignment */}
      <SectionReveal delay={0.3}>
        <div className="bg-gray-50 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-charcoal mb-4">2026 트렌드 컬러 정합</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex gap-4 items-start">
              <div
                className="w-12 h-12 rounded-xl shrink-0 border border-gray-200"
                style={{ backgroundColor: "#F5F0E8" }}
              />
              <div>
                <p className="text-sm font-medium text-charcoal">Pantone Cloud Dancer (11-4201)</p>
                <p className="text-xs text-slate">Warm Linen (60%)이 {"\u201C"}차가움 없는 명료함{"\u201D"}을 구현</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div
                className="w-12 h-12 rounded-xl shrink-0"
                style={{ backgroundColor: "#C5A55A" }}
              />
              <div>
                <p className="text-sm font-medium text-charcoal">Burnished Gold Accent</p>
                <p className="text-xs text-slate">골드 악센트가 학술적 권위와 프리미엄을 동시에 전달</p>
              </div>
            </div>
          </div>
          <p className="text-xs text-iris font-[family-name:var(--font-cormorant)] italic mt-4">
            아이리스(지적 깊이) + 골드(정제된 가치) = 학술적 럭셔리. 시각적 Bridge.
          </p>
        </div>
      </SectionReveal>
    </>
  );
}
