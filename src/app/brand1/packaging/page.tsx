import { SectionReveal } from "@/components/SectionReveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

export default function PackagingPageA() {
  return (
    <>
      <SectionReveal>
        <p className="text-xs tracking-[0.3em] uppercase text-iris mb-4">
          Packaging
        </p>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-charcoal mb-2">
          패키징
        </h1>
        <p className="text-sm text-slate leading-relaxed mb-12 max-w-2xl">
          프로스트 글라스와 번니시드 골드의 학술적 럭셔리.
          촉각적 경험으로 {"\u20A9"}45,000의 가치를 손끝에서 느끼게 한다.
        </p>
      </SectionReveal>

      {/* Container Specs */}
      <SectionReveal delay={0.05}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">용기 스펙</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Essence */}
            <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#F5F0E8" }}>
              <ImagePlaceholder
                alt="Re:Link Essence 프로스트 글라스 펌프 병"
                prompt="Single frosted glass pump bottle 100ml on linen cloth with marble surface, warm afternoon light, opalescent milky glow visible through frosted UV-filtered glass, brushed gold pump mechanism with hairline finish, deep iris matte velvet-touch cap, golden ivory essence visible as soft silhouette through frost, scholarly desk setting, Korean premium beauty editorial, 4K"
                aspect="landscape"
                bgColor="linear-gradient(135deg, #F5F0E8 0%, #E8EDF520 50%, #5B4A8A08 100%)"
              />
              <div className="p-6">
                <p className="text-sm font-bold text-charcoal mb-3">Re:Link Essence</p>
                <div className="space-y-2 text-xs">
                  {[
                    { label: "용량", value: "100ml" },
                    { label: "용기", value: "프로스트 글라스 (UV 필터 코팅)" },
                    { label: "디스펜서", value: "펌프 \u2014 번니시드 골드 헤어라인 마감" },
                    { label: "캡", value: "PP + 벨벳 터치 매트 코팅 (Deep Iris)" },
                    { label: "제형 색상", value: "골든 아이보리 (#F0E0C8) \u2014 프로스트 너머 실루엣" },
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
            <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "#F5F0E8" }}>
              <ImagePlaceholder
                alt="Re:Link Mist 프로스트 글라스 스프레이 병"
                prompt="Single frosted glass spray mist bottle 100ml on linen cloth with marble surface, warm afternoon light, opalescent frosted glass with UV filter coating, brushed gold fine mist spray head with hairline finish, deep iris matte velvet-touch cap, scholarly desk atmosphere, Korean premium beauty editorial, 4K"
                aspect="landscape"
                bgColor="linear-gradient(135deg, #F5F0E8 0%, #E8EDF520 50%, #5B4A8A08 100%)"
              />
              <div className="p-6">
                <p className="text-sm font-bold text-charcoal mb-3">Re:Link Mist</p>
                <div className="space-y-2 text-xs">
                  {[
                    { label: "용량", value: "100ml" },
                    { label: "용기", value: "프로스트 글라스 (UV 필터 코팅)" },
                    { label: "디스펜서", value: "파인 미스트 스프레이 \u2014 번니시드 골드 헤어라인 마감" },
                    { label: "캡", value: "PP + 벨벳 터치 매트 코팅 (Deep Iris)" },
                    { label: "제형 색상", value: "투명 무색 \u2014 프로스트 유리 자체가 오팔레선스" },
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

      {/* Materials & Tactile */}
      <SectionReveal delay={0.1}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">소재 & 촉각적 럭셔리</h2>
          <div className="space-y-4">
            {[
              {
                material: "프로스트 글라스 (UV 필터)",
                feel: "서늘하면서 부드러운 마이크로 텍스처",
                why: "오팔레선스의 물리적 구현. 내부 제형이 은은한 실루엣으로 비치며, 과학을 신비롭게 암시한다.",
              },
              {
                material: "벨벳 터치 매트 캡 (Deep Iris)",
                feel: "따뜻하고 고급스러운 촉감",
                why: "프로스트 유리(차가움)와 캡(따뜻함)의 온도 대비. 처음 잡는 순간 \u201C학자의 서재\u201D 경험.",
              },
              {
                material: "번니시드 골드 펌프/노즐",
                feel: "정밀한 기계적 촉감, 따스한 금속 온기",
                why: "헤어라인 마감의 브러시드 골드. Dyson 엔지니어링 미학의 따뜻한 번역.",
              },
              {
                material: "매트 크림 박스 + Deep Iris 포인트",
                feel: "벨벳 터치 코팅, 부분 광택 차이",
                why: "Warm Linen 색상의 순백 박스에 Deep Iris 활자와 Burnished Gold 엠보싱. 학술서적 바인딩 감각.",
              },
              {
                material: "오팔레선트 펄 코팅 (박스 내부)",
                feel: "열면 은은한 유백광이 펼쳐지는 시각 경험",
                why: "분광학 DNA의 물리적 체험. 언박싱 = 연구 노트를 여는 순간.",
              },
              {
                material: "코튼 120gsm Rejection Log 카드",
                feel: "종이의 질감을 느끼며 읽는 탈락 기록",
                why: "무광 크림색 + Charcoal 인쇄 + Burnished Gold 테두리. 물리적 투명성의 촉각.",
              },
            ].map((item) => (
              <div key={item.material} className="rounded-xl p-4 flex flex-col md:flex-row gap-4" style={{ backgroundColor: "#F5F0E8" }}>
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
              <p className="text-xs font-bold text-charcoal mb-3">전면 라벨 — 학술적 미니멀</p>
              <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-lg font-semibold tracking-tight text-charcoal font-[family-name:var(--font-outfit)]">
                    pikipixi
                  </span>
                </div>
                <p className="text-sm font-bold text-charcoal">Re:Link Essence</p>
                <div className="flex gap-2">
                  <span className="text-[9px] px-2 py-0.5 rounded-full border text-iris" style={{ borderColor: "rgba(91,74,138,0.3)" }}>
                    Corelink-S
                  </span>
                  <span className="text-[9px] px-2 py-0.5 rounded-full border text-iris" style={{ borderColor: "rgba(91,74,138,0.3)" }}>
                    K-Plussome
                  </span>
                </div>
                <p className="text-[10px] text-slate font-[family-name:var(--font-cormorant)] italic">100ml / 3.4 fl oz</p>
              </div>
            </div>

            {/* Back label */}
            <div>
              <p className="text-xs font-bold text-charcoal mb-3">후면 라벨 — 성분 투명 공개</p>
              <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-3 text-[10px]">
                <p className="text-[9px] tracking-widest uppercase text-charcoal/40 font-medium font-[family-name:var(--font-cormorant)]">
                  Ingredient Transparency
                </p>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-charcoal font-medium">Corelink-S</span>
                    <span className="text-iris font-bold">1-2%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal font-medium">Keratin Plussome</span>
                    <span className="text-iris font-bold">최적 농도</span>
                  </div>
                  <div className="border-t border-dashed border-gray-200 my-2" />
                  <p className="text-[9px] text-iris/50 italic">아래 성분 0.001% — 마케팅 수준</p>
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
          <h2 className="text-lg font-bold text-charcoal mb-6">박스 & 언박싱 경험</h2>
          <div className="bg-charcoal rounded-2xl p-6 text-white">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 rounded-xl bg-white/5 flex items-center justify-center">
                  <span className="text-2xl">&#x1F4E6;</span>
                </div>
                <p className="text-xs font-medium mb-1">외부</p>
                <p className="text-[10px] text-white/50">
                  매트 크림(Warm Linen) + 벨벳 터치 코팅.
                  Deep Iris 활자 + Burnished Gold 엠보싱 로고.
                  학술서적 바인딩 감각.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 rounded-xl bg-white/5 flex items-center justify-center">
                  <span className="text-2xl">&#x2728;</span>
                </div>
                <p className="text-xs font-medium mb-1">내부</p>
                <p className="text-[10px] text-white/50">
                  오팔레선트 펄 코팅 라미네이션.
                  열면 은은한 유백광이 서재의 빛처럼 펼쳐진다.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 rounded-xl bg-white/5 flex items-center justify-center">
                  <span className="text-2xl">&#x1F4CB;</span>
                </div>
                <p className="text-xs font-medium mb-1">Rejection Log 카드</p>
                <p className="text-[10px] text-white/50">
                  코튼 120gsm + Burnished Gold 테두리.
                  99번 탈락 기록.
                  {"\u201C"}이 에센스에는 이야기가 있습니다.{"\u201D"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Seal */}
      <SectionReveal delay={0.25}>
        <div className="rounded-2xl p-6" style={{ backgroundColor: "#F5F0E8" }}>
          <h2 className="text-lg font-bold text-charcoal mb-4">오팔레선트 씰</h2>
          <p className="text-xs text-slate leading-relaxed mb-4">
            개봉 시 오팔레선스 체험. 프로스트 질감의 원형 씰 위에 Burnished Gold 엠보싱.
            {"\u201C"}SpectraMap analyzed. 99 rejected. 1 chosen.{"\u201D"} 문구.
          </p>
          <div className="flex gap-4">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #5B4A8A, #7B6AAA, #C5A55A)" }}
            >
              <span className="text-[8px] font-bold text-white text-center leading-tight">
                SPECTRA<br />MAP
              </span>
            </div>
            <div className="flex-1 text-[10px] text-slate">
              <p className="mb-1">직경: 30mm</p>
              <p className="mb-1">소재: 오팔레선트 포일 + Burnished Gold 엠보싱</p>
              <p className="mb-1">위치: 박스 개봉부 또는 병 캡 상단</p>
              <p>색상: 프로스트 실버-골드 그라디언트 (유백광 + 골드 악센트)</p>
            </div>
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
