import { SectionReveal } from "@/components/SectionReveal";

export default function TypographyPage() {
  return (
    <>
      <SectionReveal>
        <p className="text-xs tracking-[0.3em] uppercase text-[#D4A843] mb-4">
          Typography
        </p>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-charcoal mb-2">
          타이포그래피
        </h1>
        <p className="text-sm text-slate leading-relaxed mb-12 max-w-2xl">
          Pretendard(한글 본문), Cormorant Garamond(영문 디스플레이/브랜드), 모노스페이스(데이터).
          더 극적인 타입 스케일로 다크 럭셔리의 무게감을 전달한다.
        </p>
      </SectionReveal>

      {/* Font Stack */}
      <SectionReveal delay={0.05}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">서체 스택</h2>
          <div className="space-y-6">
            {/* Pretendard */}
            <div className="bg-[#FAF5EF] rounded-2xl p-6">
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <p className="text-sm font-bold text-charcoal">Pretendard Variable</p>
                  <p className="text-xs text-slate">한글 제목 + 본문 | sans-serif</p>
                </div>
                <span className="text-[10px] font-mono text-[#1B2838] bg-[#1B2838]/10 px-2 py-1 rounded">
                  Primary
                </span>
              </div>
              <p className="text-5xl font-extrabold text-charcoal leading-tight mb-2">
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

            {/* Cormorant Garamond — elevated to Display role */}
            <div className="rounded-2xl p-6" style={{ backgroundColor: "#1B2838" }}>
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <p className="text-sm font-bold text-white">Cormorant Garamond</p>
                  <p className="text-xs text-white/50">영문 브랜드 디스플레이 + 논문 인용 | serif</p>
                </div>
                <span className="text-[10px] font-mono text-[#D4A843] bg-[#D4A843]/10 px-2 py-1 rounded">
                  Display + Accent
                </span>
              </div>
              <p className="text-5xl text-[#D4A843] font-[family-name:var(--font-cormorant)] font-bold leading-tight mb-2">
                pikipixi
              </p>
              <p className="text-2xl text-white/50 font-[family-name:var(--font-cormorant)] italic mb-2">
                Soft Matter Alchemy
              </p>
              <p className="text-xl text-[#E8C07A] font-[family-name:var(--font-cormorant)] italic mb-4">
                Kang et al. 2025, Advanced Healthcare Materials
              </p>
              <div className="flex flex-wrap gap-6 font-[family-name:var(--font-cormorant)]">
                <span className="text-sm text-white/70">Regular 400</span>
                <span className="text-sm italic text-white/70">Italic 400</span>
                <span className="text-sm font-medium text-white/70">Medium 500</span>
                <span className="text-sm font-bold text-white/70">Bold 700</span>
              </div>
            </div>

            {/* Outfit — secondary display */}
            <div className="bg-[#FAF5EF] rounded-2xl p-6">
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <p className="text-sm font-bold text-charcoal">Outfit</p>
                  <p className="text-xs text-slate">영문 제품명, UI 레이블 | geometric sans-serif</p>
                </div>
                <span className="text-[10px] font-mono text-slate bg-gray-200 px-2 py-1 rounded">
                  Secondary
                </span>
              </div>
              <p className="text-3xl text-charcoal font-[family-name:var(--font-outfit)] tracking-wide mb-2">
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

            {/* Mono — data */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <p className="text-sm font-bold text-charcoal">Monospace (system / font-mono)</p>
                  <p className="text-xs text-slate">데이터 수치, 기술 스펙, 농도 | monospace</p>
                </div>
                <span className="text-[10px] font-mono text-[#9CA3AF] bg-gray-200 px-2 py-1 rounded">
                  Data
                </span>
              </div>
              <div className="font-mono text-charcoal space-y-1">
                <p className="text-2xl">pH 5.5 | 1-2% | 64% | p&lt;0.0001</p>
                <p className="text-sm text-slate">Corelink-S 1-2% · Keratin Plussome · 200-250nm</p>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Type Scale — more dramatic */}
      <SectionReveal delay={0.1}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-2">타입 스케일</h2>
          <p className="text-xs text-slate mb-6">
            옵션 C는 더 극적인 스케일 차이를 사용한다. 헤드라인은 크고 무겁게, 본문은 절제된 크기로.
          </p>
          <div className="space-y-4 border-l-2 border-[#D4A843]/30 pl-6">
            {[
              { label: "H1 (한글)", size: "text-4xl md:text-6xl", weight: "font-extrabold", example: "숨기지 않고 보여주는 과학", note: "36px / 60px" },
              { label: "H1 (영문)", size: "text-5xl md:text-7xl", weight: "font-bold", example: "Soft Matter Alchemy", note: "48px / 72px", font: "font-[family-name:var(--font-cormorant)]" },
              { label: "H2 (한글)", size: "text-2xl md:text-4xl", weight: "font-bold", example: "끊어진 결합을 다시 잇는다", note: "24px / 36px" },
              { label: "H3 (한글)", size: "text-xl md:text-2xl", weight: "font-bold", example: "성분 투명 공개", note: "20px / 24px" },
              { label: "Body", size: "text-base", weight: "font-normal", example: "논문 검증된 본드 리페어 에센스. Corelink-S가 모발 자연 pH 5.5에서 활성화되어 끊어진 이황결합을 재건합니다.", note: "16px" },
              { label: "Caption", size: "text-xs", weight: "font-normal", example: "Kang et al. 2025 — p<0.0001", note: "12px", font: "font-[family-name:var(--font-cormorant)] italic" },
              { label: "Data", size: "text-sm", weight: "font-normal", example: "1-2% · pH 5.5 · 64% reduction", note: "14px", font: "font-mono" },
            ].map((item) => (
              <div key={item.label} className="pb-4">
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="text-[10px] font-mono text-[#D4A843] shrink-0 w-24">{item.label}</span>
                  <span className="text-[10px] font-mono text-slate">{item.note}</span>
                </div>
                <p className={`${item.size} ${item.weight} text-charcoal leading-tight ${item.font || ""}`}>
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
                    { use: "한글 제목", font: "Pretendard ExtraBold", size: "36-60pt" },
                    { use: "한글 본문", font: "Pretendard Regular", size: "14-18pt" },
                    { use: "영문 브랜드 디스플레이", font: "Cormorant Garamond Bold", size: "48-72pt" },
                    { use: "영문 제품명", font: "Outfit Medium, +150", size: "14-24pt" },
                    { use: "데이터/수치", font: "Monospace (font-mono)", size: "12-14pt" },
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
              <div className="rounded-xl p-4" style={{ backgroundColor: "rgba(27, 40, 56, 0.05)" }}>
                <p className="text-xs font-bold text-[#1B2838] mb-1">Option C Typography Rules</p>
                <ul className="text-xs text-slate space-y-1">
                  <li>word-break: keep-all (단어 단위 줄바꿈)</li>
                  <li>한글 헤드라인: ExtraBold + leading-tight</li>
                  <li>영문 디스플레이: Cormorant Garamond Bold — serif 우아함</li>
                  <li>데이터: monospace로 정밀함 강조</li>
                  <li>스케일 차이를 극적으로 — H1과 Body 사이 4배 이상</li>
                </ul>
              </div>
              <div className="bg-red-50 rounded-xl p-4">
                <p className="text-xs font-bold text-red-800 mb-1">Prohibited</p>
                <ul className="text-xs text-slate space-y-1">
                  <li className="line-through">Noto Sans KR — 사용 금지</li>
                  <li className="line-through">한글 자간 +0.1em 이상</li>
                  <li className="line-through">영문과 한글 헤드라인 동일 크기</li>
                  <li className="line-through">데이터에 serif 서체 사용</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Mixed Script Example — Dark */}
      <SectionReveal delay={0.2}>
        <div className="rounded-2xl p-8 text-white" style={{ backgroundColor: "#1B2838" }}>
          <p className="text-xs tracking-[0.3em] uppercase text-[#D4A843] mb-4">
            Mixed Script Example
          </p>
          <p className="text-3xl font-extrabold leading-tight mb-3">
            논문 검증된{" "}
            <span className="font-[family-name:var(--font-cormorant)] text-[#D4A843] italic">
              Corelink-S
            </span>
            가 pH 5.5에서 활성화
          </p>
          <p className="text-lg text-[#E8C07A] font-[family-name:var(--font-cormorant)] italic mb-1">
            Kang et al. 2025, Advanced Healthcare Materials
          </p>
          <p className="text-sm font-mono text-[#9CA3AF]">
            p&lt;0.0001 | n=48 | 이황결합 재건율 +73%
          </p>
          <p className="text-[10px] text-white/30 mt-4 font-mono">
            한글(Pretendard ExtraBold) + 기술명(Cormorant Bold Italic) + 논문(Cormorant Italic) + 데이터(Mono)
          </p>
        </div>
      </SectionReveal>
    </>
  );
}
