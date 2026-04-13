import { SectionReveal } from "@/components/SectionReveal";

export default function VoicePageA() {
  return (
    <>
      <SectionReveal>
        <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "#5B4A8A" }}>
          Voice & Tone
        </p>
        <h1 className="text-3xl md:text-4xl font-normal tracking-wide mb-2 font-[family-name:var(--font-cormorant)]" style={{ color: "#5B4A8A" }}>
          How We Speak
        </h1>
        <h2 className="text-xl font-bold text-charcoal mb-4">
          보이스 & 톤
        </h2>
        <p className="text-sm text-charcoal/70 leading-relaxed mb-4 max-w-2xl">
          연구자의 서재에서 말하듯. 과학 60, 감성 40.
          정직하되 차갑지 않고, 자신감 있되 거만하지 않다.
        </p>
        <p className="text-xs font-[family-name:var(--font-cormorant)] italic mb-12" style={{ color: "#5B4A8A" }}>
          The voice of a scholar who loves their work &mdash; precise, warm, never condescending.
        </p>
      </SectionReveal>

      {/* Tone Spectrum — Deep Iris/Gold, NOT teal/coral */}
      <SectionReveal delay={0.05}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">톤 스펙트럼</h2>
          <div className="rounded-2xl p-6 border" style={{ borderColor: "rgba(91,74,138,0.1)", backgroundColor: "rgba(91,74,138,0.02)" }}>
            <div className="relative h-14 mb-4">
              <div className="absolute inset-0 rounded-full overflow-hidden" style={{ background: "linear-gradient(to right, rgba(91,74,138,0.2), rgba(197,165,90,0.15), rgba(91,74,138,0.2))" }} />
              <div className="absolute left-[57%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full ring-4 ring-white shadow-lg" style={{ backgroundColor: "#5B4A8A" }} />
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-charcoal/50">차갑고 전문적</span>
              <span className="font-bold" style={{ color: "#5B4A8A" }}>pikipixi (60:40)</span>
              <span className="text-charcoal/50">따뜻하고 감성적</span>
            </div>
            <p className="text-[10px] text-charcoal/50 mt-4 font-[family-name:var(--font-cormorant)] italic">
              Launch positioning: Science 60 : Sensibility 40. Capture data-beauty audience first, gradually expand emotional range.
            </p>
          </div>
        </div>
      </SectionReveal>

      {/* Tone Keywords — Scholar framing */}
      <SectionReveal delay={0.1}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-2">톤 키워드</h2>
          <p className="text-xs font-[family-name:var(--font-cormorant)] italic mb-6" style={{ color: "#5B4A8A" }}>
            The scholar{"\u2019"}s vocabulary
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* We Are */}
            <div className="space-y-3">
              <p className="text-xs tracking-[0.3em] uppercase mb-2" style={{ color: "#5B4A8A" }}>우리는</p>
              {[
                { keyword: "정직한", desc: "데이터로 말한다" },
                { keyword: "자신감 있는", desc: "근거가 있으니까" },
                { keyword: "섬세한", desc: "디테일을 본다" },
                { keyword: "위트 있는", desc: "똑똑하면서 재미있는" },
                { keyword: "투명한", desc: "Rejection Log" },
              ].map((item) => (
                <div key={item.keyword} className="rounded-xl px-4 py-3 flex items-baseline gap-3 border" style={{ borderColor: "rgba(91,74,138,0.1)", backgroundColor: "rgba(91,74,138,0.03)" }}>
                  <span className="text-sm font-bold shrink-0" style={{ color: "#5B4A8A" }}>{item.keyword}</span>
                  <span className="text-xs text-charcoal/60">{item.desc}</span>
                </div>
              ))}
            </div>

            {/* We Are Not */}
            <div className="space-y-3">
              <p className="text-xs tracking-[0.3em] uppercase mb-2" style={{ color: "#9E7F38" }}>우리는 아닌 것</p>
              {[
                { keyword: "과장하는", desc: "\u201C기적의\u201D, \u201C혁신적인\u201D" },
                { keyword: "거만한", desc: "\u201C우리만 할 수 있는\u201D" },
                { keyword: "차가운", desc: "숫자만 나열하는" },
                { keyword: "가벼운", desc: "내용 없이 톤만 재미있는" },
                { keyword: "방어적인", desc: "\u201C다른 제품은...\u201D" },
              ].map((item) => (
                <div key={item.keyword} className="rounded-xl px-4 py-3 flex items-baseline gap-3 border" style={{ borderColor: "rgba(197,165,90,0.12)", backgroundColor: "rgba(197,165,90,0.03)" }}>
                  <span className="text-sm font-bold shrink-0 line-through" style={{ color: "#9E7F38" }}>{item.keyword}</span>
                  <span className="text-xs text-charcoal/60">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Communication Structure */}
      <SectionReveal delay={0.15}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">커뮤니케이션 구조</h2>
          <div className="space-y-3">
            {[
              {
                order: "1차",
                orderEn: "Primary",
                message: "끊어진 결합을 다시 잇는다",
                tech: "Corelink-S (본드 리페어)",
                role: "관심 끌기 \u2014 소비자가 아는 언어",
              },
              {
                order: "2차",
                orderEn: "Secondary",
                message: "성분이 도달해야 할 곳에 도달한다",
                tech: "Keratin Plussome (전달체)",
                role: "차별화 \u2014 왜 우리가 다른가",
              },
              {
                order: "서포트",
                orderEn: "Support",
                message: "쌀 + 쌀 + 에델바이스",
                tech: "쌀 단백질 + 미강 PDRN + 에델바이스",
                role: "신뢰 보강 \u2014 원료 스토리",
              },
            ].map((item) => (
              <div key={item.order} className="rounded-xl border p-4" style={{ borderColor: "rgba(91,74,138,0.1)", backgroundColor: "rgba(91,74,138,0.02)" }}>
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="text-xs font-bold text-charcoal">{item.order}</span>
                  <span className="text-[10px] font-[family-name:var(--font-cormorant)] italic" style={{ color: "#5B4A8A" }}>{item.orderEn}</span>
                  <span className="text-sm font-medium text-charcoal flex-1">{item.message}</span>
                </div>
                <div className="flex gap-4 text-[10px] text-charcoal/50">
                  <span>{item.tech}</span>
                  <span>{item.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Channel Tone — Warm Linen/Iris tints */}
      <SectionReveal delay={0.2}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">채널별 톤 조정</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { channel: "자사몰 / 상세페이지", ratio: "70:30", desc: "데이터, 그래프, 비교 실험 전면. Rejection Log 공개." },
              { channel: "인스타그램", ratio: "50:50", desc: "비주얼 먼저, 캡션에 데이터 한 줄." },
              { channel: "올리브영 상세페이지", ratio: "60:40", desc: "성분 분석 유저(화해) 겨냥. 핵심 데이터 3개 한눈에." },
              { channel: "유튜브 / 틱톡", ratio: "40:60", desc: "과학 콘텐츠를 시각적으로. 현미경 영상, 비교 실험." },
            ].map((item) => (
              <div key={item.channel} className="rounded-xl p-4 border" style={{ borderColor: "rgba(91,74,138,0.08)", backgroundColor: "rgba(91,74,138,0.02)" }}>
                <div className="flex items-baseline justify-between mb-2">
                  <p className="text-xs font-bold text-charcoal">{item.channel}</p>
                  <span className="text-[10px] font-mono" style={{ color: "#5B4A8A" }}>과학:감성 = {item.ratio}</span>
                </div>
                {/* Mini ratio bar — iris/gold instead of teal/coral */}
                <div className="flex h-1.5 rounded-full overflow-hidden mb-2">
                  <div
                    style={{ width: `${parseInt(item.ratio)}%`, backgroundColor: "#5B4A8A" }}
                  />
                  <div
                    style={{ width: `${100 - parseInt(item.ratio)}%`, backgroundColor: "#C5A55A" }}
                  />
                </div>
                <p className="text-[10px] text-charcoal/50">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Prohibited vs Allowed — Scholar framing */}
      <SectionReveal delay={0.25}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">표현 가이드</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Prohibited */}
            <div>
              <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#9E7F38" }}>금지 표현</p>
              <div className="space-y-2">
                {[
                  { text: "\u201C혁신적인\u201D, \u201C혁명적인\u201D, \u201C기적의\u201D", reason: "과장 클레임" },
                  { text: "\u201C세계 최초\u201D, \u201C업계 유일\u201D", reason: "검증 불가 절대 표현" },
                  { text: "\u201COlaplex보다 낫다\u201D", reason: "직접 비교 법적 리스크" },
                  { text: "\u201C모발을 치료한다\u201D", reason: "의약품 클레임" },
                  { text: "\u201CPDRN이 모발을 재생한다\u201D", reason: "토피컬 근거 없음" },
                ].map((item) => (
                  <div key={item.text} className="rounded-lg px-3 py-2 border" style={{ borderColor: "rgba(197,165,90,0.12)", backgroundColor: "rgba(197,165,90,0.03)" }}>
                    <p className="text-xs text-charcoal line-through">{item.text}</p>
                    <p className="text-[10px]" style={{ color: "#9E7F38" }}>{item.reason}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Allowed */}
            <div>
              <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#5B4A8A" }}>허용 표현 (근거 있음)</p>
              <div className="space-y-2">
                {[
                  { text: "\u201C논문으로 검증된 본드 리페어\u201D", source: "Kang et al. 2025" },
                  { text: "\u201C손상 모발의 끊어진 결합을 재건\u201D", source: "Corelink-S 메커니즘" },
                  { text: "\u201C모발 내부까지 성분 전달\u201D", source: "Bui et al. 2025 형광 확인" },
                  { text: "\u201C단백질 유실 64% 감소\u201D", source: "Bui et al. 2025" },
                  { text: "\u201C코스맥스 독자 기술\u201D", source: "사실" },
                ].map((item) => (
                  <div key={item.text} className="rounded-lg px-3 py-2 border" style={{ borderColor: "rgba(91,74,138,0.1)", backgroundColor: "rgba(91,74,138,0.03)" }}>
                    <p className="text-xs text-charcoal">{item.text}</p>
                    <p className="text-[10px]" style={{ color: "#5B4A8A" }}>{item.source}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Brand Personality — Deep Iris bg, NOT charcoal */}
      <SectionReveal delay={0.3}>
        <div className="rounded-2xl p-6 md:p-8 text-white" style={{ backgroundColor: "#5B4A8A" }}>
          <h2 className="text-lg font-bold mb-2">pikipixi가 사람이라면</h2>
          <p className="text-xs font-[family-name:var(--font-cormorant)] italic mb-5" style={{ color: "#C5A55A" }}>
            If pikipixi were a person
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-white/70">
            <div className="space-y-3">
              <p>자신을 소중히 여기되, 타인을 배려할 줄 안다</p>
              <p>시간이 지날수록 진가가 드러나 더욱 빛나는 사람</p>
              <p>실력은 확실한데 먼저 자랑하지 않는다</p>
            </div>
            <div className="space-y-3">
              <p>물어보면 그때 조용히 설명해주는데, 미친 듯이 디테일하다</p>
              <p>말투는 쉽고 밝은데 과장이 없다</p>
              <p>자기 분야 이야기가 나오면 눈빛이 달라진다</p>
            </div>
          </div>
          <div className="mt-5 pt-4 flex flex-wrap gap-6 text-[10px] text-white/40" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
            <span><strong className="text-white/60">옷차림:</strong> 깔끔하게 잘 입는데 브랜드 로고가 안 보이는 옷</span>
            <span><strong className="text-white/60">서재:</strong> 정리되어 있지만 책이 꽂히지 않은 빈자리가 없는</span>
            <span><strong className="text-white/60">관계:</strong> 한 번 보면 또 보고 싶은 사람</span>
          </div>
        </div>
      </SectionReveal>

      {/* Brand Story Devices — Gold accents */}
      <SectionReveal delay={0.35}>
        <div className="mt-12">
          <h2 className="text-lg font-bold text-charcoal mb-2">브랜드 스토리 장치</h2>
          <p className="text-xs font-[family-name:var(--font-cormorant)] italic mb-6" style={{ color: "#5B4A8A" }}>
            Story devices that build trust and curiosity
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { name: "Rejection Log", desc: "탈락한 99개의 투명한 기록 공개" },
              { name: "SEM Before/After", desc: "현미경이 본 시각적 증거" },
              { name: "논문 DOI 공개", desc: "피어 리뷰 통과한 과학적 신뢰" },
              { name: "0.001% 솔직 표기", desc: "마케팅 성분도 정직하게" },
              { name: "이리데선트 언박싱", desc: "소프트 매터의 물리적 체험" },
              { name: "SpectraMap 패턴", desc: "분광학에서 온 브랜드의 시각적 증거" },
            ].map((item) => (
              <div key={item.name} className="rounded-xl px-4 py-3 border" style={{ borderColor: "rgba(197,165,90,0.15)", backgroundColor: "rgba(197,165,90,0.03)" }}>
                <p className="text-xs font-bold text-charcoal mb-1">{item.name}</p>
                <p className="text-[10px] text-charcoal/50">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
