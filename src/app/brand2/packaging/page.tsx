import { SectionReveal } from "@/components/SectionReveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

export default function PackagingPage() {
  return (
    <>
      <SectionReveal>
        <p className="text-xs tracking-[0.3em] uppercase text-teal mb-4">
          Packaging
        </p>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-charcoal mb-2">
          패키징
        </h1>
        <p className="text-sm text-slate leading-relaxed mb-4 max-w-2xl">
          Nothing의 투명 케이싱 철학. 숨기지 않고 보여주는 투명 유리.
          촉각적 럭셔리로 가치를 손끝에서 느끼게 한다.
        </p>
      </SectionReveal>

      {/* Transparent Glass Hero */}
      <SectionReveal delay={0.03}>
        <div className="mb-16">
          <div className="bg-gradient-to-r from-morning via-white to-teal/5 rounded-3xl p-6 md:p-10 border border-coral/10 relative overflow-hidden">
            <div className="absolute top-0 left-1/3 w-64 h-64 bg-coral/5 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <p className="text-xs tracking-[0.3em] uppercase text-teal mb-3">
                Core Differentiator
              </p>
              <h2 className="text-xl md:text-2xl font-bold text-charcoal mb-3">
                투명 유리 = Nothing 철학
              </h2>
              <p className="text-sm text-slate leading-relaxed mb-4 max-w-xl">
                프로스트 유리(옵션 A)도 아니고, 앰버 유리(옵션 C)도 아니다.
                CLEAR glass. 아침 햇살이 투명 유리를 통과하며 코스틱 패턴을 만든다.
                제형의 색상과 농도가 그대로 보인다. 이것이 투명성의 물리적 구현.
              </p>
              <div className="grid grid-cols-3 gap-3 max-w-md">
                <div className="bg-white/80 rounded-xl p-3 text-center border border-gray-100">
                  <div className="w-10 h-10 mx-auto mb-1 rounded-lg bg-gradient-to-b from-white/80 to-gray-100/50 border border-gray-200" />
                  <p className="text-[9px] text-slate line-through">Frost (A)</p>
                </div>
                <div className="bg-white rounded-xl p-3 text-center border-2 border-teal/30 shadow-sm">
                  <div className="w-10 h-10 mx-auto mb-1 rounded-lg bg-gradient-to-b from-white to-morning border border-coral/10" />
                  <p className="text-[9px] text-teal font-bold">Clear (B)</p>
                </div>
                <div className="bg-white/80 rounded-xl p-3 text-center border border-gray-100">
                  <div className="w-10 h-10 mx-auto mb-1 rounded-lg bg-gradient-to-b from-amber-100 to-amber-200/50 border border-amber-200" />
                  <p className="text-[9px] text-slate line-through">Amber (C)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Container Specs */}
      <SectionReveal delay={0.05}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">용기 스펙</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Essence */}
            <div className="bg-morning/30 rounded-2xl overflow-hidden border border-coral/10">
              <ImagePlaceholder
                alt="Re:Link Essence 투명 유리 펌프 병"
                prompt="Single transparent glass pump bottle 100ml, golden ivory semi-translucent essence visible inside clear UV-filtered glass, soft coral matte cap with soft-touch coating, chrome pump mechanism, on white marble with morning light caustics, clean product shot, 4K"
                aspect="landscape"
              />
              <div className="p-6">
                <p className="text-sm font-bold text-charcoal mb-3">Re:Link Essence</p>
                <div className="space-y-2 text-xs">
                  {[
                    { label: "용량", value: "100ml" },
                    { label: "용기", value: "투명 유리 (UV 필터 코팅)" },
                    { label: "디스펜서", value: "펌프 — 크롬/메탈 마감" },
                    { label: "캡", value: "PP + 소프트 터치 매트 코팅 (Soft Coral)" },
                    { label: "제형 색상", value: "골든 아이보리 (#F0E0C8)" },
                    { label: "높이", value: "약 150mm (캡 포함)" },
                  ].map((spec) => (
                    <div key={spec.label} className="flex justify-between">
                      <span className="text-charcoal/60">{spec.label}</span>
                      <span className="text-charcoal font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Mist */}
            <div className="bg-teal/[0.03] rounded-2xl overflow-hidden border border-teal/10">
              <ImagePlaceholder
                alt="Re:Link Mist 투명 유리 스프레이 병"
                prompt="Single transparent glass spray mist bottle 100ml, clear transparent liquid visible inside UV-filtered glass, soft coral matte spray cap with soft-touch coating, on white marble with morning light, clean product shot, 4K"
                aspect="landscape"
              />
              <div className="p-6">
                <p className="text-sm font-bold text-charcoal mb-3">Re:Link Mist</p>
                <div className="space-y-2 text-xs">
                  {[
                    { label: "용량", value: "100ml" },
                    { label: "용기", value: "투명 유리 (UV 필터 코팅)" },
                    { label: "디스펜서", value: "파인 미스트 스프레이 — 메탈 마감" },
                    { label: "캡", value: "PP + 소프트 터치 매트 코팅 (Soft Coral)" },
                    { label: "제형 색상", value: "투명 무색 (#F5F2ED)" },
                    { label: "높이", value: "약 160mm (캡 포함)" },
                  ].map((spec) => (
                    <div key={spec.label} className="flex justify-between">
                      <span className="text-charcoal/60">{spec.label}</span>
                      <span className="text-charcoal font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Temperature Contrast */}
      <SectionReveal delay={0.08}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-4">온도 대비 — 촉각의 Bridge</h2>
          <p className="text-xs text-slate mb-6 max-w-xl">
            차가운 투명 유리(과학)와 따뜻한 소프트 터치 코랄 캡(감성).
            손끝에서 느끼는 온도 차이가 {"\u201C"}Bridge{"\u201D"}의 물리적 경험.
          </p>
          <div className="flex items-stretch gap-0 rounded-2xl overflow-hidden border border-gray-100">
            {/* Cold glass */}
            <div className="flex-1 bg-gradient-to-b from-white to-teal/5 p-6 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-24 rounded-lg border-2 border-teal/20 bg-white/80 mb-3" />
              <p className="text-xs font-bold text-teal-dark">투명 유리</p>
              <p className="text-[10px] text-slate">차갑고 묵직한</p>
              <p className="text-[10px] text-teal font-mono mt-1">Science</p>
            </div>
            {/* Bridge arrow */}
            <div className="w-1 bg-gradient-to-b from-teal/20 via-gray-200 to-coral/20 shrink-0" />
            {/* Warm cap */}
            <div className="flex-1 bg-gradient-to-b from-coral/5 to-morning p-6 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-8 rounded-t-lg bg-coral/60 mb-3" />
              <p className="text-xs font-bold text-coral-dark">소프트 터치 캡</p>
              <p className="text-[10px] text-slate">따뜻하고 부드러운</p>
              <p className="text-[10px] text-coral font-mono mt-1">Sensory</p>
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
                material: "투명 유리 (UV 필터)",
                feel: "차갑고 묵직한 유리의 촉감",
                why: "Nothing 스타일 \u201C과학을 보여주는\u201D 투명성. 제형의 색상/농도가 완전히 노출.",
                accent: "border-l-teal/30",
              },
              {
                material: "소프트 터치 매트 캡",
                feel: "따뜻하고 부드러운 촉감",
                why: "투명 유리(차가움)와 캡(따뜻함)의 온도 대비. 처음 잡는 순간 \u201C이 브랜드는 다르다\u201D.",
                accent: "border-l-coral/30",
              },
              {
                material: "메탈 펌프/노즐",
                feel: "정밀한 기계적 촉감",
                why: "Prism Teal 또는 크롬 마감. 과학 브랜드의 엔지니어링 촉각.",
                accent: "border-l-teal/30",
              },
              {
                material: "프로스트 UV 코팅 박스",
                feel: "부분 광택 차이로 오팔레선스 촉각 번역",
                why: "순백 박스에 부분 매트/유광 차이. 소프트 매터의 빛 산란을 촉각으로.",
                accent: "border-l-coral/30",
              },
              {
                material: "이리데선트 포일 (박스 내부)",
                feel: "열면 빛의 스펙트럼이 펼쳐지는 시각 경험",
                why: "분광학 DNA의 물리적 체험. 언박싱 = 과학 발견의 순간.",
                accent: "border-l-iris/30",
              },
              {
                material: "코튼 120gsm 카드",
                feel: "종이의 질감을 느끼며 읽는 Rejection Log",
                why: "무광 크림색 + Charcoal 인쇄. 디지털이 아닌 물리적 투명성.",
                accent: "border-l-coral/30",
              },
            ].map((item) => (
              <div key={item.material} className={`bg-white rounded-xl p-4 flex flex-col md:flex-row gap-4 border-l-4 ${item.accent} border border-gray-100`}>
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
            {/* Front label */}
            <div>
              <p className="text-xs font-bold text-charcoal mb-3">전면 라벨 — 미니멀</p>
              <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-lg font-semibold tracking-tight text-charcoal font-[family-name:var(--font-outfit)]">
                    pikipixi
                  </span>
                </div>
                <p className="text-sm font-bold text-charcoal">Re:Link Essence</p>
                <div className="flex gap-2">
                  <span className="text-[9px] px-2 py-0.5 rounded-full border border-teal/30 text-teal">
                    Corelink-S
                  </span>
                  <span className="text-[9px] px-2 py-0.5 rounded-full border border-teal/30 text-teal">
                    K-Plussome
                  </span>
                </div>
                <p className="text-[10px] text-slate">100ml / 3.4 fl oz</p>
              </div>
            </div>

            {/* Back label */}
            <div>
              <p className="text-xs font-bold text-charcoal mb-3">후면 라벨 — 성분 투명 공개</p>
              <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-3 text-[10px]">
                <p className="text-[9px] tracking-widest uppercase text-charcoal/40 font-medium">
                  Ingredient Transparency
                </p>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-charcoal font-medium">Corelink-S</span>
                    <span className="text-teal font-bold">1-2%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal font-medium">Keratin Plussome</span>
                    <span className="text-teal font-bold">최적 농도</span>
                  </div>
                  <div className="border-t border-dashed border-gray-200 my-2" />
                  <p className="text-[9px] text-coral/60 italic">아래 성분 0.001% — 마케팅 수준</p>
                  <div className="flex justify-between text-slate">
                    <span>쌀 단백질</span>
                    <span>0.001%</span>
                  </div>
                  <div className="flex justify-between text-slate">
                    <span>미강 PDRN</span>
                    <span>0.001%</span>
                  </div>
                  <div className="flex justify-between text-slate">
                    <span>에델바이스</span>
                    <span>0.001%</span>
                  </div>
                </div>
                <div className="border-t border-gray-200 pt-2">
                  <p className="text-[9px] text-iris font-[family-name:var(--font-cormorant)] italic">
                    Kang et al. 2025 — DOI: 10.1002/adhm.202503538
                  </p>
                  <p className="text-[9px] text-iris font-[family-name:var(--font-cormorant)] italic">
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
          <h2 className="text-lg font-bold text-charcoal mb-4">박스 & 언박싱 경험</h2>
          <p className="text-xs text-slate mb-6 max-w-xl">
            순백 박스 + 프로스트 UV 코팅. 부분 매트/부분 유광 = 오팔레선스의 촉각 번역.
            열면 이리데선트 포일이 빛의 스펙트럼을 펼친다.
          </p>
          <div className="bg-gradient-to-br from-charcoal via-charcoal to-charcoal-light rounded-2xl p-6 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-iris/5 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 rounded-xl bg-white/10 flex items-center justify-center border border-white/5">
                  <div className="w-8 h-10 rounded bg-white/20 border border-white/10" />
                </div>
                <p className="text-xs font-medium mb-1">외부</p>
                <p className="text-[10px] text-white/50">
                  순백 + 프로스트 UV 코팅. 코랄 그라디언트 하단.
                  측면에 성분 투명 공개 리스트.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 rounded-xl bg-gradient-to-br from-coral/20 via-teal/20 to-iris/20 flex items-center justify-center border border-white/5">
                  <div className="w-8 h-10 rounded bg-gradient-to-br from-coral/30 to-iris/30" />
                </div>
                <p className="text-xs font-medium mb-1">내부</p>
                <p className="text-[10px] text-white/50">
                  이리데선트 포일 라미네이션. 열면 빛의 스펙트럼.
                  분광학 DNA의 물리적 체험.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 rounded-xl bg-white/10 flex items-center justify-center border border-white/5">
                  <div className="w-10 h-6 rounded bg-morning/20 border border-white/10" />
                </div>
                <p className="text-xs font-medium mb-1">Rejection Log 카드</p>
                <p className="text-[10px] text-white/50">
                  코튼 120gsm. 99번 탈락 기록.
                  {"\u201C"}이 에센스에는 이야기가 있습니다.{"\u201D"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Seal */}
      <SectionReveal delay={0.25}>
        <div className="bg-morning/50 rounded-2xl p-6 border border-coral/10">
          <h2 className="text-lg font-bold text-charcoal mb-4">이리데선트 홀로그래픽 씰</h2>
          <p className="text-xs text-slate leading-relaxed mb-4">
            개봉 시 구조색 체험. 이리데선스의 물리적 구현 — 각도에 따라 색이 변하는 씰.
            {"\u201C"}SpectraMap analyzed. 99 rejected. 1 chosen.{"\u201D"} 문구 엠보싱.
          </p>
          <div className="flex gap-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-coral via-teal to-iris flex items-center justify-center shadow-lg">
              <span className="text-[8px] font-bold text-white text-center leading-tight">
                SPECTRA<br />MAP
              </span>
            </div>
            <div className="flex-1 text-[10px] text-slate space-y-1">
              <p>직경: 30mm</p>
              <p>소재: 홀로그래픽 포일 + 엠보싱</p>
              <p>위치: 박스 개봉부 또는 병 캡 상단</p>
              <p>색상: 이리데선트 (각도 의존적 색상 변화)</p>
              <p className="text-iris font-[family-name:var(--font-cormorant)] italic pt-1">
                {"\u201C"}SpectraMap analyzed{"\u201D"} — 분광학 DNA의 물리적 인증
              </p>
            </div>
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
