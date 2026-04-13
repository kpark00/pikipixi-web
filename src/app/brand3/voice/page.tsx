import { SectionReveal } from "@/components/SectionReveal";

export default function VoicePage() {
  return (
    <>
      {/* Hero — dark luxury */}
      <SectionReveal>
        <div className="relative -mx-6 md:-mx-10 -mt-8 mb-12 rounded-b-3xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
          <div className="px-8 md:px-14 py-12 md:py-16">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#D4A843]/50 mb-4 font-mono">
              Voice &amp; Tone
            </p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[0.9] text-white mb-4 font-[family-name:var(--font-cormorant)]">
              The Voice of
              <br />
              <span className="text-[#D4A843]">Alchemy</span>
            </h1>
            <p className="text-sm text-white/30 leading-relaxed max-w-lg">
              pikipixi의 말하기 방식. 과학 60, 감성 40.
              정직하되 차갑지 않고, 자신감 있되 거만하지 않다.
              어둠 속의 금빛처럼 &mdash; 조용하지만 빛나는.
            </p>
          </div>
          <div className="h-[2px] bg-gradient-to-r from-transparent via-[#D4A843]/40 to-transparent" />
        </div>
      </SectionReveal>

      {/* Tone Spectrum — dark themed with gold indicator */}
      <SectionReveal delay={0.05}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">톤 스펙트럼</h2>
          <div className="rounded-2xl p-6" style={{ backgroundColor: "#1B2838" }}>
            <div className="relative h-14 mb-4">
              <div className="absolute inset-0 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#1B2838] via-[#2A3D54] via-[#D4A843]/20 to-[#E8C07A]/30" />
              </div>
              {/* Gold indicator at 57% */}
              <div className="absolute left-[57%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#D4A843] ring-4 ring-[#1B2838] shadow-[0_0_15px_rgba(212,168,67,0.3)]" />
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-white/20">차갑고 전문적</span>
              <span className="text-[#D4A843] font-bold">pikipixi (60:40)</span>
              <span className="text-[#E8C07A]/40">따뜻하고 감성적</span>
            </div>
            <p className="text-[10px] text-white/20 mt-4">
              론칭 초기는 과학 60 : 감성 40. 데이터 뷰티 타겟을 먼저 확보 후 감성 비중 점진적 확대.
            </p>
          </div>
        </div>
      </SectionReveal>

      {/* Tone Keywords — dark cards with gold */}
      <SectionReveal delay={0.1}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">톤 키워드</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* We Are — gold accents */}
            <div className="rounded-2xl p-5" style={{ backgroundColor: "#1B2838" }}>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#D4A843]/50 mb-4 font-mono">우리는</p>
              <div className="space-y-2">
                {[
                  { keyword: "정직한", desc: "데이터로 말한다" },
                  { keyword: "자신감 있는", desc: "근거가 있으니까" },
                  { keyword: "섬세한", desc: "디테일을 본다" },
                  { keyword: "위트 있는", desc: "똑똑하면서 재미있는" },
                  { keyword: "투명한", desc: "Rejection Log" },
                ].map((item) => (
                  <div key={item.keyword} className="rounded-xl px-4 py-3 flex items-baseline gap-3 border border-[#D4A843]/10" style={{ backgroundColor: "rgba(212,168,67,0.05)" }}>
                    <span className="text-sm font-bold text-[#D4A843] shrink-0">{item.keyword}</span>
                    <span className="text-xs text-white/30">{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* We Are Not — dark red accents */}
            <div className="rounded-2xl p-5" style={{ backgroundColor: "#1B2838" }}>
              <p className="text-[10px] tracking-[0.3em] uppercase text-red-400/50 mb-4 font-mono">우리는 아닌 것</p>
              <div className="space-y-2">
                {[
                  { keyword: "과장하는", desc: "\u201C기적의\u201D, \u201C혁신적인\u201D" },
                  { keyword: "거만한", desc: "\u201C우리만 할 수 있는\u201D" },
                  { keyword: "차가운", desc: "숫자만 나열하는" },
                  { keyword: "가벼운", desc: "내용 없이 톤만 재미있는" },
                  { keyword: "방어적인", desc: "\u201C다른 제품은...\u201D" },
                ].map((item) => (
                  <div key={item.keyword} className="rounded-xl px-4 py-3 flex items-baseline gap-3 border border-red-900/10" style={{ backgroundColor: "rgba(220,38,38,0.03)" }}>
                    <span className="text-sm font-bold text-red-400/60 shrink-0 line-through">{item.keyword}</span>
                    <span className="text-xs text-white/25">{item.desc}</span>
                  </div>
                ))}
              </div>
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
                message: "끊어진 결합을 다시 잇는다",
                tech: "Corelink-S (본드 리페어)",
                role: "관심 끌기 \u2014 소비자가 아는 언어",
                borderColor: "border-[#D4A843]/30",
                bgStyle: { backgroundColor: "rgba(212,168,67,0.06)" },
                orderColor: "text-[#D4A843]",
              },
              {
                order: "2차",
                message: "성분이 도달해야 할 곳에 도달한다",
                tech: "Keratin Plussome (전달체)",
                role: "차별화 \u2014 왜 우리가 다른가",
                borderColor: "border-white/10",
                bgStyle: { backgroundColor: "rgba(255,255,255,0.03)" },
                orderColor: "text-white/60",
              },
              {
                order: "서포트",
                message: "쌀 + 쌀 + 에델바이스",
                tech: "쌀 단백질 + 미강 PDRN + 에델바이스",
                role: "신뢰 보강 \u2014 원료 스토리",
                borderColor: "border-[#E8C07A]/15",
                bgStyle: { backgroundColor: "rgba(232,192,122,0.04)" },
                orderColor: "text-[#E8C07A]/60",
              },
            ].map((item) => (
              <div
                key={item.order}
                className={`rounded-xl border ${item.borderColor} p-5`}
                style={{ ...item.bgStyle, ...(item.order === "1차" ? {} : {}) }}
              >
                <div className="flex items-baseline gap-3 mb-2" style={item.order !== "1차" ? { backgroundColor: undefined } : undefined}>
                  <span className={`text-xs font-bold ${item.orderColor}`}>{item.order}</span>
                  <span className="text-sm font-medium text-charcoal">{item.message}</span>
                </div>
                <div className="flex gap-4 text-[10px] text-slate">
                  <span>{item.tech}</span>
                  <span className="text-slate/40">|</span>
                  <span>{item.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Channel Tone Adjustment — dark navy cards */}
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
              <div key={item.channel} className="rounded-xl p-5 border border-[#D4A843]/10" style={{ backgroundColor: "#1B2838" }}>
                <div className="flex items-baseline justify-between mb-3">
                  <p className="text-xs font-bold text-white">{item.channel}</p>
                  <span className="text-[10px] font-mono text-[#D4A843]">과학:감성 = {item.ratio}</span>
                </div>
                {/* Ratio bar — navy and gold */}
                <div className="flex h-2 rounded-full overflow-hidden mb-3">
                  <div
                    className="bg-white/15"
                    style={{ width: `${parseInt(item.ratio)}%` }}
                  />
                  <div
                    className="bg-[#D4A843]/40"
                    style={{ width: `${100 - parseInt(item.ratio)}%` }}
                  />
                </div>
                <p className="text-[10px] text-white/30">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Prohibited vs Allowed — dark theme */}
      <SectionReveal delay={0.25}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">표현 가이드</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Prohibited */}
            <div className="rounded-2xl p-5" style={{ backgroundColor: "#1B2838" }}>
              <p className="text-[10px] tracking-[0.3em] uppercase text-red-400/50 mb-4 font-mono">금지 표현</p>
              <div className="space-y-2">
                {[
                  { text: "\u201C혁신적인\u201D, \u201C혁명적인\u201D, \u201C기적의\u201D", reason: "과장 클레임" },
                  { text: "\u201C세계 최초\u201D, \u201C업계 유일\u201D", reason: "검증 불가 절대 표현" },
                  { text: "\u201COlaplex보다 낫다\u201D", reason: "직접 비교 법적 리스크" },
                  { text: "\u201C모발을 치료한다\u201D", reason: "의약품 클레임" },
                  { text: "\u201CPDRN이 모발을 재생한다\u201D", reason: "토피컬 근거 없음" },
                ].map((item) => (
                  <div key={item.text} className="rounded-lg px-3 py-2 border border-red-900/10" style={{ backgroundColor: "rgba(220,38,38,0.03)" }}>
                    <p className="text-xs text-white/40 line-through">{item.text}</p>
                    <p className="text-[10px] text-red-400/50">{item.reason}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Allowed */}
            <div className="rounded-2xl p-5" style={{ backgroundColor: "#1B2838" }}>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#D4A843]/50 mb-4 font-mono">허용 표현 (근거 있음)</p>
              <div className="space-y-2">
                {[
                  { text: "\u201C논문으로 검증된 본드 리페어\u201D", source: "Kang et al. 2025" },
                  { text: "\u201C손상 모발의 끊어진 결합을 재건\u201D", source: "Corelink-S 메커니즘" },
                  { text: "\u201C모발 내부까지 성분 전달\u201D", source: "Bui et al. 2025 형광 확인" },
                  { text: "\u201C단백질 유실 64% 감소\u201D", source: "Bui et al. 2025" },
                  { text: "\u201C코스맥스 독자 기술\u201D", source: "사실" },
                ].map((item) => (
                  <div key={item.text} className="rounded-lg px-3 py-2 border border-[#D4A843]/10" style={{ backgroundColor: "rgba(212,168,67,0.04)" }}>
                    <p className="text-xs text-white/60">{item.text}</p>
                    <p className="text-[10px] text-[#D4A843]/40">{item.source}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Brand Personality — immersive dark with gold */}
      <SectionReveal delay={0.3}>
        <div className="rounded-3xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
          <div className="h-1 bg-gradient-to-r from-[#D4A843] via-[#E8C07A] to-[#D4A843]" />
          <div className="p-8 md:p-10">
            <h2 className="text-xl font-bold text-white mb-6 font-[family-name:var(--font-cormorant)]">
              pikipixi가 <span className="text-[#D4A843]">사람</span>이라면
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-white/50">
              <div className="space-y-3">
                <p className="border-l-2 border-[#D4A843]/20 pl-4">자신을 소중히 여기되, 타인을 배려할 줄 안다</p>
                <p className="border-l-2 border-[#D4A843]/20 pl-4">시간이 지날수록 진가가 드러나 더욱 빛나는 사람</p>
                <p className="border-l-2 border-[#D4A843]/20 pl-4">실력은 확실한데 먼저 자랑하지 않는다</p>
              </div>
              <div className="space-y-3">
                <p className="border-l-2 border-[#E8C07A]/20 pl-4">물어보면 그때 조용히 설명해주는데, 미친 듯이 디테일하다</p>
                <p className="border-l-2 border-[#E8C07A]/20 pl-4">말투는 쉽고 밝은데 과장이 없다</p>
                <p className="border-l-2 border-[#E8C07A]/20 pl-4">자기 분야 이야기가 나오면 눈빛이 달라진다</p>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-white/5 flex flex-col sm:flex-row gap-6 text-[10px] text-white/20">
              <span><strong className="text-[#D4A843]/40">옷차림:</strong> 깔끔하게 잘 입는데 브랜드 로고가 안 보이는 옷</span>
              <span><strong className="text-[#E8C07A]/40">관계:</strong> 한 번 보면 또 보고 싶은 사람</span>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Brand Story Devices — gold icons on dark */}
      <SectionReveal delay={0.35}>
        <div className="mt-12">
          <h2 className="text-lg font-bold text-charcoal mb-6">브랜드 스토리 장치</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { name: "Rejection Log", desc: "탈락한 99개의 투명한 기록 공개", num: "01" },
              { name: "SEM Before/After", desc: "현미경이 본 시각적 증거", num: "02" },
              { name: "논문 DOI 공개", desc: "피어 리뷰 통과한 과학적 신뢰", num: "03" },
              { name: "0.001% 솔직 표기", desc: "마케팅 성분도 정직하게", num: "04" },
              { name: "이리데선트 언박싱", desc: "소프트 매터의 물리적 체험", num: "05" },
              { name: "SpectraMap 패턴", desc: "분광학에서 온 브랜드의 시각적 증거", num: "06" },
            ].map((item) => (
              <div key={item.name} className="rounded-xl px-4 py-4 border border-[#D4A843]/10" style={{ backgroundColor: "#1B2838" }}>
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-6 h-6 rounded-md bg-[#D4A843]/10 flex items-center justify-center text-[9px] font-mono text-[#D4A843]">{item.num}</span>
                  <p className="text-xs font-bold text-[#D4A843]">{item.name}</p>
                </div>
                <p className="text-[10px] text-white/30 pl-9">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
