import { SectionReveal } from "@/components/SectionReveal";

export default function TypographyPageA() {
  return (
    <>
      <SectionReveal>
        <p className="text-xs tracking-[0.3em] uppercase text-iris mb-4">
          Typography
        </p>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-charcoal mb-2">
          타이포그래피
        </h1>
        <p className="text-sm text-slate leading-relaxed mb-12 max-w-2xl">
          Pretendard(한글 본문), Cormorant Garamond(학술 디스플레이/인용), Outfit(영문 브랜드).
          연구자의 서재에서 논문과 시(詩)가 공존하는 세리프 중심의 지적 우아함.
        </p>
      </SectionReveal>

      {/* Font Stack */}
      <SectionReveal delay={0.05}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">서체 스택</h2>
          <div className="space-y-6">
            {/* Cormorant Garamond — elevated to primary display for Option A */}
            <div className="rounded-2xl p-6" style={{ backgroundColor: "#F5F0E8" }}>
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <p className="text-sm font-bold text-charcoal">Cormorant Garamond</p>
                  <p className="text-xs text-slate">학술 디스플레이, 논문 인용, 서브헤드 | serif</p>
                </div>
                <span className="text-[10px] font-mono text-iris bg-iris/10 px-2 py-1 rounded">
                  Featured
                </span>
              </div>
              <p className="text-4xl text-iris font-[family-name:var(--font-cormorant)] leading-tight mb-2">
                The Science of Beautiful Hair
              </p>
              <p className="text-2xl text-charcoal/60 font-[family-name:var(--font-cormorant)] italic leading-relaxed mb-4">
                Kang et al. 2025, Advanced Healthcare Materials
              </p>
              <div className="flex flex-wrap gap-6 font-[family-name:var(--font-cormorant)]">
                <span className="text-sm text-charcoal">Regular 400</span>
                <span className="text-sm italic text-charcoal">Italic 400</span>
                <span className="text-sm font-medium text-charcoal">Medium 500</span>
                <span className="text-sm font-semibold text-charcoal">SemiBold 600</span>
                <span className="text-sm font-bold text-charcoal">Bold 700</span>
              </div>
            </div>

            {/* Pretendard */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <p className="text-sm font-bold text-charcoal">Pretendard Variable</p>
                  <p className="text-xs text-slate">한글 제목 + 본문 | sans-serif</p>
                </div>
                <span className="text-[10px] font-mono text-iris bg-iris/10 px-2 py-1 rounded">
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
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <p className="text-sm font-bold text-charcoal">Outfit</p>
                  <p className="text-xs text-slate">영문 브랜드명 | geometric sans-serif</p>
                </div>
                <span className="text-[10px] font-mono px-2 py-1 rounded" style={{ backgroundColor: "rgba(197,165,90,0.1)", color: "#C5A55A" }}>
                  Display
                </span>
              </div>
              <p className="text-5xl font-bold text-charcoal leading-tight mb-2 font-[family-name:var(--font-outfit)] tracking-tight">
                pikipixi
              </p>
              <p className="text-2xl text-charcoal/70 font-[family-name:var(--font-outfit)] tracking-wide mb-4">
                Re:Link Essence · Re:Link Mist
              </p>
              <div className="flex flex-wrap gap-6 font-[family-name:var(--font-outfit)]">
                <span className="text-sm font-light text-charcoal">Light 300</span>
                <span className="text-sm font-normal text-charcoal">Regular 400</span>
                <span className="text-sm font-medium text-charcoal">Medium 500</span>
                <span className="text-sm font-semibold text-charcoal">SemiBold 600</span>
                <span className="text-sm font-bold text-charcoal">Bold 700</span>
              </div>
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
            영문 디스플레이는 Cormorant Garamond로 학술적 품격을 더한다.
          </p>
          <div className="space-y-4 border-l-2 border-iris/20 pl-6">
            {[
              { label: "Display (EN)", size: "text-4xl md:text-5xl", weight: "font-normal", example: "The Science of Beautiful Hair", note: "36px / 48px — Cormorant Garamond", font: "font-[family-name:var(--font-cormorant)]" },
              { label: "H1 (한글)", size: "text-3xl md:text-5xl", weight: "font-bold", example: "숨기지 않고 보여주는 과학", note: "30px / 48px", font: "" },
              { label: "H2 (한글)", size: "text-2xl md:text-3xl", weight: "font-bold", example: "끊어진 결합을 다시 잇는다", note: "24px / 30px", font: "" },
              { label: "H3 (한글)", size: "text-xl", weight: "font-bold", example: "성분 투명 공개", note: "20px", font: "" },
              { label: "Body (한글)", size: "text-base", weight: "font-normal", example: "논문 검증된 본드 리페어 에센스. Corelink-S가 모발 자연 pH 5.5에서 활성화되어 끊어진 이황결합을 재건합니다.", note: "16px", font: "" },
              { label: "Citation", size: "text-sm", weight: "font-normal", example: "Kang et al. 2025, Adv. Healthcare Mater. \u2014 p<0.0001", note: "14px \u2014 Cormorant Italic", font: "font-[family-name:var(--font-cormorant)] italic" },
              { label: "Caption", size: "text-xs", weight: "font-normal", example: "DOI: 10.1002/adhm.202503538", note: "12px", font: "" },
            ].map((item) => (
              <div key={item.label} className="pb-4">
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="text-[10px] font-mono text-iris shrink-0 w-28">{item.label}</span>
                  <span className="text-[10px] font-mono text-slate">{item.note}</span>
                </div>
                <p className={`${item.size} ${item.weight} ${item.font} text-charcoal leading-tight`}>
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
                    { use: "영문 디스플레이", font: "Cormorant Garamond Medium, +200", size: "36-48pt" },
                    { use: "한글 제목", font: "Pretendard Bold", size: "28-48pt" },
                    { use: "한글 본문", font: "Pretendard Regular", size: "14-18pt" },
                    { use: "영문 브랜드명", font: "Outfit Medium, +150", size: "12-16pt" },
                    { use: "논문 인용", font: "Cormorant Garamond Italic", size: "10-14pt" },
                    { use: "영문 데이터", font: "Inter Regular", size: "12-14pt" },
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
              <div className="bg-iris/5 rounded-xl p-4">
                <p className="text-xs font-bold text-iris mb-1">Scholar{"\u2019"}s Atelier Typography Rules</p>
                <ul className="text-xs text-slate space-y-1">
                  <li>Cormorant Garamond = 영문 디스플레이/인용의 핵심 서체</li>
                  <li>한글 본문은 Pretendard (세리프 한글 폰트 사용 금지)</li>
                  <li>word-break: keep-all (단어 단위 줄바꿈)</li>
                  <li>tracking: Cormorant +200, Outfit +150, 한글 0</li>
                  <li>영문 Cormorant + 한글 Pretendard Bold 혼합 가능</li>
                </ul>
              </div>
              <div className="rounded-xl p-4" style={{ backgroundColor: "rgba(197,165,90,0.05)" }}>
                <p className="text-xs font-bold mb-1" style={{ color: "#9E7F38" }}>Prohibited</p>
                <ul className="text-xs text-slate space-y-1">
                  <li className="line-through">Noto Sans KR / Noto Serif KR</li>
                  <li className="line-through">한글 자간 +0.1em 이상</li>
                  <li className="line-through">영문과 한글 헤드라인 동일 크기</li>
                  <li className="line-through">Cormorant를 한글 본문에 사용</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Mixed Script Example */}
      <SectionReveal delay={0.2}>
        <div className="bg-charcoal rounded-2xl p-6 text-white">
          <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "#C5A55A" }}>
            Mixed Script Example
          </p>
          <p className="text-lg font-[family-name:var(--font-cormorant)] tracking-wide mb-1" style={{ color: "#C5A55A" }}>
            Peer-Reviewed Bond Repair
          </p>
          <p className="text-2xl font-bold leading-tight mb-2">
            논문 검증된 <span className="font-[family-name:var(--font-outfit)]">Corelink-S</span>가
            pH 5.5에서 활성화
          </p>
          <p className="text-sm text-white/50 font-[family-name:var(--font-cormorant)] italic">
            Kang et al. 2025, Advanced Healthcare Materials — p&lt;0.0001
          </p>
          <p className="text-[10px] text-white/30 mt-4 font-mono">
            영문 서브헤드(Cormorant Medium) + 한글(Pretendard Bold) + 기술명(Outfit) + 인용(Cormorant Italic)
          </p>
        </div>
      </SectionReveal>
    </>
  );
}
