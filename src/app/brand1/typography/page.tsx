import { SectionReveal } from "@/components/SectionReveal";

export default function TypographyPageA() {
  return (
    <>
      <SectionReveal>
        <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "#5B4A8A" }}>
          Typography
        </p>
        <h1 className="text-3xl md:text-4xl font-normal tracking-wide mb-2 font-[family-name:var(--font-cormorant)]" style={{ color: "#5B4A8A" }}>
          Typographic System
        </h1>
        <h2 className="text-xl font-bold text-charcoal mb-4">
          타이포그래피
        </h2>
        <p className="text-sm text-charcoal/70 leading-relaxed mb-12 max-w-2xl">
          연구자의 서재에서 논문과 시(詩)가 공존한다.
          Cormorant Garamond가 학술적 우아함을 이끌고, Pretendard가 한글의 명료함을 담당한다.
        </p>
      </SectionReveal>

      {/* Cormorant Garamond — HERO font, shown largest and first */}
      <SectionReveal delay={0.05}>
        <div className="mb-16">
          <div className="rounded-2xl overflow-hidden border" style={{ borderColor: "rgba(91,74,138,0.12)" }}>
            {/* Dramatic serif specimen */}
            <div className="p-8 md:p-12" style={{ backgroundColor: "rgba(91,74,138,0.04)" }}>
              <div className="flex items-baseline justify-between mb-6">
                <div>
                  <p className="text-sm font-bold text-charcoal">Cormorant Garamond</p>
                  <p className="text-xs text-charcoal/50">학술 디스플레이 / 인용 / 서브헤드 | serif</p>
                </div>
                <span className="text-[10px] font-mono px-2.5 py-1 rounded-full font-medium" style={{ backgroundColor: "rgba(91,74,138,0.1)", color: "#5B4A8A" }}>
                  Hero Typeface
                </span>
              </div>

              {/* Large dramatic italic quote */}
              <blockquote className="mb-8">
                <p className="text-4xl md:text-5xl lg:text-6xl font-normal italic leading-[1.15] font-[family-name:var(--font-cormorant)]" style={{ color: "#5B4A8A" }}>
                  The quiet confidence<br />
                  of light scattered<br />
                  through frosted glass
                </p>
                <footer className="mt-4">
                  <p className="text-sm font-[family-name:var(--font-cormorant)] tracking-wider" style={{ color: "#C5A55A" }}>
                    &mdash; Scholar{"\u2019"}s Atelier
                  </p>
                </footer>
              </blockquote>

              {/* Weight specimens */}
              <div className="pt-6 flex flex-wrap gap-8 font-[family-name:var(--font-cormorant)]" style={{ borderTop: "1px solid rgba(91,74,138,0.1)" }}>
                <span className="text-base text-charcoal/70">Regular 400</span>
                <span className="text-base italic text-charcoal/70">Italic 400</span>
                <span className="text-base font-medium text-charcoal/70">Medium 500</span>
                <span className="text-base font-semibold text-charcoal/70">SemiBold 600</span>
              </div>
            </div>

            {/* Character set */}
            <div className="px-8 md:px-12 py-4 text-xs text-charcoal/40 font-[family-name:var(--font-cormorant)] tracking-widest" style={{ backgroundColor: "rgba(91,74,138,0.02)", borderTop: "1px solid rgba(91,74,138,0.06)" }}>
              A B C D E F G H I J K L M N O P Q R S T U V W X Y Z &nbsp; a b c d e f g h i j k l m n o p q r s t u v w x y z &nbsp; 0 1 2 3 4 5 6 7 8 9
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Pretendard */}
      <SectionReveal delay={0.1}>
        <div className="mb-16">
          <div className="rounded-2xl p-6 md:p-8 border" style={{ borderColor: "rgba(91,74,138,0.08)", backgroundColor: "rgba(91,74,138,0.02)" }}>
            <div className="flex items-baseline justify-between mb-6">
              <div>
                <p className="text-sm font-bold text-charcoal">Pretendard Variable</p>
                <p className="text-xs text-charcoal/50">한글 제목 + 본문 | sans-serif</p>
              </div>
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full font-medium" style={{ backgroundColor: "rgba(91,74,138,0.08)", color: "#5B4A8A" }}>
                Primary Korean
              </span>
            </div>
            <p className="text-3xl md:text-4xl font-bold text-charcoal leading-tight mb-3">
              끊어진 결합을 다시 잇는다
            </p>
            <p className="text-lg text-charcoal/60 leading-relaxed mb-6">
              99번 탈락시키고 남은 1개. 논문 검증된 본드 리페어.
              숨기지 않고 보여주는 과학.
            </p>
            <div className="flex flex-wrap gap-6 text-charcoal/60">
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
      </SectionReveal>

      {/* Outfit */}
      <SectionReveal delay={0.12}>
        <div className="mb-16">
          <div className="rounded-2xl p-6 md:p-8 border" style={{ borderColor: "rgba(197,165,90,0.15)", backgroundColor: "rgba(197,165,90,0.03)" }}>
            <div className="flex items-baseline justify-between mb-6">
              <div>
                <p className="text-sm font-bold text-charcoal">Outfit</p>
                <p className="text-xs text-charcoal/50">영문 브랜드명 | geometric sans-serif</p>
              </div>
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full font-medium" style={{ backgroundColor: "rgba(197,165,90,0.1)", color: "#9E7F38" }}>
                Brand Display
              </span>
            </div>
            <p className="text-5xl font-bold text-charcoal leading-tight mb-2 font-[family-name:var(--font-outfit)] tracking-tight">
              pikipixi
            </p>
            <p className="text-2xl text-charcoal/50 font-[family-name:var(--font-outfit)] tracking-wide mb-6">
              Re:Link Essence &middot; Re:Link Mist
            </p>
            <div className="flex flex-wrap gap-6 font-[family-name:var(--font-outfit)] text-charcoal/60">
              <span className="text-sm font-light">Light 300</span>
              <span className="text-sm font-normal">Regular 400</span>
              <span className="text-sm font-medium">Medium 500</span>
              <span className="text-sm font-semibold">SemiBold 600</span>
              <span className="text-sm font-bold">Bold 700</span>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Serif + Sans Contrast */}
      <SectionReveal delay={0.13}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-2">세리프 + 산세리프 대비</h2>
          <p className="text-xs font-[family-name:var(--font-cormorant)] italic mb-6" style={{ color: "#5B4A8A" }}>
            The interplay between intellectual elegance and modern clarity
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 rounded-2xl overflow-hidden border" style={{ borderColor: "rgba(91,74,138,0.1)" }}>
            {/* Serif side */}
            <div className="p-8" style={{ backgroundColor: "rgba(91,74,138,0.04)" }}>
              <p className="text-[10px] tracking-[0.3em] uppercase mb-4" style={{ color: "#C5A55A" }}>Serif</p>
              <p className="text-3xl font-[family-name:var(--font-cormorant)] italic leading-snug" style={{ color: "#5B4A8A" }}>
                Peer-Reviewed<br />Bond Repair
              </p>
              <p className="text-xs text-charcoal/40 mt-4 font-[family-name:var(--font-cormorant)]">
                Cormorant Garamond Italic &mdash; 논문 인용, 부제, 학술 디스플레이
              </p>
            </div>
            {/* Sans side */}
            <div className="p-8 border-l" style={{ borderColor: "rgba(91,74,138,0.1)" }}>
              <p className="text-[10px] tracking-[0.3em] uppercase mb-4" style={{ color: "#C5A55A" }}>Sans-Serif</p>
              <p className="text-3xl font-bold text-charcoal leading-snug">
                논문 검증된<br />본드 리페어
              </p>
              <p className="text-xs text-charcoal/40 mt-4">
                Pretendard Bold &mdash; 한글 헤드라인, 핵심 메시지
              </p>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Academic Document Typography */}
      <SectionReveal delay={0.15}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-2">학술 문서 타이포그래피</h2>
          <p className="text-xs font-[family-name:var(--font-cormorant)] italic mb-6" style={{ color: "#5B4A8A" }}>
            Academic Document Typography — how papers, citations, and data appear
          </p>

          <div className="rounded-2xl p-6 md:p-8 border" style={{ borderColor: "rgba(91,74,138,0.1)", backgroundColor: "rgba(91,74,138,0.02)" }}>
            {/* Paper title style */}
            <div className="mb-6 pb-6" style={{ borderBottom: "1px solid rgba(91,74,138,0.08)" }}>
              <p className="text-xs tracking-[0.3em] uppercase mb-2" style={{ color: "#C5A55A" }}>Paper Title</p>
              <p className="text-xl md:text-2xl font-[family-name:var(--font-cormorant)] font-medium leading-tight" style={{ color: "#5B4A8A" }}>
                pH-Responsive Disulfide Bond Crosslinking Agent for Repair
                of Chemically Damaged Hair
              </p>
            </div>
            {/* Authors & journal */}
            <div className="mb-6 pb-6" style={{ borderBottom: "1px solid rgba(91,74,138,0.08)" }}>
              <p className="text-xs tracking-[0.3em] uppercase mb-2" style={{ color: "#C5A55A" }}>Citation</p>
              <p className="text-sm font-[family-name:var(--font-cormorant)]" style={{ color: "#5B4A8A" }}>
                Kang, J. et al.
              </p>
              <p className="text-sm font-[family-name:var(--font-cormorant)] italic text-charcoal/50">
                Advanced Healthcare Materials, 2025
              </p>
              <p className="text-xs font-mono text-charcoal/30 mt-1">
                DOI: 10.1002/adhm.202503538
              </p>
            </div>
            {/* Data highlight */}
            <div>
              <p className="text-xs tracking-[0.3em] uppercase mb-2" style={{ color: "#C5A55A" }}>Key Finding</p>
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-[family-name:var(--font-cormorant)] font-medium" style={{ color: "#5B4A8A" }}>
                  p&lt;0.0001
                </span>
                <span className="text-sm text-charcoal/50">
                  통계적 유의성 — Corelink-S vs 대조군
                </span>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Type Scale */}
      <SectionReveal delay={0.18}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-2">타입 스케일</h2>
          <p className="text-xs text-charcoal/50 mb-6">
            한국어 헤드라인은 영문 대비 한 단계 작게. word-break: keep-all 필수.
          </p>
          <div className="space-y-4 border-l-2 pl-6" style={{ borderColor: "rgba(91,74,138,0.15)" }}>
            {[
              { label: "Display (EN)", size: "text-4xl md:text-5xl", weight: "font-normal", example: "The Science of Beautiful Hair", note: "36px / 48px \u2014 Cormorant Garamond", font: "font-[family-name:var(--font-cormorant)]" },
              { label: "H1 (\uD55C\uAE00)", size: "text-3xl md:text-5xl", weight: "font-bold", example: "\uC228\uAE30\uC9C0 \uC54A\uACE0 \uBCF4\uC5EC\uC8FC\uB294 \uACFC\uD559", note: "30px / 48px", font: "" },
              { label: "H2 (\uD55C\uAE00)", size: "text-2xl md:text-3xl", weight: "font-bold", example: "\uB04A\uC5B4\uC9C4 \uACB0\uD569\uC744 \uB2E4\uC2DC \uC787\uB294\uB2E4", note: "24px / 30px", font: "" },
              { label: "H3 (\uD55C\uAE00)", size: "text-xl", weight: "font-bold", example: "\uC131\uBD84 \uD22C\uBA85 \uACF5\uAC1C", note: "20px", font: "" },
              { label: "Body (\uD55C\uAE00)", size: "text-base", weight: "font-normal", example: "\uB17C\uBB38 \uAC80\uC99D\uB41C \uBCF8\uB4DC \uB9AC\uD398\uC5B4 \uC5D0\uC13C\uC2A4. Corelink-S\uAC00 \uBAA8\uBC1C \uC790\uC5F0 pH 5.5\uC5D0\uC11C \uD65C\uC131\uD654\uB418\uC5B4 \uB04A\uC5B4\uC9C4 \uC774\uD669\uACB0\uD569\uC744 \uC7AC\uAC74\uD569\uB2C8\uB2E4.", note: "16px", font: "" },
              { label: "Citation", size: "text-sm", weight: "font-normal", example: "Kang et al. 2025, Adv. Healthcare Mater. \u2014 p<0.0001", note: "14px \u2014 Cormorant Italic", font: "font-[family-name:var(--font-cormorant)] italic" },
              { label: "Caption", size: "text-xs", weight: "font-normal", example: "DOI: 10.1002/adhm.202503538", note: "12px", font: "" },
            ].map((item) => (
              <div key={item.label} className="pb-4">
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="text-[10px] font-mono shrink-0 w-28" style={{ color: "#5B4A8A" }}>{item.label}</span>
                  <span className="text-[10px] font-mono text-charcoal/40">{item.note}</span>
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
      <SectionReveal delay={0.2}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">서체 페어링 규칙</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Usage Table */}
            <div className="overflow-x-auto rounded-xl border" style={{ borderColor: "rgba(91,74,138,0.1)" }}>
              <table className="w-full text-xs">
                <thead>
                  <tr style={{ backgroundColor: "rgba(91,74,138,0.04)" }}>
                    <th className="text-left py-2.5 px-3 text-charcoal/50 font-medium">용도</th>
                    <th className="text-left py-2.5 px-3 text-charcoal/50 font-medium">서체</th>
                    <th className="text-left py-2.5 px-3 text-charcoal/50 font-medium">크기</th>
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
                    <tr key={row.use} className="border-t" style={{ borderColor: "rgba(91,74,138,0.06)" }}>
                      <td className="py-2 px-3 text-charcoal font-medium">{row.use}</td>
                      <td className="py-2 px-3 text-charcoal/60">{row.font}</td>
                      <td className="py-2 px-3 text-charcoal/60 font-mono">{row.size}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Rules */}
            <div className="space-y-4">
              <div className="rounded-xl p-4 border" style={{ borderColor: "rgba(91,74,138,0.12)", backgroundColor: "rgba(91,74,138,0.03)" }}>
                <p className="text-xs font-bold mb-1" style={{ color: "#5B4A8A" }}>Scholar{"\u2019"}s Atelier Typography Rules</p>
                <ul className="text-xs text-charcoal/60 space-y-1">
                  <li>Cormorant Garamond = 영문 디스플레이/인용의 핵심 서체</li>
                  <li>한글 본문은 Pretendard (세리프 한글 폰트 사용 금지)</li>
                  <li>word-break: keep-all (단어 단위 줄바꿈)</li>
                  <li>tracking: Cormorant +200, Outfit +150, 한글 0</li>
                  <li>영문 Cormorant + 한글 Pretendard Bold 혼합 가능</li>
                </ul>
              </div>
              <div className="rounded-xl p-4 border" style={{ borderColor: "rgba(197,165,90,0.15)", backgroundColor: "rgba(197,165,90,0.03)" }}>
                <p className="text-xs font-bold mb-1" style={{ color: "#9E7F38" }}>Prohibited</p>
                <ul className="text-xs text-charcoal/60 space-y-1">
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

      {/* Mixed Script Example — Deep Iris bg, NOT charcoal */}
      <SectionReveal delay={0.25}>
        <div className="rounded-2xl p-8 text-white" style={{ backgroundColor: "#5B4A8A" }}>
          <p className="text-xs tracking-[0.3em] uppercase mb-5" style={{ color: "#C5A55A" }}>
            Mixed Script Example
          </p>
          <p className="text-xl font-[family-name:var(--font-cormorant)] tracking-wide mb-2" style={{ color: "#C5A55A" }}>
            Peer-Reviewed Bond Repair
          </p>
          <p className="text-3xl font-bold leading-tight mb-3">
            논문 검증된 <span className="font-[family-name:var(--font-outfit)]">Corelink-S</span>가
            pH 5.5에서 활성화
          </p>
          <p className="text-sm text-white/50 font-[family-name:var(--font-cormorant)] italic">
            Kang et al. 2025, Advanced Healthcare Materials &mdash; p&lt;0.0001
          </p>
          <div className="mt-5 pt-4 flex flex-wrap gap-6 text-[10px] text-white/30 font-mono" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
            <span>Cormorant Medium (subhead)</span>
            <span>Pretendard Bold (headline)</span>
            <span>Outfit (tech name)</span>
            <span>Cormorant Italic (citation)</span>
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
