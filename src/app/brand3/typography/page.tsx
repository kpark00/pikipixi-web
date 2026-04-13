import { SectionReveal } from "@/components/SectionReveal";

export default function TypographyPage() {
  return (
    <>
      {/* Hero — dramatic dark header with large type */}
      <SectionReveal>
        <div className="relative -mx-6 md:-mx-10 -mt-8 mb-12 rounded-b-3xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
          <div className="px-8 md:px-14 py-12 md:py-16">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#D4A843]/50 mb-4 font-mono">
              Typography
            </p>
            {/* Display-size hero specimen */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9] text-[#D4A843] mb-4 font-[family-name:var(--font-cormorant)]">
              Type is
              <br />
              <span className="text-white">Alchemy</span>
            </h1>
            <p className="text-sm text-white/30 leading-relaxed max-w-lg">
              Pretendard(한글 본문), Cormorant Garamond(영문 디스플레이/브랜드), 모노스페이스(데이터).
              극적인 스케일 차이로 다크 럭셔리의 무게감을 전달한다.
            </p>
          </div>
          <div className="h-[2px] bg-gradient-to-r from-transparent via-[#D4A843]/40 to-transparent" />
        </div>
      </SectionReveal>

      {/* Font Stack */}
      <SectionReveal delay={0.05}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">서체 스택</h2>
          <div className="space-y-6">
            {/* Cormorant Garamond — HERO display, gold on dark — PRIMARY for Option C */}
            <div className="rounded-3xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
              <div className="p-8 md:p-10">
                <div className="flex items-baseline justify-between mb-6">
                  <div>
                    <p className="text-sm font-bold text-white">Cormorant Garamond</p>
                    <p className="text-xs text-white/30">영문 브랜드 디스플레이 + 논문 인용 | serif</p>
                  </div>
                  <span className="text-[10px] font-mono text-[#1B2838] bg-[#D4A843] px-3 py-1 rounded font-bold">
                    Display Hero
                  </span>
                </div>
                {/* Massive gold display */}
                <p className="text-7xl md:text-9xl text-[#D4A843] font-[family-name:var(--font-cormorant)] font-bold leading-[0.85] mb-4 tracking-tight">
                  pikipixi
                </p>
                <p className="text-3xl md:text-4xl text-white/30 font-[family-name:var(--font-cormorant)] italic mb-4">
                  Soft Matter Alchemy
                </p>
                <p className="text-xl text-[#E8C07A] font-[family-name:var(--font-cormorant)] italic mb-6">
                  {"\u201C"}Where science becomes gold{"\u201D"}
                </p>
                <div className="border-t border-white/5 pt-4 flex flex-wrap gap-6 font-[family-name:var(--font-cormorant)]">
                  <span className="text-sm text-white/40">Regular 400</span>
                  <span className="text-sm italic text-white/40">Italic 400</span>
                  <span className="text-sm font-medium text-white/40">Medium 500</span>
                  <span className="text-sm font-bold text-white/40">Bold 700</span>
                </div>
              </div>
            </div>

            {/* Pretendard */}
            <div className="rounded-3xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
              <div className="p-8 md:p-10">
                <div className="flex items-baseline justify-between mb-6">
                  <div>
                    <p className="text-sm font-bold text-white">Pretendard Variable</p>
                    <p className="text-xs text-white/30">한글 제목 + 본문 | sans-serif</p>
                  </div>
                  <span className="text-[10px] font-mono text-[#D4A843] bg-[#D4A843]/10 px-3 py-1 rounded">
                    Primary
                  </span>
                </div>
                <p className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-3">
                  끊어진 결합을
                  <br />
                  <span className="text-[#D4A843]">다시 잇는다</span>
                </p>
                <p className="text-lg text-white/40 leading-relaxed mb-6">
                  99번 탈락시키고 남은 1개. 논문 검증된 본드 리페어.
                  숨기지 않고 보여주는 과학.
                </p>
                <div className="border-t border-white/5 pt-4 flex flex-wrap gap-6 text-white/40">
                  <span className="text-sm font-extralight">ExtraLight 200</span>
                  <span className="text-sm font-light">Light 300</span>
                  <span className="text-sm font-normal">Regular 400</span>
                  <span className="text-sm font-medium">Medium 500</span>
                  <span className="text-sm font-semibold">SemiBold 600</span>
                  <span className="text-sm font-bold">Bold 700</span>
                  <span className="text-sm font-extrabold">ExtraBold 800</span>
                </div>
              </div>
            </div>

            {/* Outfit — dark treatment */}
            <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
              <div className="p-6">
                <div className="flex items-baseline justify-between mb-4">
                  <div>
                    <p className="text-sm font-bold text-white">Outfit</p>
                    <p className="text-xs text-white/30">영문 제품명, UI 레이블 | geometric sans-serif</p>
                  </div>
                  <span className="text-[10px] font-mono text-white/30 bg-white/5 px-2 py-1 rounded">
                    Secondary
                  </span>
                </div>
                <p className="text-2xl md:text-3xl text-[#E8C07A] font-[family-name:var(--font-outfit)] tracking-wide mb-4">
                  Re:Link Essence &middot; Re:Link Mist
                </p>
                <div className="flex flex-wrap gap-6 font-[family-name:var(--font-outfit)] text-white/30">
                  <span className="text-sm font-light">Light 300</span>
                  <span className="text-sm font-normal">Regular 400</span>
                  <span className="text-sm font-medium">Medium 500</span>
                  <span className="text-sm font-semibold">SemiBold 600</span>
                  <span className="text-sm font-bold">Bold 700</span>
                </div>
              </div>
            </div>

            {/* Mono — instrument dashboard style */}
            <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
              <div className="p-6">
                <div className="flex items-baseline justify-between mb-4">
                  <div>
                    <p className="text-sm font-bold text-white">Monospace (system / font-mono)</p>
                    <p className="text-xs text-white/30">데이터 수치, 기술 스펙, 농도 | monospace</p>
                  </div>
                  <span className="text-[10px] font-mono text-[#9CA3AF] bg-white/5 px-2 py-1 rounded">
                    Data
                  </span>
                </div>
                {/* Instrument panel aesthetic */}
                <div className="rounded-xl p-4 border border-[#D4A843]/10" style={{ backgroundColor: "rgba(212,168,67,0.03)" }}>
                  <div className="font-mono space-y-2">
                    <div className="flex items-baseline gap-4">
                      <span className="text-3xl text-[#D4A843] font-bold">pH 5.5</span>
                      <span className="text-xl text-[#E8C07A]">1-2%</span>
                      <span className="text-xl text-white/40">64%</span>
                      <span className="text-sm text-white/20">p&lt;0.0001</span>
                    </div>
                    <div className="text-sm text-white/30">
                      Corelink-S 1-2% &middot; Keratin Plussome &middot; 200-250nm
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Type Scale — dramatic, dark */}
      <SectionReveal delay={0.1}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-2">타입 스케일</h2>
          <p className="text-xs text-slate mb-6">
            옵션 C는 더 극적인 스케일 차이를 사용한다. 헤드라인은 크고 무겁게, 본문은 절제된 크기로.
          </p>
          {/* Dark background for the entire scale */}
          <div className="rounded-2xl p-6 md:p-8" style={{ backgroundColor: "#1B2838" }}>
            <div className="space-y-6 border-l-2 border-[#D4A843]/20 pl-6">
              {[
                { label: "H1 (영문)", size: "text-6xl md:text-8xl", weight: "font-bold", example: "Soft Matter Alchemy", note: "48px / 72px+", font: "font-[family-name:var(--font-cormorant)]", color: "text-[#D4A843]" },
                { label: "H1 (한글)", size: "text-4xl md:text-6xl", weight: "font-extrabold", example: "숨기지 않고 보여주는 과학", note: "36px / 60px", color: "text-white" },
                { label: "H2 (한글)", size: "text-2xl md:text-4xl", weight: "font-bold", example: "끊어진 결합을 다시 잇는다", note: "24px / 36px", color: "text-white" },
                { label: "H3 (한글)", size: "text-xl md:text-2xl", weight: "font-bold", example: "성분 투명 공개", note: "20px / 24px", color: "text-[#E8C07A]" },
                { label: "Body", size: "text-base", weight: "font-normal", example: "논문 검증된 본드 리페어 에센스. Corelink-S가 모발 자연 pH 5.5에서 활성화되어 끊어진 이황결합을 재건합니다.", note: "16px", color: "text-white/50" },
                { label: "Caption", size: "text-xs", weight: "font-normal", example: "Kang et al. 2025 \u2014 p<0.0001", note: "12px", font: "font-[family-name:var(--font-cormorant)] italic", color: "text-[#E8C07A]/60" },
                { label: "Data", size: "text-sm", weight: "font-normal", example: "1-2% \u00B7 pH 5.5 \u00B7 64% reduction", note: "14px", font: "font-mono", color: "text-[#D4A843]/70" },
              ].map((item) => (
                <div key={item.label} className="pb-4">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-[10px] font-mono text-[#D4A843] shrink-0 w-24">{item.label}</span>
                    <span className="text-[10px] font-mono text-white/20">{item.note}</span>
                  </div>
                  <p className={`${item.size} ${item.weight} ${item.color} leading-tight ${item.font || ""}`}>
                    {item.example}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Packaging Typography */}
      <SectionReveal delay={0.15}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-2">패키징 타이포그래피</h2>
          <p className="text-xs text-slate mb-6">
            다크 네이비 패키징 위 골드 호일 텍스트의 실제 적용 모습.
          </p>
          <div className="rounded-3xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
            {/* Simulated packaging surface */}
            <div className="p-8 md:p-12 space-y-8">
              {/* Front label simulation */}
              <div className="max-w-sm mx-auto text-center space-y-3">
                <p className="text-4xl font-bold text-[#D4A843] font-[family-name:var(--font-cormorant)] tracking-tight">
                  pikipixi
                </p>
                <p className="text-xs tracking-[0.3em] uppercase text-[#D4A843]/40">
                  Soft Matter Alchemy
                </p>
                <div className="h-px w-16 mx-auto bg-[#D4A843]/20" />
                <p className="text-lg font-[family-name:var(--font-outfit)] text-white/80 tracking-wide">
                  Re:Link Essence
                </p>
                <p className="text-[10px] font-mono text-white/20">
                  100ml / 3.4 fl oz
                </p>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-[#D4A843]/15 to-transparent" />

              {/* Back label simulation */}
              <div className="max-w-sm mx-auto space-y-2">
                <p className="text-[9px] tracking-[0.2em] uppercase text-[#D4A843]/30 font-mono">Ingredient Transparency</p>
                <div className="flex justify-between text-xs">
                  <span className="text-white/50 font-semibold">Corelink-S</span>
                  <span className="text-[#D4A843] font-bold font-mono">1-2%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-white/50 font-semibold">Keratin Plussome</span>
                  <span className="text-[#D4A843] font-mono">최적 농도</span>
                </div>
                <p className="text-[9px] text-[#E8C07A]/30 font-[family-name:var(--font-cormorant)] italic pt-2">
                  Kang et al. 2025, Advanced Healthcare Materials
                </p>
              </div>
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-[#D4A843]/20 to-transparent" />
            <div className="px-6 py-3 text-center">
              <p className="text-[10px] text-white/15 font-mono">
                Pretendard SemiBold 9pt(라벨) + Cormorant Bold(브랜드명) + Outfit Medium(제품명) + Mono(데이터)
              </p>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Pairing Rules */}
      <SectionReveal delay={0.2}>
        <div className="mb-12">
          <h2 className="text-lg font-bold text-charcoal mb-6">서체 페어링 규칙</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Usage Table — dark */}
            <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
              <div className="p-5">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left py-2 pr-3 text-white/30 font-medium">용도</th>
                        <th className="text-left py-2 pr-3 text-white/30 font-medium">서체</th>
                        <th className="text-left py-2 text-white/30 font-medium">크기</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { use: "한글 제목", font: "Pretendard ExtraBold", size: "36-60pt" },
                        { use: "한글 본문", font: "Pretendard Regular", size: "14-18pt" },
                        { use: "영문 브랜드 디스플레이", font: "Cormorant Garamond Bold", size: "48-96pt" },
                        { use: "영문 제품명", font: "Outfit Medium, +150", size: "14-24pt" },
                        { use: "데이터/수치", font: "Monospace (font-mono)", size: "12-14pt" },
                        { use: "논문 인용", font: "Cormorant Garamond Italic", size: "10-12pt" },
                        { use: "라벨 상단", font: "Pretendard SemiBold", size: "9pt" },
                        { use: "법적 표기", font: "Pretendard Light", size: "6-7pt" },
                      ].map((row) => (
                        <tr key={row.use} className="border-b border-white/5">
                          <td className="py-2 pr-3 text-white/60 font-medium">{row.use}</td>
                          <td className="py-2 pr-3 text-white/30">{row.font}</td>
                          <td className="py-2 text-[#D4A843]/50 font-mono">{row.size}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Rules — dark */}
            <div className="space-y-4">
              <div className="rounded-xl p-4" style={{ backgroundColor: "#1B2838" }}>
                <p className="text-xs font-bold text-[#D4A843] mb-2">Option C Typography Rules</p>
                <ul className="text-xs text-white/40 space-y-1.5">
                  <li className="flex gap-2"><span className="text-[#D4A843]">&bull;</span> word-break: keep-all (단어 단위 줄바꿈)</li>
                  <li className="flex gap-2"><span className="text-[#D4A843]">&bull;</span> 한글 헤드라인: ExtraBold + leading-tight</li>
                  <li className="flex gap-2"><span className="text-[#D4A843]">&bull;</span> 영문 디스플레이: Cormorant Garamond Bold &mdash; serif 우아함</li>
                  <li className="flex gap-2"><span className="text-[#D4A843]">&bull;</span> 데이터: monospace로 정밀함 강조</li>
                  <li className="flex gap-2"><span className="text-[#D4A843]">&bull;</span> 스케일 차이를 극적으로 &mdash; H1과 Body 사이 4배 이상</li>
                </ul>
              </div>
              <div className="rounded-xl p-4 border border-red-900/20" style={{ backgroundColor: "rgba(220, 38, 38, 0.04)" }}>
                <p className="text-xs font-bold text-red-400 mb-2">Prohibited</p>
                <ul className="text-xs text-slate space-y-1">
                  <li className="line-through text-red-300/60">Noto Sans KR &mdash; 사용 금지</li>
                  <li className="line-through text-red-300/60">한글 자간 +0.1em 이상</li>
                  <li className="line-through text-red-300/60">영문과 한글 헤드라인 동일 크기</li>
                  <li className="line-through text-red-300/60">데이터에 serif 서체 사용</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Mixed Script Example — immersive dark */}
      <SectionReveal delay={0.25}>
        <div className="rounded-3xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
          <div className="h-1 bg-gradient-to-r from-[#D4A843] via-[#E8C07A] to-[#D4A843]" />
          <div className="p-8 md:p-10">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#D4A843]/40 mb-6 font-mono">
              Mixed Script Example
            </p>
            <p className="text-3xl md:text-5xl font-extrabold leading-tight text-white mb-4">
              논문 검증된{" "}
              <span className="font-[family-name:var(--font-cormorant)] text-[#D4A843] italic">
                Corelink-S
              </span>
              가
              <br />
              pH 5.5에서 활성화
            </p>
            <p className="text-xl text-[#E8C07A]/60 font-[family-name:var(--font-cormorant)] italic mb-2">
              Kang et al. 2025, Advanced Healthcare Materials
            </p>
            <p className="text-lg font-mono text-[#D4A843]/40">
              p&lt;0.0001 &middot; n=48 &middot; 이황결합 재건율 +73%
            </p>
            <div className="mt-6 pt-4 border-t border-white/5">
              <p className="text-[10px] text-white/15 font-mono">
                한글(Pretendard ExtraBold) + 기술명(Cormorant Bold Italic) + 논문(Cormorant Italic) + 데이터(Mono)
              </p>
            </div>
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
