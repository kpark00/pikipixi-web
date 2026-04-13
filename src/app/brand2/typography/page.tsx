import { SectionReveal } from "@/components/SectionReveal";

export default function TypographyPage() {
  return (
    <>
      <SectionReveal>
        <p className="text-xs tracking-[0.3em] uppercase text-teal mb-4">
          Typography
        </p>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-charcoal mb-2">
          타이포그래피
        </h1>
        <p className="text-sm text-slate leading-relaxed mb-12 max-w-2xl">
          Pretendard(한글 본문), Outfit(영문 브랜드), Cormorant Garamond(논문 인용).
          세 서체가 과학의 신뢰성과 감성의 따뜻함을 동시에 전달한다.
        </p>
      </SectionReveal>

      {/* Font Stack */}
      <SectionReveal delay={0.05}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">서체 스택</h2>
          <div className="space-y-6">
            {/* Pretendard */}
            <div className="bg-morning/50 rounded-2xl p-6 border border-coral/5">
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <p className="text-sm font-bold text-charcoal">Pretendard Variable</p>
                  <p className="text-xs text-slate">한글 제목 + 본문 | sans-serif</p>
                </div>
                <span className="text-[10px] font-mono text-teal bg-teal/10 px-2 py-1 rounded">
                  Primary
                </span>
              </div>
              <p className="text-4xl font-bold text-charcoal leading-tight mb-2">
                끊어진 결합을 다시 잇는다
              </p>
              <p className="text-lg text-charcoal/70 leading-relaxed mb-4">
                99번 탈락시키고 남은 1개. 논문 검증된 본드 리페어.
                숨기지 않고 보여주는 과학.
              </p>
              <div className="flex flex-wrap gap-6 text-charcoal">
                <span className="text-sm font-extralight">ExtraLight 200</span>
                <span className="text-sm font-light">Light 300</span>
                <span className="text-sm font-normal">Regular 400</span>
                <span className="text-sm font-medium">Medium 500</span>
                <span className="text-sm font-semibold">SemiBold 600</span>
                <span className="text-sm font-bold">Bold 700</span>
                <span className="text-sm font-extrabold">ExtraBold 800</span>
              </div>
            </div>

            {/* Outfit */}
            <div className="bg-coral/5 rounded-2xl p-6 border border-coral/10">
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <p className="text-sm font-bold text-charcoal">Outfit</p>
                  <p className="text-xs text-slate">영문 브랜드명 | geometric sans-serif</p>
                </div>
                <span className="text-[10px] font-mono text-coral bg-coral/10 px-2 py-1 rounded">
                  Display
                </span>
              </div>
              {/* Prominent brand name */}
              <p className="text-7xl md:text-8xl font-bold text-charcoal leading-none mb-4 font-[family-name:var(--font-outfit)] tracking-tight">
                pikipixi
              </p>
              <p className="text-2xl text-charcoal/70 font-[family-name:var(--font-outfit)] tracking-wide mb-4">
                Re:Link Essence{" "}&middot;{" "}Re:Link Mist
              </p>
              <div className="flex flex-wrap gap-6 font-[family-name:var(--font-outfit)]">
                <span className="text-sm font-light text-charcoal">Light 300</span>
                <span className="text-sm font-normal text-charcoal">Regular 400</span>
                <span className="text-sm font-medium text-charcoal">Medium 500</span>
                <span className="text-sm font-semibold text-charcoal">SemiBold 600</span>
                <span className="text-sm font-bold text-charcoal">Bold 700</span>
              </div>
            </div>

            {/* Cormorant Garamond */}
            <div className="bg-iris/5 rounded-2xl p-6 border border-iris/10">
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <p className="text-sm font-bold text-charcoal">Cormorant Garamond</p>
                  <p className="text-xs text-slate">논문 인용, 학술적 레이블링 | serif</p>
                </div>
                <span className="text-[10px] font-mono text-iris bg-iris/10 px-2 py-1 rounded">
                  Accent
                </span>
              </div>
              <p className="text-3xl text-iris font-[family-name:var(--font-cormorant)] italic leading-relaxed mb-2">
                Kang et al. 2025, Advanced Healthcare Materials
              </p>
              <p className="text-xl text-charcoal/60 font-[family-name:var(--font-cormorant)] italic mb-4">
                DOI: 10.1002/adhm.202503538 — Peer-reviewed science, not marketing claims.
              </p>
              <div className="flex flex-wrap gap-6 font-[family-name:var(--font-cormorant)]">
                <span className="text-sm text-charcoal">Regular 400</span>
                <span className="text-sm italic text-charcoal">Italic 400</span>
                <span className="text-sm font-medium text-charcoal">Medium 500</span>
                <span className="text-sm font-bold text-charcoal">Bold 700</span>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Transparent Communication Specimen */}
      <SectionReveal delay={0.08}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-2">투명한 커뮤니케이션</h2>
          <p className="text-xs text-slate mb-6">
            한글 헤드라인이 감성을 전달하고, 영문 데이터가 신뢰를 뒷받침하는 페어링.
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-gray-100 rounded-2xl p-6">
              <p className="text-2xl font-bold text-charcoal leading-tight mb-1">
                끊어진 결합을 다시 잇는다
              </p>
              <p className="text-lg text-teal font-[family-name:var(--font-outfit)] tracking-wide">
                64% less protein loss &middot; pH 5.5 activation
              </p>
              <p className="text-xs text-iris/60 font-[family-name:var(--font-cormorant)] italic mt-2">
                Kang et al. 2025, Advanced Healthcare Materials
              </p>
            </div>
            <div className="bg-white border border-gray-100 rounded-2xl p-6">
              <p className="text-2xl font-bold text-charcoal leading-tight mb-1">
                성분이 도달해야 할 곳에 도달한다
              </p>
              <p className="text-lg text-teal font-[family-name:var(--font-outfit)] tracking-wide">
                200-250nm Plussome &middot; medulla penetration confirmed
              </p>
              <p className="text-xs text-iris/60 font-[family-name:var(--font-cormorant)] italic mt-2">
                Bui et al. 2025, IJCS
              </p>
            </div>
            <div className="bg-white border border-gray-100 rounded-2xl p-6">
              <p className="text-2xl font-bold text-charcoal leading-tight mb-1">
                0.001%는 0.001%라고 말한다
              </p>
              <p className="text-lg text-coral font-[family-name:var(--font-outfit)] tracking-wide">
                Marketing-level ingredients, honestly labeled
              </p>
              <p className="text-xs text-slate/60 font-[family-name:var(--font-cormorant)] italic mt-2">
                pikipixi Transparency Manifesto
              </p>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Type Scale */}
      <SectionReveal delay={0.1}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-2">타입 스케일</h2>
          <p className="text-xs text-slate mb-6">
            한국어 헤드라인은 영문 대비 한 단계 작게. word-break: keep-all 필수.
          </p>
          <div className="space-y-4 border-l-2 border-coral/20 pl-6">
            {[
              { label: "H1 (한글)", size: "text-3xl md:text-5xl", weight: "font-bold", example: "숨기지 않고 보여주는 과학", note: "30px / 48px" },
              { label: "H2 (한글)", size: "text-2xl md:text-3xl", weight: "font-bold", example: "끊어진 결합을 다시 잇는다", note: "24px / 30px" },
              { label: "H3 (한글)", size: "text-xl", weight: "font-bold", example: "성분 투명 공개", note: "20px" },
              { label: "Body (한글)", size: "text-base", weight: "font-normal", example: "논문 검증된 본드 리페어 에센스. Corelink-S가 모발 자연 pH 5.5에서 활성화되어 끊어진 이황결합을 재건합니다.", note: "16px" },
              { label: "Small (한글)", size: "text-sm", weight: "font-normal", example: "전체 기록은 자사몰에서 공개됩니다.", note: "14px" },
              { label: "Caption", size: "text-xs", weight: "font-normal", example: "Kang et al. 2025 — p<0.0001", note: "12px" },
            ].map((item) => (
              <div key={item.label} className="pb-4">
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="text-[10px] font-mono text-teal shrink-0 w-24">{item.label}</span>
                  <span className="text-[10px] font-mono text-slate">{item.note}</span>
                </div>
                <p className={`${item.size} ${item.weight} text-charcoal leading-tight`}>
                  {item.example}
                </p>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Pairing Rules */}
      <SectionReveal delay={0.15}>
        <div className="mb-12">
          <h2 className="text-lg font-bold text-charcoal mb-6">서체 페어링 규칙</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Usage Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-2 pr-3 text-charcoal/40 font-medium">용도</th>
                    <th className="text-left py-2 pr-3 text-charcoal/40 font-medium">서체</th>
                    <th className="text-left py-2 text-charcoal/40 font-medium">크기</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { use: "한글 제목", font: "Pretendard Bold", size: "28-48pt" },
                    { use: "한글 본문", font: "Pretendard Regular", size: "14-18pt" },
                    { use: "영문 브랜드명", font: "Outfit Medium, +150", size: "12-16pt" },
                    { use: "영문 데이터", font: "Inter Regular", size: "12-14pt" },
                    { use: "논문 인용", font: "Cormorant Garamond Italic", size: "10-12pt" },
                    { use: "라벨 상단", font: "Pretendard SemiBold", size: "9pt" },
                    { use: "법적 표기", font: "Pretendard Light", size: "6-7pt" },
                  ].map((row) => (
                    <tr key={row.use} className="border-b border-gray-100">
                      <td className="py-2 pr-3 text-charcoal font-medium">{row.use}</td>
                      <td className="py-2 pr-3 text-slate">{row.font}</td>
                      <td className="py-2 text-slate font-mono">{row.size}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Rules */}
            <div className="space-y-4">
              <div className="bg-teal/5 rounded-xl p-4 border border-teal/10">
                <p className="text-xs font-bold text-teal mb-1">Korean Typography Rules</p>
                <ul className="text-xs text-slate space-y-1">
                  <li>word-break: keep-all (단어 단위 줄바꿈)</li>
                  <li>leading-tight (한글 헤드라인 행간)</li>
                  <li>tracking: 0 ~ -0.01em (한글은 자간 넓힘 금지)</li>
                  <li>영문 브랜드명: tracking +0.05em ~ +0.15em</li>
                </ul>
              </div>
              <div className="bg-coral/5 rounded-xl p-4 border border-coral/10">
                <p className="text-xs font-bold text-coral-dark mb-1">Prohibited</p>
                <ul className="text-xs text-slate space-y-1">
                  <li className="line-through">Noto Sans KR — 사용 금지</li>
                  <li className="line-through">한글 자간 +0.1em 이상</li>
                  <li className="line-through">영문과 한글 헤드라인 동일 크기</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Mixed Script Example */}
      <SectionReveal delay={0.2}>
        <div className="bg-gradient-to-br from-charcoal via-charcoal to-charcoal-light rounded-2xl p-6 text-white relative overflow-hidden">
          {/* Subtle warm glow */}
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-coral/8 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10">
            <p className="text-xs tracking-[0.3em] uppercase text-teal mb-4">
              Mixed Script Example
            </p>
            <p className="text-2xl font-bold leading-tight mb-2">
              논문 검증된 <span className="font-[family-name:var(--font-outfit)]">Corelink-S</span>가
              pH 5.5에서 활성화
            </p>
            <p className="text-sm text-white/50 font-[family-name:var(--font-cormorant)] italic">
              Kang et al. 2025, Advanced Healthcare Materials — p&lt;0.0001
            </p>
            <p className="text-[10px] text-white/30 mt-4 font-mono">
              한글(Pretendard Bold) + 영문 기술명(Outfit Medium) + 논문 인용(Cormorant Italic)
            </p>
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
