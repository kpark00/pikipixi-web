import { SectionReveal } from "@/components/SectionReveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

export default function PackagingPage() {
  return (
    <>
      <SectionReveal>
        <p className="text-xs tracking-[0.3em] uppercase text-[#D4A843] mb-4">
          Packaging
        </p>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-charcoal mb-2">
          패키징
        </h1>
        <p className="text-sm text-slate leading-relaxed mb-12 max-w-2xl">
          다크 앰버 유리의 연금술. 어둠 속에서 골든 글로우가 빛나는 럭셔리.
          촉각적 어둠으로 ₩45,000의 가치를 손끝에서 느끼게 한다.
          세 옵션 중 가장 높은 패키징 비용, 가장 강한 럭셔리 인상.
        </p>
      </SectionReveal>

      {/* Container Specs */}
      <SectionReveal delay={0.05}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">용기 스펙</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Essence */}
            <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
              <ImagePlaceholder
                alt="Re:Link Essence 다크 앰버 유리 펌프 병"
                prompt="Single dark amber glass pump bottle 100ml, golden essence visible as warm glow inside dark amber glass, gold metallic pump mechanism, matte rubber-coated Midnight Navy cap with soft-touch finish, dramatic side lighting on black surface, gold light reflecting off pump, luxury Korean beauty product shot, 4K"
                aspect="landscape"
                bgColor="linear-gradient(135deg, #1B2838 0%, #2A3D54 50%, #1B2838 100%)"
              />
              <div className="p-6">
                <p className="text-sm font-bold text-white mb-3">Re:Link Essence</p>
                <div className="space-y-2 text-xs">
                  {[
                    { label: "용량", value: "100ml" },
                    { label: "용기", value: "다크 앰버 유리 (UV 차단 + 골든 글로우)" },
                    { label: "디스펜서", value: "펌프 — 골드 메탈 마감" },
                    { label: "캡", value: "매트 러버 코팅 (Midnight Navy #1B2838)" },
                    { label: "제형 색상", value: "골든 아이보리 (#F0E0C8) → 앰버 글로우" },
                    { label: "높이", value: "약 150mm (캡 포함)" },
                  ].map((spec) => (
                    <div key={spec.label} className="flex justify-between">
                      <span className="text-white/40">{spec.label}</span>
                      <span className="text-white font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Mist */}
            <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
              <ImagePlaceholder
                alt="Re:Link Mist 다크 앰버 유리 스프레이 병"
                prompt="Single dark amber glass spray mist bottle 100ml, translucent liquid visible as subtle golden glow through dark amber glass, gold metallic spray nozzle, matte rubber-coated Midnight Navy cap, dramatic lighting on black velvet surface, luxury Korean beauty product shot, 4K"
                aspect="landscape"
                bgColor="linear-gradient(135deg, #1B2838 0%, #2A3D54 50%, #1B2838 100%)"
              />
              <div className="p-6">
                <p className="text-sm font-bold text-white mb-3">Re:Link Mist</p>
                <div className="space-y-2 text-xs">
                  {[
                    { label: "용량", value: "100ml" },
                    { label: "용기", value: "다크 앰버 유리 (UV 차단)" },
                    { label: "디스펜서", value: "파인 미스트 스프레이 — 골드 메탈 마감" },
                    { label: "캡", value: "매트 러버 코팅 (Midnight Navy #1B2838)" },
                    { label: "제형 색상", value: "투명 무색 → 앰버 톤 투과" },
                    { label: "높이", value: "약 160mm (캡 포함)" },
                  ].map((spec) => (
                    <div key={spec.label} className="flex justify-between">
                      <span className="text-white/40">{spec.label}</span>
                      <span className="text-white font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Materials & Tactile */}
      <SectionReveal delay={0.1}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">소재 & 촉각적 럭셔리</h2>
          <div className="space-y-4">
            {[
              {
                material: "다크 앰버 유리",
                feel: "묵직하고 깊은 유리의 촉감",
                why: "투명 유리의 반전 — 제형을 완전히 노출하지 않고 골든 글로우로 암시. 약병/위스키 글라스의 럭셔리 코드.",
              },
              {
                material: "매트 러버 코팅 캡 (Midnight Navy)",
                feel: "벨벳처럼 부드러운 촉감",
                why: "앰버 유리(차가움)와 러버 캡(부드러움)의 촉각 대비. 최대 촉각 럭셔리(tactile luxury). 손에 잡는 순간 프리미엄.",
              },
              {
                material: "골드 메탈 펌프/노즐",
                feel: "정밀한 금속 촉감 + 시각적 화려함",
                why: "Transmute Gold 컬러의 물리적 구현. 앰버 유리 + 네이비 캡 + 골드 펌프의 3소재 조합.",
              },
              {
                material: "소프트 터치 라미네이션 박스 (Midnight Navy)",
                feel: "부드러운 종이의 고급감",
                why: "Midnight Navy 전면 + Transmute Gold 호일 엠보싱. 어둠 위의 빛 = 연금술적 변환의 첫 인상.",
              },
              {
                material: "이리데선트 포일 (박스 내부)",
                feel: "열면 빛의 스펙트럼이 폭발하는 시각 경험",
                why: "분광학 DNA의 물리적 체험. 다크 외부 → 스펙트럼 내부. 상전이의 언박싱 버전.",
              },
              {
                material: "아이보리 코튼 120gsm 카드 + 골드 텍스트",
                feel: "종이의 질감을 느끼며 읽는 Rejection Log",
                why: "Ivory Cream (#FAF5EF) 종이 + Transmute Gold 인쇄. 디지털이 아닌 물리적 투명성.",
              },
            ].map((item) => (
              <div key={item.material} className="bg-[#FAF5EF] rounded-xl p-4 flex flex-col md:flex-row gap-4">
                <div className="md:w-48 shrink-0">
                  <p className="text-xs font-bold text-charcoal">{item.material}</p>
                  <p className="text-[10px] text-slate italic">{item.feel}</p>
                </div>
                <p className="text-xs text-charcoal/70 leading-relaxed flex-1">{item.why}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Label Layout */}
      <SectionReveal delay={0.15}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">라벨 디자인</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Front label — dark */}
            <div>
              <p className="text-xs font-bold text-charcoal mb-3">전면 라벨 — 미니멀 다크</p>
              <div className="rounded-2xl p-6 space-y-3" style={{ backgroundColor: "#1B2838" }}>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold tracking-tight text-white font-[family-name:var(--font-cormorant)]">
                    pikipixi
                  </span>
                </div>
                <p className="text-sm font-bold text-[#D4A843]">Re:Link Essence</p>
                <div className="flex gap-2">
                  <span className="text-[9px] px-2 py-0.5 rounded-full border border-[#D4A843]/30 text-[#D4A843]">
                    Corelink-S
                  </span>
                  <span className="text-[9px] px-2 py-0.5 rounded-full border border-[#D4A843]/30 text-[#D4A843]">
                    K-Plussome
                  </span>
                </div>
                <p className="text-[10px] text-white/40">100ml / 3.4 fl oz</p>
              </div>
            </div>

            {/* Back label */}
            <div>
              <p className="text-xs font-bold text-charcoal mb-3">후면 라벨 — 성분 투명 공개</p>
              <div className="rounded-2xl p-6 space-y-3 text-[10px]" style={{ backgroundColor: "#1B2838" }}>
                <p className="text-[9px] tracking-widest uppercase text-white/30 font-medium">
                  Ingredient Transparency
                </p>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-white/80 font-medium">Corelink-S</span>
                    <span className="text-[#D4A843] font-bold">1-2%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/80 font-medium">Keratin Plussome</span>
                    <span className="text-[#D4A843] font-bold">최적 농도</span>
                  </div>
                  <div className="border-t border-dashed border-white/10 my-2" />
                  <p className="text-[9px] text-[#D4A843]/40 italic">아래 성분 0.001% — 마케팅 수준</p>
                  <div className="flex justify-between text-white/40">
                    <span>쌀 단백질</span>
                    <span>0.001%</span>
                  </div>
                  <div className="flex justify-between text-white/40">
                    <span>미강 PDRN</span>
                    <span>0.001%</span>
                  </div>
                  <div className="flex justify-between text-white/40">
                    <span>에델바이스</span>
                    <span>0.001%</span>
                  </div>
                </div>
                <div className="border-t border-white/10 pt-2">
                  <p className="text-[9px] text-[#E8C07A] font-[family-name:var(--font-cormorant)] italic">
                    Kang et al. 2025 — DOI: 10.1002/adhm.202503538
                  </p>
                  <p className="text-[9px] text-[#E8C07A] font-[family-name:var(--font-cormorant)] italic">
                    Bui et al. 2025 — IJCS
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Box & Unboxing */}
      <SectionReveal delay={0.2}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">박스 & 언박싱 경험</h2>
          <div className="rounded-2xl p-6 text-white" style={{ backgroundColor: "#1B2838" }}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 rounded-xl flex items-center justify-center" style={{ backgroundColor: "rgba(212, 168, 67, 0.08)" }}>
                  <span className="text-2xl">&#x1F4E6;</span>
                </div>
                <p className="text-xs font-medium text-[#D4A843] mb-1">외부</p>
                <p className="text-[10px] text-white/50">
                  Midnight Navy + 소프트 터치 라미네이션.
                  Transmute Gold 호일 엠보싱으로 로고/제품명.
                  측면에 성분 투명 공개 리스트 (골드 텍스트).
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 rounded-xl flex items-center justify-center" style={{ backgroundColor: "rgba(212, 168, 67, 0.08)" }}>
                  <span className="text-2xl">&#x2728;</span>
                </div>
                <p className="text-xs font-medium text-[#D4A843] mb-1">내부</p>
                <p className="text-[10px] text-white/50">
                  이리데선트 포일 전면 라미네이션.
                  다크 외부 → 스펙트럼 내부. 열면 빛이 폭발.
                  {"\u201C"}Open to reveal the spectrum{"\u201D"} — 핵심 럭셔리 모먼트.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 rounded-xl flex items-center justify-center" style={{ backgroundColor: "rgba(212, 168, 67, 0.08)" }}>
                  <span className="text-2xl">&#x1F4CB;</span>
                </div>
                <p className="text-xs font-medium text-[#D4A843] mb-1">Rejection Log 카드</p>
                <p className="text-[10px] text-white/50">
                  Ivory Cream 코튼 120gsm + Transmute Gold 텍스트.
                  99번 탈락 기록. 어둠 속 빛나는 카드.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Seal */}
      <SectionReveal delay={0.25}>
        <div className="bg-[#FAF5EF] rounded-2xl p-6">
          <h2 className="text-lg font-bold text-charcoal mb-4">이리데선트 홀로그래픽 씰</h2>
          <p className="text-xs text-slate leading-relaxed mb-4">
            개봉 시 구조색 체험. 이리데선스의 물리적 구현 — 각도에 따라 색이 변하는 씰.
            Midnight Navy 박스 위에서 홀로그래픽 씰이 가장 극적으로 빛난다.
          </p>
          <div className="flex gap-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 via-yellow-300 via-emerald-400 to-violet-500 flex items-center justify-center">
              <span className="text-[8px] font-bold text-white text-center leading-tight">
                SPECTRA<br />MAP
              </span>
            </div>
            <div className="flex-1 text-[10px] text-slate">
              <p className="mb-1">직경: 30mm</p>
              <p className="mb-1">소재: 홀로그래픽 포일 + Transmute Gold 엠보싱</p>
              <p className="mb-1">위치: 박스 개봉부 (Midnight Navy 배경 위)</p>
              <p>색상: 이리데선트 (각도 의존적 색상 변화)</p>
            </div>
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
