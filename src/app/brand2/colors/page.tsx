import { SectionReveal } from "@/components/SectionReveal";
import { ColorSwatch } from "@/components/brand/ColorSwatch";

export default function ColorsPage() {
  return (
    <>
      <SectionReveal>
        <p className="text-xs tracking-[0.3em] uppercase text-teal mb-4">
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
          <div className="flex h-20 rounded-2xl overflow-hidden shadow-sm">
            <div className="flex-[6] bg-white border border-gray-200 flex flex-col items-center justify-center">
              <span className="text-sm font-bold text-charcoal/30">60%</span>
              <span className="text-[10px] text-charcoal/20">Pure White</span>
            </div>
            <div className="flex-[3] bg-gradient-to-b from-coral to-coral-dark flex flex-col items-center justify-center">
              <span className="text-sm font-bold text-white">30%</span>
              <span className="text-[10px] text-white/70">Soft Coral</span>
            </div>
            <div className="flex-[1] bg-gradient-to-b from-teal to-teal-dark flex flex-col items-center justify-center">
              <span className="text-[10px] font-bold text-white">10%</span>
            </div>
          </div>
          <div className="flex justify-between mt-2 text-[10px] text-slate">
            <span>도미넌트 (배경, 여백) — 아침 빛이 가득한 연구실</span>
            <span>프라이머리 (따뜻함)</span>
            <span>악센트</span>
          </div>
        </div>
      </SectionReveal>

      {/* Phase Transition Gradient */}
      <SectionReveal delay={0.07}>
        <div className="mb-12">
          <h2 className="text-lg font-bold text-charcoal mb-4">상전이 그라디언트</h2>
          <p className="text-xs text-slate mb-4 max-w-xl">
            코랄(따뜻한 감성)에서 틸(차가운 과학)로의 전이.
            {"\u201C"}Bridge{"\u201D"} 컨셉의 시각적 번역이자, 에센스(액체)에서 미스트(기체)로의 상전이 표현.
          </p>
          <div className="space-y-3">
            {/* Main gradient */}
            <div>
              <div className="h-12 rounded-xl bg-gradient-to-r from-coral via-coral-light to-teal shadow-inner" />
              <div className="flex justify-between mt-1 text-[10px] font-mono text-slate">
                <span>Coral #E8967A</span>
                <span className="text-charcoal/30">Sensory ---- Science</span>
                <span>Teal #3B9C94</span>
              </div>
            </div>
            {/* Variations */}
            <div className="grid grid-cols-3 gap-3">
              <div>
                <div className="h-8 rounded-lg bg-gradient-to-r from-coral to-teal" />
                <p className="text-[10px] text-slate mt-1">Direct transition</p>
              </div>
              <div>
                <div className="h-8 rounded-lg bg-gradient-to-r from-coral via-morning to-teal" />
                <p className="text-[10px] text-slate mt-1">Via Morning Light</p>
              </div>
              <div>
                <div className="h-8 rounded-lg bg-gradient-to-r from-coral-light via-white to-teal-light" />
                <p className="text-[10px] text-slate mt-1">Soft variant</p>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Primary Palette */}
      <SectionReveal delay={0.1}>
        <div className="mb-12">
          <h2 className="text-lg font-bold text-charcoal mb-6">프라이머리 팔레트</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ColorSwatch
              name="퓨어 화이트"
              nameEn="Pure White"
              hex="#FFFFFF"
              lab="L:100 a:0 b:0"
              oklch="oklch(1.0 0 0)"
              role="도미넌트 (60%) — 배경, 여백. Cloud Dancer 정합"
              ratio="60%"
              wcag="배경색"
              large
            />
            <ColorSwatch
              name="소프트 코랄"
              nameEn="Soft Coral"
              hex="#E8967A"
              lab="L:70 a:22 b:18"
              pantone="2339 C"
              oklch="oklch(0.75 0.10 45)"
              role="프라이머리 (30%) — 캡, 핵심 그래픽, 헤드라인"
              ratio="30%"
              wcag="대형 텍스트 AA (on White 3.2:1)"
            />
            <ColorSwatch
              name="프리즘 틸"
              nameEn="Prism Teal"
              hex="#3B9C94"
              lab="L:55 a:-25 b:-10"
              pantone="7473 C"
              oklch="oklch(0.62 0.10 175)"
              role="악센트 (10%) — CTA, 과학 콘텐츠. Transformative Teal"
              ratio="10%"
              wcag="대형 텍스트 AA (on White 3.8:1)"
            />
          </div>
        </div>
      </SectionReveal>

      {/* Opacity Usage */}
      <SectionReveal delay={0.12}>
        <div className="mb-12">
          <h2 className="text-lg font-bold text-charcoal mb-4">투명도 활용</h2>
          <p className="text-xs text-slate mb-6 max-w-xl">
            투명성은 pikipixi의 핵심 철학. 컬러도 투명도를 통해 빛을 통과시킨다.
            배경, 카드, 칩 등에 다양한 투명도로 깊이를 만든다.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Coral Opacity Scale */}
            <div>
              <p className="text-xs font-bold text-charcoal mb-3">Soft Coral 투명도 스케일</p>
              <div className="space-y-1.5">
                {[
                  { opacity: "100%", cls: "bg-coral", text: "text-white" },
                  { opacity: "60%", cls: "bg-coral/60", text: "text-white" },
                  { opacity: "30%", cls: "bg-coral/30", text: "text-charcoal" },
                  { opacity: "20%", cls: "bg-coral/20", text: "text-charcoal" },
                  { opacity: "10%", cls: "bg-coral/10", text: "text-charcoal" },
                  { opacity: "5%", cls: "bg-coral/5", text: "text-charcoal" },
                ].map((item) => (
                  <div
                    key={item.opacity}
                    className={`${item.cls} ${item.text} rounded-lg px-4 py-2 flex justify-between items-center`}
                  >
                    <span className="text-xs font-medium">{item.opacity}</span>
                    <span className="text-[10px] font-mono opacity-60">coral/{item.opacity.replace("%", "")}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Teal Opacity Scale */}
            <div>
              <p className="text-xs font-bold text-charcoal mb-3">Prism Teal 투명도 스케일</p>
              <div className="space-y-1.5">
                {[
                  { opacity: "100%", cls: "bg-teal", text: "text-white" },
                  { opacity: "60%", cls: "bg-teal/60", text: "text-white" },
                  { opacity: "30%", cls: "bg-teal/30", text: "text-charcoal" },
                  { opacity: "20%", cls: "bg-teal/20", text: "text-charcoal" },
                  { opacity: "10%", cls: "bg-teal/10", text: "text-charcoal" },
                  { opacity: "5%", cls: "bg-teal/5", text: "text-charcoal" },
                ].map((item) => (
                  <div
                    key={item.opacity}
                    className={`${item.cls} ${item.text} rounded-lg px-4 py-2 flex justify-between items-center`}
                  >
                    <span className="text-xs font-medium">{item.opacity}</span>
                    <span className="text-[10px] font-mono opacity-60">teal/{item.opacity.replace("%", "")}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Support Colors */}
      <SectionReveal delay={0.15}>
        <div className="mb-12">
          <h2 className="text-lg font-bold text-charcoal mb-6">서포트 & 하이라이트</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ColorSwatch
              name="차콜"
              nameEn="Charcoal"
              hex="#374151"
              lab="L:28 a:0 b:-2"
              pantone="Black 7 C"
              oklch="oklch(0.35 0.01 260)"
              role="텍스트, 데이터"
              ratio=""
              wcag="AAA (on White 12.6:1)"
            />
            <ColorSwatch
              name="모닝 라이트"
              nameEn="Morning Light"
              hex="#FEF3E2"
              lab="L:96 a:3 b:8"
              oklch="oklch(0.97 0.03 80)"
              role="배경 그라디언트, 연구실의 아침 빛"
              ratio=""
            />
            <ColorSwatch
              name="딥 아이리스"
              nameEn="Deep Iris"
              hex="#5B4A8A"
              lab="L:38 a:22 b:-35"
              pantone="2685 C"
              oklch="oklch(0.40 0.12 290)"
              role="과학 악센트 — 논문 인용, SEM 배경"
              ratio=""
              wcag="AA (on White 7.0:1)"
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

      {/* Extended Palette */}
      <SectionReveal delay={0.2}>
        <div className="mb-12">
          <h2 className="text-lg font-bold text-charcoal mb-6">확장 팔레트</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: "Coral Light", hex: "#F2B8A4" },
              { name: "Coral Dark", hex: "#D47A5E" },
              { name: "Teal Light", hex: "#5BB8B0" },
              { name: "Teal Dark", hex: "#2A7A73" },
              { name: "Iris Light", hex: "#7B6AAA" },
              { name: "Charcoal Light", hex: "#4B5563" },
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
                  { combo: "Charcoal on White", ratio: "12.6:1", normal: "AAA", large: "AAA" },
                  { combo: "Deep Iris on White", ratio: "7.0:1", normal: "AA", large: "AAA" },
                  { combo: "Prism Teal on White", ratio: "3.8:1", normal: "Fail", large: "AA" },
                  { combo: "Soft Coral on White", ratio: "3.2:1", normal: "Fail", large: "AA" },
                  { combo: "Charcoal on Morning Light", ratio: "11.2:1", normal: "AAA", large: "AAA" },
                  { combo: "White on Charcoal", ratio: "12.6:1", normal: "AAA", large: "AAA" },
                  { combo: "Teal on Charcoal", ratio: "3.3:1", normal: "Fail", large: "AA" },
                ].map((row) => (
                  <tr key={row.combo} className="border-b border-gray-100">
                    <td className="py-2 pr-4 text-charcoal">{row.combo}</td>
                    <td className="py-2 pr-4 font-mono">{row.ratio}</td>
                    <td className="py-2 pr-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        row.normal.includes("AA") ? "bg-teal/10 text-teal" : "bg-coral/10 text-coral-dark"
                      }`}>
                        {row.normal}
                      </span>
                    </td>
                    <td className="py-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        row.large.includes("AA") ? "bg-teal/10 text-teal" : "bg-coral/10 text-coral-dark"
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
        <div className="bg-morning/60 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-charcoal mb-4">2026 트렌드 컬러 정합</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex gap-4 items-start bg-white/70 rounded-xl p-4">
              <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 shrink-0" />
              <div>
                <p className="text-sm font-medium text-charcoal">Pantone Cloud Dancer (11-4201)</p>
                <p className="text-xs text-slate">Pure White (60%)가 {"\u201C"}차가움 없는 명료함{"\u201D"}을 구현</p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-white/70 rounded-xl p-4">
              <div className="w-12 h-12 rounded-xl bg-teal shrink-0" />
              <div>
                <p className="text-sm font-medium text-charcoal">WGSN Transformative Teal</p>
                <p className="text-xs text-slate">Prism Teal (10%)로 {"\u201C"}변화와 회복력{"\u201D"}을 직접 반영</p>
              </div>
            </div>
          </div>
          <p className="text-xs text-iris font-[family-name:var(--font-cormorant)] italic mt-4">
            코랄(따뜻한 감성) + 틸(차가운 과학) = 보색 긴장감. 시각적 Bridge.
          </p>
        </div>
      </SectionReveal>
    </>
  );
}
