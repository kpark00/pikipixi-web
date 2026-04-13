import { SectionReveal } from "@/components/SectionReveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

export default function PackagingPage() {
  return (
    <>
      {/* Hero — immersive dark luxury */}
      <SectionReveal>
        <div className="relative -mx-6 md:-mx-10 -mt-8 mb-12 rounded-b-3xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
          {/* Subtle gold ambient glow */}
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 30% 70%, rgba(212,168,67,0.06) 0%, transparent 50%)" }} />
          <div className="relative px-8 md:px-14 py-14 md:py-20">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#D4A843]/50 mb-4 font-mono">
              Packaging
            </p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[0.9] text-white mb-4 font-[family-name:var(--font-cormorant)]">
              Dark Amber
              <br />
              <span className="text-[#D4A843]">Alchemy</span>
            </h1>
            <p className="text-sm text-white/30 leading-relaxed max-w-lg">
              다크 앰버 유리의 연금술. 어둠 속에서 골든 글로우가 빛나는 럭셔리.
              촉각적 어둠으로 &#8361;45,000의 가치를 손끝에서 느끼게 한다.
            </p>
            <p className="text-[10px] text-[#D4A843]/30 mt-4 font-[family-name:var(--font-cormorant)] italic">
              세 옵션 중 가장 높은 패키징 비용, 가장 강한 럭셔리 인상.
            </p>
          </div>
          <div className="h-[2px] bg-gradient-to-r from-transparent via-[#D4A843]/40 to-transparent" />
        </div>
      </SectionReveal>

      {/* Container Specs */}
      <SectionReveal delay={0.05}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">용기 스펙</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Essence */}
            <div className="rounded-3xl overflow-hidden border border-[#D4A843]/10" style={{ backgroundColor: "#1B2838" }}>
              <ImagePlaceholder
                alt="Re:Link Essence 다크 앰버 유리 펌프 병 — 골드 펌프, 네이비 러버캡, 드라마틱 사이드 라이팅"
                prompt="Single dark amber glass pump bottle 100ml, golden essence visible as warm glow inside dark amber glass, gold metallic pump mechanism catching light, matte rubber-coated Midnight Navy cap with soft-touch finish, dramatic side lighting on black matte surface creating gold reflections, luxurious dark moody atmosphere, one single beam of warm gold light from left, Korean luxury beauty product editorial, 4K"
                aspect="landscape"
                bgColor="linear-gradient(135deg, #1B2838 0%, #2A3D54 30%, #D4A843 50%, #2A3D54 70%, #1B2838 100%)"
              />
              <div className="p-6">
                <div className="flex items-baseline gap-3 mb-4">
                  <p className="text-lg font-bold text-[#D4A843] font-[family-name:var(--font-cormorant)]">Re:Link Essence</p>
                  <span className="text-[10px] text-white/20 font-mono">&#8361;45,000</span>
                </div>
                <div className="space-y-2 text-xs">
                  {[
                    { label: "용량", value: "100ml" },
                    { label: "용기", value: "다크 앰버 유리 (UV 차단 + 골든 글로우)" },
                    { label: "디스펜서", value: "펌프 \u2014 골드 메탈 마감" },
                    { label: "캡", value: "매트 러버 코팅 (Midnight Navy #1B2838)" },
                    { label: "제형 색상", value: "골든 아이보리 (#F0E0C8) \u2192 앰버 글로우" },
                    { label: "높이", value: "약 150mm (캡 포함)" },
                  ].map((spec) => (
                    <div key={spec.label} className="flex justify-between border-b border-white/5 pb-1">
                      <span className="text-white/25">{spec.label}</span>
                      <span className="text-white/60 font-medium text-right">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Mist */}
            <div className="rounded-3xl overflow-hidden border border-[#D4A843]/10" style={{ backgroundColor: "#1B2838" }}>
              <ImagePlaceholder
                alt="Re:Link Mist 다크 앰버 유리 스프레이 병 — 골드 노즐, 네이비 러버캡, 미드나잇 분위기"
                prompt="Single dark amber glass spray mist bottle 100ml, translucent liquid visible as subtle golden glow through dark amber glass, gold metallic spray nozzle with fine mist detail, matte rubber-coated Midnight Navy cap with soft-touch texture, dramatic lighting on black velvet surface, gold light beam catching the glass curvature, luxury Korean beauty product editorial photography, 4K"
                aspect="landscape"
                bgColor="linear-gradient(135deg, #1B2838 0%, #2A3D54 30%, #E8C07A 50%, #2A3D54 70%, #1B2838 100%)"
              />
              <div className="p-6">
                <div className="flex items-baseline gap-3 mb-4">
                  <p className="text-lg font-bold text-[#E8C07A] font-[family-name:var(--font-cormorant)]">Re:Link Mist</p>
                  <span className="text-[10px] text-white/20 font-mono">&#8361;39,000</span>
                </div>
                <div className="space-y-2 text-xs">
                  {[
                    { label: "용량", value: "100ml" },
                    { label: "용기", value: "다크 앰버 유리 (UV 차단)" },
                    { label: "디스펜서", value: "파인 미스트 스프레이 \u2014 골드 메탈 마감" },
                    { label: "캡", value: "매트 러버 코팅 (Midnight Navy #1B2838)" },
                    { label: "제형 색상", value: "투명 무색 \u2192 앰버 톤 투과" },
                    { label: "높이", value: "약 160mm (캡 포함)" },
                  ].map((spec) => (
                    <div key={spec.label} className="flex justify-between border-b border-white/5 pb-1">
                      <span className="text-white/25">{spec.label}</span>
                      <span className="text-white/60 font-medium text-right">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Materials & Tactile Luxury — immersive */}
      <SectionReveal delay={0.1}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-2">소재 &amp; 촉각적 럭셔리</h2>
          <p className="text-xs text-slate mb-6">
            고급 시계 박스나 럭셔리 향수를 여는 순간의 촉각 경험을 헤어케어로 가져온다.
          </p>
          <div className="space-y-3">
            {[
              {
                material: "다크 앰버 유리",
                feel: "\u201C묵직하고 깊은 유리의 촉감\u201D",
                why: "투명 유리의 반전 \u2014 제형을 완전히 노출하지 않고 골든 글로우로 암시. 약병/위스키 글라스의 럭셔리 코드. 손에 잡는 순간 무게감이 가격을 설명한다.",
                icon: "01",
              },
              {
                material: "매트 러버 코팅 캡 (Midnight Navy)",
                feel: "\u201C무광 러버 코팅의 묵직한 그립감 \u2014 벨벳처럼 부드러운 촉감\u201D",
                why: "앰버 유리(차가움)와 러버 캡(부드러움)의 촉각 대비. 최대 촉각 럭셔리(tactile luxury). 손에 잡는 순간 프리미엄. 캡을 돌리는 순간의 저항감도 계산한다.",
                icon: "02",
              },
              {
                material: "골드 메탈 펌프/노즐",
                feel: "\u201C정밀한 금속 촉감 + 시각적 화려함\u201D",
                why: "Transmute Gold 컬러의 물리적 구현. 앰버 유리 + 네이비 캡 + 골드 펌프의 3소재 조합. 한 번 누를 때마다 정밀하게 제어되는 메커니즘.",
                icon: "03",
              },
              {
                material: "소프트 터치 라미네이션 박스 (Midnight Navy)",
                feel: "\u201C부드러운 종이의 고급감 \u2014 손끝에 밀착되는 벨벳 매트\u201D",
                why: "Midnight Navy 전면 + Transmute Gold 호일 엠보싱. 어둠 위의 빛 = 연금술적 변환의 첫 인상. 엠보싱 깊이 0.3mm, 빛이 비스듬히 비추면 골드가 살아난다.",
                icon: "04",
              },
              {
                material: "이리데선트 포일 (박스 내부)",
                feel: "\u201C박스를 열면 빛의 스펙트럼이 펼쳐진다\u201D",
                why: "분광학 DNA의 물리적 체험. 다크 외부 \u2192 스펙트럼 내부. 상전이의 언박싱 버전. 열리는 순간 무지개빛이 각도에 따라 변하며 눈앞에서 과학이 마법이 된다.",
                icon: "05",
              },
              {
                material: "아이보리 코튼 120gsm 카드 + 골드 텍스트",
                feel: "\u201C종이의 질감을 느끼며 읽는 Rejection Log\u201D",
                why: "Ivory Cream (#FAF5EF) 종이 + Transmute Gold 인쇄. 디지털이 아닌 물리적 투명성. 캘리그래피급 인쇄 품질. 99번 탈락의 기록을 손으로 만진다.",
                icon: "06",
              },
            ].map((item) => (
              <div key={item.material} className="rounded-xl overflow-hidden border border-[#D4A843]/10" style={{ backgroundColor: "#1B2838" }}>
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-64 shrink-0 p-5 border-b md:border-b-0 md:border-r border-white/5">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-7 h-7 rounded-lg bg-[#D4A843]/10 flex items-center justify-center text-[10px] font-mono text-[#D4A843]">{item.icon}</span>
                      <p className="text-xs font-bold text-white">{item.material}</p>
                    </div>
                    <p className="text-[10px] text-[#E8C07A]/50 italic leading-relaxed">{item.feel}</p>
                  </div>
                  <div className="flex-1 p-5">
                    <p className="text-xs text-white/40 leading-relaxed">{item.why}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Label Layout — dark */}
      <SectionReveal delay={0.15}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">라벨 디자인</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Front label */}
            <div className="rounded-2xl overflow-hidden border border-[#D4A843]/10">
              <div className="px-4 py-2 border-b border-white/5" style={{ backgroundColor: "rgba(212,168,67,0.03)" }}>
                <p className="text-[10px] font-mono text-[#D4A843]/40">Front Label</p>
              </div>
              <div className="p-8 space-y-4 text-center" style={{ backgroundColor: "#1B2838" }}>
                <p className="text-2xl font-bold tracking-tight text-[#D4A843] font-[family-name:var(--font-cormorant)]">
                  pikipixi
                </p>
                <p className="text-sm font-bold text-white/80 font-[family-name:var(--font-outfit)]">Re:Link Essence</p>
                <div className="flex justify-center gap-2">
                  <span className="text-[9px] px-2 py-0.5 rounded-full border border-[#D4A843]/20 text-[#D4A843]/60">
                    Corelink-S
                  </span>
                  <span className="text-[9px] px-2 py-0.5 rounded-full border border-[#D4A843]/20 text-[#D4A843]/60">
                    K-Plussome
                  </span>
                </div>
                <p className="text-[10px] text-white/20 font-mono">100ml / 3.4 fl oz</p>
              </div>
            </div>

            {/* Back label — transparency */}
            <div className="rounded-2xl overflow-hidden border border-[#D4A843]/10">
              <div className="px-4 py-2 border-b border-white/5" style={{ backgroundColor: "rgba(212,168,67,0.03)" }}>
                <p className="text-[10px] font-mono text-[#D4A843]/40">Back Label &mdash; Ingredient Transparency</p>
              </div>
              <div className="p-6 space-y-3 text-[10px]" style={{ backgroundColor: "#1B2838" }}>
                <p className="text-[9px] tracking-[0.2em] uppercase text-[#D4A843]/30 font-mono mb-3">
                  Ingredient Transparency
                </p>
                <div className="space-y-1.5">
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span className="text-white/60 font-medium">Corelink-S</span>
                    <span className="text-[#D4A843] font-bold font-mono">1-2%</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span className="text-white/60 font-medium">Keratin Plussome</span>
                    <span className="text-[#D4A843] font-mono">최적 농도</span>
                  </div>
                  <div className="border-t border-dashed border-white/10 my-3" />
                  <p className="text-[9px] text-white/20 italic">아래 성분 0.001% &mdash; 마케팅 수준</p>
                  <div className="flex justify-between text-white/20">
                    <span>쌀 단백질</span>
                    <span className="font-mono">0.001%</span>
                  </div>
                  <div className="flex justify-between text-white/20">
                    <span>미강 PDRN</span>
                    <span className="font-mono">0.001%</span>
                  </div>
                  <div className="flex justify-between text-white/20">
                    <span>에델바이스</span>
                    <span className="font-mono">0.001%</span>
                  </div>
                </div>
                <div className="border-t border-white/5 pt-3 mt-3">
                  <p className="text-[9px] text-[#E8C07A]/30 font-[family-name:var(--font-cormorant)] italic">
                    Kang et al. 2025 &mdash; DOI: 10.1002/adhm.202503538
                  </p>
                  <p className="text-[9px] text-[#E8C07A]/30 font-[family-name:var(--font-cormorant)] italic">
                    Bui et al. 2025 &mdash; IJCS
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Box & Unboxing Experience — the luxury moment */}
      <SectionReveal delay={0.2}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">박스 &amp; 언박싱 경험</h2>
          <div className="rounded-3xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
            <div className="p-8 md:p-10">
              {/* Three stages */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Stage 1: Exterior */}
                <div className="rounded-2xl p-6 border border-white/5 relative overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.02)" }}>
                  <span className="absolute top-3 right-3 text-[10px] font-mono text-white/10">01</span>
                  <p className="text-xs font-bold text-[#D4A843] mb-3">외부: 촉각적 어둠</p>
                  <p className="text-[10px] text-white/40 leading-relaxed mb-4">
                    Midnight Navy + 소프트 터치 라미네이션.
                    Transmute Gold 호일 엠보싱으로 로고와 제품명.
                    엠보싱 깊이 0.3mm &mdash; 빛이 비스듬히 비추면 골드가 살아난다.
                    측면에 성분 투명 공개 리스트 (골드 텍스트).
                  </p>
                  <div className="h-px bg-gradient-to-r from-transparent via-[#D4A843]/20 to-transparent" />
                  <p className="text-[9px] text-white/15 mt-2 font-[family-name:var(--font-cormorant)] italic">
                    마치 고급 시계 케이스를 집어드는 순간
                  </p>
                </div>

                {/* Stage 2: Interior */}
                <div className="rounded-2xl p-6 border border-[#D4A843]/15 relative overflow-hidden" style={{ backgroundColor: "rgba(212,168,67,0.04)" }}>
                  <span className="absolute top-3 right-3 text-[10px] font-mono text-[#D4A843]/30">02</span>
                  <p className="text-xs font-bold text-[#D4A843] mb-3">내부: 빛의 폭발</p>
                  <p className="text-[10px] text-white/50 leading-relaxed mb-4">
                    이리데선트 포일 전면 라미네이션.
                    다크 외부 &rarr; 스펙트럼 내부. 열면 빛이 폭발한다.
                    박스를 열면 빛의 스펙트럼이 펼쳐진다 &mdash; 핵심 럭셔리 모먼트.
                    각도에 따라 무지개빛이 변하며 과학이 마법이 되는 순간.
                  </p>
                  <div className="h-2 rounded-full" style={{ background: "linear-gradient(90deg, #D4A843, #E8C07A, #6BCB77, #4D96FF, #9B59B6, #E74C9A, #D4A843)" }} />
                  <p className="text-[9px] text-[#D4A843]/30 mt-2 font-[family-name:var(--font-cormorant)] italic">
                    {"\u201C"}Open to reveal the spectrum{"\u201D"}
                  </p>
                </div>

                {/* Stage 3: Rejection Log */}
                <div className="rounded-2xl p-6 border border-white/5 relative overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.02)" }}>
                  <span className="absolute top-3 right-3 text-[10px] font-mono text-white/10">03</span>
                  <p className="text-xs font-bold text-[#E8C07A] mb-3">Rejection Log 카드</p>
                  <p className="text-[10px] text-white/40 leading-relaxed mb-4">
                    Ivory Cream 코튼 120gsm + Transmute Gold 텍스트.
                    99번 탈락 기록. 어둠 속 빛나는 카드.
                    캘리그래피급 인쇄 품질로 물리적 투명성을 전달.
                    병과 함께 들어올리는 순간의 무게감.
                  </p>
                  <div className="bg-[#FAF5EF] rounded-lg p-3 text-center">
                    <p className="text-[9px] text-[#D4A843] font-bold font-[family-name:var(--font-cormorant)]">REJECTION LOG</p>
                    <p className="text-[8px] text-charcoal/30 mt-1">99 rejected, 1 chosen</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Holographic Seal */}
      <SectionReveal delay={0.25}>
        <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
          <div className="h-1 bg-gradient-to-r from-[#D4A843] via-[#E8C07A] to-[#D4A843]" />
          <div className="p-6 md:p-8">
            <h2 className="text-lg font-bold text-white mb-4">이리데선트 홀로그래픽 씰</h2>
            <p className="text-xs text-white/30 leading-relaxed mb-6">
              개봉 시 구조색 체험. 이리데선스의 물리적 구현 &mdash; 각도에 따라 색이 변하는 씰.
              Midnight Navy 박스 위에서 홀로그래픽 씰이 가장 극적으로 빛난다.
            </p>
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div
                className="w-28 h-28 rounded-full flex items-center justify-center shrink-0"
                style={{
                  background: "conic-gradient(from 0deg, #D4A843, #E8C07A, #6BCB77, #4D96FF, #9B59B6, #E74C9A, #D4A843)",
                }}
              >
                <div className="w-24 h-24 rounded-full flex items-center justify-center" style={{ backgroundColor: "#1B2838" }}>
                  <div className="text-center">
                    <p className="text-[9px] font-bold text-[#D4A843] tracking-wider">SPECTRA</p>
                    <p className="text-[9px] font-bold text-[#D4A843] tracking-wider">MAP</p>
                  </div>
                </div>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-3 text-[10px]">
                <div className="rounded-lg p-3 border border-white/5" style={{ backgroundColor: "rgba(255,255,255,0.02)" }}>
                  <p className="font-bold text-white/40 mb-0.5">직경</p>
                  <p className="text-white/25">30mm</p>
                </div>
                <div className="rounded-lg p-3 border border-white/5" style={{ backgroundColor: "rgba(255,255,255,0.02)" }}>
                  <p className="font-bold text-white/40 mb-0.5">소재</p>
                  <p className="text-white/25">홀로그래픽 포일 + Gold 엠보싱</p>
                </div>
                <div className="rounded-lg p-3 border border-white/5" style={{ backgroundColor: "rgba(255,255,255,0.02)" }}>
                  <p className="font-bold text-white/40 mb-0.5">위치</p>
                  <p className="text-white/25">박스 개봉부 (Midnight Navy 위)</p>
                </div>
                <div className="rounded-lg p-3 border border-white/5" style={{ backgroundColor: "rgba(255,255,255,0.02)" }}>
                  <p className="font-bold text-white/40 mb-0.5">색상</p>
                  <p className="text-white/25">이리데선트 (각도 의존적)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
