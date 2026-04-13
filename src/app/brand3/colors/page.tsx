import { SectionReveal } from "@/components/SectionReveal";
import { ColorSwatch } from "@/components/brand/ColorSwatch";

export default function ColorsPage() {
  return (
    <>
      {/* Hero — dark themed header */}
      <SectionReveal>
        <div className="relative -mx-6 md:-mx-10 -mt-8 mb-12 rounded-b-3xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
          <div className="px-8 md:px-14 py-12">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#D4A843]/50 mb-4 font-mono">
              Color System
            </p>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-3 font-[family-name:var(--font-cormorant)]">
              컬러 <span className="text-[#D4A843]">시스템</span>
            </h1>
            <p className="text-sm text-white/40 leading-relaxed max-w-2xl mb-2">
              LAB 색공간에서 먼저 정의하고 Pantone/CMYK/RGB/HEX로 파생한다.
              PiQuant의 분광 센서가 LAB 값을 측정하여 품질을 관리하듯,
              브랜드 컬러도 과학적 정밀성으로 운영한다.
            </p>
            <p className="text-xs text-[#D4A843]/40 font-[family-name:var(--font-cormorant)] italic">
              각 컬러를 클릭하면 값이 클립보드에 복사됩니다.
            </p>
          </div>
          <div className="h-[2px] bg-gradient-to-r from-transparent via-[#D4A843]/40 to-transparent" />
        </div>
      </SectionReveal>

      {/* 60-30-10 Ratio Visualization */}
      <SectionReveal delay={0.05}>
        <div className="mb-14">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#D4A843]/50 mb-4 font-mono">
            60-30-10 Rule
          </p>
          <div className="flex h-20 rounded-2xl overflow-hidden shadow-lg">
            <div className="flex-[6] bg-[#FAF5EF] flex items-center justify-center">
              <div className="text-center">
                <span className="text-sm font-bold text-charcoal/30">60%</span>
                <p className="text-[10px] text-charcoal/20">Ivory Cream</p>
              </div>
            </div>
            <div className="flex-[3] flex items-center justify-center" style={{ backgroundColor: "#1B2838" }}>
              <div className="text-center">
                <span className="text-sm font-bold text-white/50">30%</span>
                <p className="text-[10px] text-white/30">Midnight Navy</p>
              </div>
            </div>
            <div className="flex-[1] bg-[#D4A843] flex items-center justify-center">
              <span className="text-[10px] font-bold text-white">10%</span>
            </div>
          </div>
          <div className="flex justify-between text-[10px] text-slate mt-3 px-2">
            <span>도미넌트 (배경, 여백)</span>
            <span>프라이머리 (패키징, 핵심 그래픽)</span>
            <span>악센트 (호일, CTA)</span>
          </div>
        </div>
      </SectionReveal>

      {/* Primary Palette */}
      <SectionReveal delay={0.1}>
        <div className="mb-14">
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

      {/* Material Connection */}
      <SectionReveal delay={0.12}>
        <div className="mb-14">
          <h2 className="text-lg font-bold text-charcoal mb-6">컬러 &rarr; 소재 매핑</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { color: "#FAF5EF", name: "Ivory Cream", material: "코튼 120gsm 카드", materialEn: "Cotton cardstock", desc: "Rejection Log 카드, 인쇄물. 따뜻한 종이의 질감." },
              { color: "#1B2838", name: "Midnight Navy", material: "소프트 터치 라미네이션", materialEn: "Soft-touch lamination", desc: "박스 외부, 캡 러버 코팅. 벨벳 같은 촉각적 어둠." },
              { color: "#D4A843", name: "Transmute Gold", material: "메탈릭 골드 호일", materialEn: "Gold foil stamping", desc: "엠보싱 로고, 펌프/노즐. 빛을 물리적으로 반사." },
            ].map((item) => (
              <div key={item.name} className="rounded-2xl overflow-hidden border border-[#D4A843]/10">
                <div className="h-16" style={{ backgroundColor: item.color }} />
                <div className="p-4" style={{ backgroundColor: "#1B2838" }}>
                  <p className="text-xs font-bold text-white mb-0.5">{item.material}</p>
                  <p className="text-[10px] text-white/30 mb-2">{item.materialEn}</p>
                  <p className="text-[10px] text-white/50 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Support Colors */}
      <SectionReveal delay={0.15}>
        <div className="mb-14">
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
              role="제형 색감, 배경 그라디언트, 하이라이트"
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

      {/* Special: Prism Spectrum — hero treatment */}
      <SectionReveal delay={0.2}>
        <div className="mb-14">
          <h2 className="text-lg font-bold text-charcoal mb-6">스페셜: 프리즘 스펙트럼</h2>
          <div className="rounded-3xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
            {/* Animated iridescent gradient band */}
            <div
              className="h-32 w-full"
              style={{
                background: "linear-gradient(90deg, #D4A843 0%, #E8C07A 10%, #FF6B6B 20%, #FFD93D 30%, #6BCB77 40%, #4D96FF 50%, #9B59B6 60%, #E74C9A 70%, #FF6B6B 80%, #E8C07A 90%, #D4A843 100%)",
                backgroundSize: "200% 100%",
                animation: "shimmer 6s ease-in-out infinite alternate",
              }}
            />
            <div className="p-8">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-lg font-bold text-white font-[family-name:var(--font-cormorant)]">프리즘 스펙트럼</span>
                <span className="text-xs text-white/30">Prism Spectrum</span>
                <span className="text-[9px] font-bold text-[#1B2838] bg-[#D4A843] px-2 py-0.5 rounded">
                  SPECIAL
                </span>
              </div>
              <p className="text-sm text-white/50 leading-relaxed mb-4 max-w-xl">
                홀로그래픽 포일로 구현하는 이리데선트 스펙트럼. 단일 색상이 아닌 구조색 — 각도에 따라 변하는 빛의 분산.
                디지털 컬러로 재현할 수 없는, 오직 물리적 소재로만 존재하는 색.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-xl p-4 border border-white/5" style={{ backgroundColor: "rgba(255,255,255,0.03)" }}>
                  <p className="text-[10px] font-bold text-[#D4A843] mb-1">인쇄 구현</p>
                  <p className="text-[10px] text-white/40">Pantone Metallic Series + 홀로그래픽 포일</p>
                </div>
                <div className="rounded-xl p-4 border border-white/5" style={{ backgroundColor: "rgba(255,255,255,0.03)" }}>
                  <p className="text-[10px] font-bold text-[#D4A843] mb-1">적용 위치</p>
                  <p className="text-[10px] text-white/40">박스 내부 전면 라미네이션, 씰, 한정판 패키징</p>
                </div>
                <div className="rounded-xl p-4 border border-white/5" style={{ backgroundColor: "rgba(255,255,255,0.03)" }}>
                  <p className="text-[10px] font-bold text-[#D4A843] mb-1">핵심 역할</p>
                  <p className="text-[10px] text-white/40">언박싱 모먼트의 주인공 — 어둠에서 빛의 폭발</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Special: Holographic Foil section */}
      <SectionReveal delay={0.22}>
        <div className="mb-14 rounded-2xl p-6 border border-[#D4A843]/15 bg-[#FAF5EF]">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[9px] font-bold text-[#1B2838] bg-[#D4A843] px-2 py-0.5 rounded">PHYSICAL MATERIAL</span>
            <span className="text-xs font-bold text-charcoal">홀로그래픽 포일</span>
          </div>
          <p className="text-xs text-charcoal/60 leading-relaxed mb-4">
            프리즘 스펙트럼은 평면 인쇄(CMYK)로 재현이 불가능하다.
            반드시 홀로그래픽 포일 라미네이션 또는 스탬핑으로 구현해야 한다.
            이것이 pikipixi Option C의 핵심 차별 요소 — 디지털이 아닌 물리적 경험.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-[10px]">
            <div className="rounded-lg p-3 bg-white">
              <p className="font-bold text-charcoal mb-0.5">공정</p>
              <p className="text-slate">홀로그래픽 핫 스탬핑 + UV 바니시</p>
            </div>
            <div className="rounded-lg p-3 bg-white">
              <p className="font-bold text-charcoal mb-0.5">최소 수량</p>
              <p className="text-slate">3,000매 (포일 제작 단가 최적화)</p>
            </div>
            <div className="rounded-lg p-3 bg-white">
              <p className="font-bold text-charcoal mb-0.5">리드타임</p>
              <p className="text-slate">포일 제판 2주 + 인쇄 1주</p>
            </div>
            <div className="rounded-lg p-3 bg-white">
              <p className="font-bold text-charcoal mb-0.5">주의사항</p>
              <p className="text-slate">인쇄 업체 사전 테스트 필수 (색상 편차)</p>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Dark Mode Usage */}
      <SectionReveal delay={0.25}>
        <div className="mb-14">
          <h2 className="text-lg font-bold text-charcoal mb-4">다크 모드 사용법</h2>
          <p className="text-xs text-slate mb-6">
            Option C는 다크 배경이 지배적이다. 아래는 Midnight Navy 위에서의 팔레트 활용 가이드.
          </p>
          <div className="rounded-2xl p-6" style={{ backgroundColor: "#1B2838" }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Text on dark */}
              <div className="space-y-3">
                <p className="text-xs font-bold text-[#D4A843] mb-3">텍스트 계층</p>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-white">헤드라인</span>
                  <span className="text-[10px] font-mono text-white/30">#FFFFFF</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-[#D4A843]">강조/브랜드</span>
                  <span className="text-[10px] font-mono text-white/30">#D4A843</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-[#E8C07A]">하이라이트</span>
                  <span className="text-[10px] font-mono text-white/30">#E8C07A</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-white/50">본문</span>
                  <span className="text-[10px] font-mono text-white/30">white/50</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-white/30">메타/캡션</span>
                  <span className="text-[10px] font-mono text-white/30">white/30</span>
                </div>
              </div>

              {/* Backgrounds on dark */}
              <div className="space-y-3">
                <p className="text-xs font-bold text-[#D4A843] mb-3">카드/배경 계층</p>
                <div className="rounded-lg p-3 border border-white/5" style={{ backgroundColor: "rgba(255,255,255,0.02)" }}>
                  <span className="text-[10px] text-white/40">레벨 1: white 2%</span>
                </div>
                <div className="rounded-lg p-3 border border-white/5" style={{ backgroundColor: "rgba(255,255,255,0.05)" }}>
                  <span className="text-[10px] text-white/40">레벨 2: white 5%</span>
                </div>
                <div className="rounded-lg p-3 border border-[#D4A843]/10" style={{ backgroundColor: "rgba(212,168,67,0.05)" }}>
                  <span className="text-[10px] text-white/40">골드 틴트: gold 5%</span>
                </div>
                <div className="rounded-lg p-3 border border-[#D4A843]/15" style={{ backgroundColor: "rgba(212,168,67,0.08)" }}>
                  <span className="text-[10px] text-white/40">골드 강조: gold 8%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Extended Palette */}
      <SectionReveal delay={0.28}>
        <div className="mb-14">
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
                  className="rounded-xl aspect-square mb-2 cursor-pointer hover:shadow-md transition-shadow border border-gray-100"
                  style={{ backgroundColor: c.hex }}
                />
                <p className="text-[10px] font-mono text-slate">{c.hex}</p>
                <p className="text-[10px] text-charcoal">{c.name}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* WCAG Contrast Grid — dark themed */}
      <SectionReveal delay={0.3}>
        <div className="mb-14 rounded-2xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
          <div className="p-6">
            <h2 className="text-lg font-bold text-white mb-2">WCAG 2.1 AA 대비 기준</h2>
            <p className="text-xs text-white/30 mb-6">
              일반 텍스트 4.5:1 이상, 대형 텍스트(18pt+) 3:1 이상, UI 요소 3:1 이상
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-2 pr-4 text-white/30 font-medium">조합</th>
                    <th className="text-left py-2 pr-4 text-white/30 font-medium">대비</th>
                    <th className="text-left py-2 pr-4 text-white/30 font-medium">일반 텍스트</th>
                    <th className="text-left py-2 text-white/30 font-medium">대형 텍스트</th>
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
                    <tr key={row.combo} className="border-b border-white/5">
                      <td className="py-2 pr-4 text-white/60">{row.combo}</td>
                      <td className="py-2 pr-4 font-mono text-[#E8C07A]">{row.ratio}</td>
                      <td className="py-2 pr-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          row.normal.includes("AA") ? "bg-[#D4A843]/15 text-[#D4A843]" : "bg-red-900/20 text-red-400"
                        }`}>
                          {row.normal}
                        </span>
                      </td>
                      <td className="py-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          row.large.includes("AA") ? "bg-[#D4A843]/15 text-[#D4A843]" : "bg-red-900/20 text-red-400"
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
        </div>
      </SectionReveal>

      {/* Metallic & Holographic Print Notes */}
      <SectionReveal delay={0.35}>
        <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
          <div className="h-1 bg-gradient-to-r from-[#D4A843] via-[#E8C07A] to-[#D4A843]" />
          <div className="p-6">
            <h2 className="text-lg font-bold text-white mb-4">메탈릭 &amp; 홀로그래픽 인쇄 노트</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl p-4 border border-white/5" style={{ backgroundColor: "rgba(255,255,255,0.02)" }}>
                <p className="text-xs font-bold text-[#D4A843] mb-2">호일 스탬핑</p>
                <p className="text-xs text-white/40 leading-relaxed">
                  트랜스뮤트 골드(#D4A843)는 인쇄 시 메탈릭 골드 호일로 구현.
                  디지털에서는 HEX 값을, 인쇄에서는 Pantone 7405 C + 골드 호일을 병용한다.
                  Midnight Navy 위 골드 호일은 최대 럭셔리 효과.
                </p>
              </div>
              <div className="rounded-xl p-4 border border-white/5" style={{ backgroundColor: "rgba(255,255,255,0.02)" }}>
                <p className="text-xs font-bold text-[#D4A843] mb-2">이리데선트 라미네이션</p>
                <p className="text-xs text-white/40 leading-relaxed">
                  프리즘 스펙트럼은 CMYK로 재현 불가. 홀로그래픽 포일 라미네이션으로만 구현.
                  박스 내부에 전면 적용하여 언박싱 시 빛의 분산 효과를 체험.
                  인쇄 업체와 사전 테스트 필수.
                </p>
              </div>
            </div>
            <p className="text-sm text-[#D4A843]/50 font-[family-name:var(--font-cormorant)] italic mt-6">
              어둠(Midnight Navy) 위 빛(Transmute Gold) = 연금술적 변환. 가장 비용이 높지만 가장 강한 인상.
            </p>
          </div>
        </div>
      </SectionReveal>

      {/* CSS Animation for shimmer */}
      <style>{`
        @keyframes shimmer {
          0% { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }
      `}</style>
    </>
  );
}
