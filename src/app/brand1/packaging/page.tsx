import { SectionReveal } from "@/components/SectionReveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

export default function PackagingPageA() {
  return (
    <>
      <SectionReveal>
        <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "#5B4A8A" }}>
          Packaging
        </p>
        <h1 className="text-3xl md:text-4xl font-normal tracking-wide mb-2 font-[family-name:var(--font-cormorant)]" style={{ color: "#5B4A8A" }}>
          Tactile Experience
        </h1>
        <h2 className="text-xl font-bold text-charcoal mb-4">
          패키징
        </h2>
        <p className="text-sm text-charcoal/70 leading-relaxed mb-4 max-w-2xl">
          프로스트 글라스와 번니시드 골드의 학술적 럭셔리.
          촉각적 경험으로 {"\u20A9"}45,000의 가치를 손끝에서 느끼게 한다.
        </p>
        <p className="text-xs font-[family-name:var(--font-cormorant)] italic mb-12" style={{ color: "#5B4A8A" }}>
          Frosted glass. Brushed gold. Velvet touch. Every surface tells a story of precision.
        </p>
      </SectionReveal>

      {/* FROSTED GLASS — Key differentiator hero section */}
      <SectionReveal delay={0.04}>
        <div className="mb-16">
          <div className="rounded-3xl overflow-hidden border" style={{ borderColor: "rgba(91,74,138,0.1)" }}>
            <div className="p-8 md:p-10" style={{ background: "linear-gradient(135deg, #F5F0E8 0%, #E8EDF5 50%, #F5F0E8 100%)" }}>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[10px] font-mono px-2.5 py-1 rounded-full font-bold text-white" style={{ backgroundColor: "#5B4A8A" }}>
                  KEY
                </span>
                <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#C5A55A" }}>
                  Material Identity
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-[family-name:var(--font-cormorant)] font-normal leading-tight mb-3" style={{ color: "#5B4A8A" }}>
                Frosted Glass
              </h3>
              <p className="text-lg font-bold text-charcoal mb-4">
                프로스트 글라스 &mdash; 오팔레선스의 물리적 구현
              </p>
              <p className="text-sm text-charcoal/60 leading-relaxed max-w-xl">
                투명한 유리가 아닌, 서늘하면서 부드러운 마이크로 텍스처의 프로스트 글라스.
                내부 제형이 은은한 실루엣으로 비치며, 과학을 신비롭게 암시한다.
                서재의 프로스트 유리창처럼, 너머의 빛을 부드럽게 산란시킨다.
              </p>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Container Specs */}
      <SectionReveal delay={0.08}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">용기 스펙</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Essence */}
            <div className="rounded-2xl overflow-hidden border" style={{ borderColor: "rgba(91,74,138,0.1)" }}>
              <ImagePlaceholder
                alt="Re:Link Essence \uD504\uB85C\uC2A4\uD2B8 \uAE00\uB798\uC2A4 \uD38C\uD504 \uBCD1"
                prompt="Single frosted glass pump bottle 100ml centered on cream linen tablecloth with warm oak desk surface, warm afternoon golden light from frosted window casting soft diagonal shadow, opalescent milky glow visible through frosted UV-filtered glass body, brushed gold pump mechanism with fine hairline finish catching warm light, deep iris matte velvet-touch cap with luxurious tactile quality, golden ivory essence visible as soft silhouette through frost, brass spectroscope visible in soft focus background, leather notebook edge visible, Korean premium beauty editorial, clean scholarly desk atmosphere, 4K"
                aspect="landscape"
                bgColor="linear-gradient(135deg, #F5F0E8 0%, #E8EDF5 30%, #F5F0E8 70%, #5B4A8A06 100%)"
              />
              <div className="p-6" style={{ backgroundColor: "rgba(91,74,138,0.02)" }}>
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
                      <span className="text-charcoal/50">{spec.label}</span>
                      <span className="text-charcoal font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Mist */}
            <div className="rounded-2xl overflow-hidden border" style={{ borderColor: "rgba(91,74,138,0.1)" }}>
              <ImagePlaceholder
                alt="Re:Link Mist \uD504\uB85C\uC2A4\uD2B8 \uAE00\uB798\uC2A4 \uC2A4\uD504\uB808\uC774 \uBCD1"
                prompt="Single frosted glass fine mist spray bottle 100ml on cream linen cloth with marble surface, warm afternoon light from frosted window, opalescent frosted glass with UV filter coating showing milky luminescence, brushed gold fine mist spray head with hairline finish, deep iris matte velvet-touch cap, scholarly desk atmosphere with brass compass and dried flowers in background, Korean premium beauty editorial, 4K"
                aspect="landscape"
                bgColor="linear-gradient(135deg, #F5F0E8 0%, #E8EDF5 30%, #F5F0E8 70%, #5B4A8A06 100%)"
              />
              <div className="p-6" style={{ backgroundColor: "rgba(91,74,138,0.02)" }}>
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
                      <span className="text-charcoal/50">{spec.label}</span>
                      <span className="text-charcoal font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Materials & Tactile — Poetic descriptions */}
      <SectionReveal delay={0.12}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-2">소재 & 촉각적 럭셔리</h2>
          <p className="text-xs font-[family-name:var(--font-cormorant)] italic mb-6" style={{ color: "#5B4A8A" }}>
            Every surface is a moment of discovery
          </p>
          <div className="space-y-3">
            {[
              {
                material: "프로스트 글라스",
                materialEn: "Frosted Glass (UV Filter)",
                feel: "서늘하면서 부드러운 마이크로 텍스처",
                why: "처음 잡는 순간 — 손바닥에 서늘한 프로스트가 닿고, 표면의 미세한 텍스처가 손끝에 전해진다. 빛이 유리를 통과하며 부드럽게 산란하는 오팔레선스. 과학을 담은 용기.",
              },
              {
                material: "벨벳 터치 캡",
                materialEn: "Velvet-Touch Matte Cap (Deep Iris)",
                feel: "따뜻하고 고급스러운 촉감",
                why: "캡을 돌리는 순간 — 프로스트 유리의 서늘함에서 벨벳의 따뜻함으로 전환. 이 온도 대비가 \u201C학자의 서재\u201D 경험. 차가운 과학이 따뜻한 일상으로 건너가는 Bridge의 촉각.",
              },
              {
                material: "번니시드 골드",
                materialEn: "Brushed Gold Pump/Nozzle",
                feel: "정밀한 기계적 촉감, 따스한 금속 온기",
                why: "펌프를 누르는 순간 — 헤어라인 마감의 브러시드 골드가 손가락에 정밀한 기계적 촉감을 전한다. Dyson의 엔지니어링 미학을 따스한 금속으로 번역. 크롬이 아닌 골드 — 이것이 학술적 따스함.",
              },
            ].map((item) => (
              <div key={item.material} className="rounded-xl p-5 border" style={{ borderColor: "rgba(91,74,138,0.08)", backgroundColor: "rgba(91,74,138,0.02)" }}>
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="md:w-52 shrink-0">
                    <p className="text-sm font-bold text-charcoal">{item.material}</p>
                    <p className="text-[10px] font-[family-name:var(--font-cormorant)] italic" style={{ color: "#5B4A8A" }}>{item.materialEn}</p>
                    <p className="text-[10px] text-charcoal/40 mt-1">{item.feel}</p>
                  </div>
                  <p className="text-xs text-charcoal/60 leading-relaxed flex-1">{item.why}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Box & Unboxing — Described as "opening a research monograph" */}
      <SectionReveal delay={0.16}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-2">박스 & 언박싱 경험</h2>
          <p className="text-xs font-[family-name:var(--font-cormorant)] italic mb-6" style={{ color: "#5B4A8A" }}>
            Opening a research monograph
          </p>
          <div className="rounded-2xl p-6 md:p-8" style={{ backgroundColor: "#5B4A8A" }}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
              <div>
                <p className="text-xs font-[family-name:var(--font-cormorant)] tracking-wider mb-3" style={{ color: "#C5A55A" }}>
                  I. Exterior
                </p>
                <p className="text-sm font-medium mb-2">학술서적의 바인딩</p>
                <p className="text-xs text-white/50 leading-relaxed">
                  매트 크림(Warm Linen) + 벨벳 터치 코팅.
                  Deep Iris 활자가 코튼 텍스처 위에 놓이고,
                  Burnished Gold 엠보싱 로고가 빛을 받으면 은은하게 반짝인다.
                  학술서적을 손에 쥔 듯한 무게감과 질감.
                </p>
              </div>
              <div>
                <p className="text-xs font-[family-name:var(--font-cormorant)] tracking-wider mb-3" style={{ color: "#C5A55A" }}>
                  II. Interior
                </p>
                <p className="text-sm font-medium mb-2">오팔레선트 펄 라미네이션</p>
                <p className="text-xs text-white/50 leading-relaxed">
                  박스를 여는 순간, 내부의 오팔레선트 펄 코팅이 빛을 부드럽게 산란시킨다.
                  서재의 프로스트 유리창을 열었을 때 쏟아지는 오후 빛처럼.
                  분광학 DNA의 물리적 체험.
                </p>
              </div>
              <div>
                <p className="text-xs font-[family-name:var(--font-cormorant)] tracking-wider mb-3" style={{ color: "#C5A55A" }}>
                  III. Rejection Log Card
                </p>
                <p className="text-sm font-medium mb-2">99번의 탈락 기록</p>
                <p className="text-xs text-white/50 leading-relaxed">
                  코튼 120gsm 종이 위에 Charcoal 인쇄, Burnished Gold 테두리.
                  손가락으로 종이의 결을 느끼며 읽는 탈락 기록.
                  {"\u201C"}이 에센스에는 이야기가 있습니다.{"\u201D"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Rejection Log Card — Dedicated section */}
      <SectionReveal delay={0.2}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-2">Rejection Log 카드</h2>
          <p className="text-xs font-[family-name:var(--font-cormorant)] italic mb-6" style={{ color: "#5B4A8A" }}>
            The physical artifact of transparency
          </p>
          <div className="rounded-2xl p-6 md:p-8 border" style={{ borderColor: "rgba(197,165,90,0.2)", backgroundColor: "rgba(197,165,90,0.04)" }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Card mockup */}
              <div className="rounded-xl p-6 border-2" style={{ backgroundColor: "#FAF5EF", borderColor: "#C5A55A" }}>
                <p className="text-[10px] tracking-[0.3em] uppercase mb-4 font-[family-name:var(--font-cormorant)]" style={{ color: "#C5A55A" }}>
                  Rejection Log
                </p>
                <p className="text-sm font-bold text-charcoal mb-2">Re:Link Essence</p>
                <p className="text-xs text-charcoal/50 leading-relaxed mb-3">
                  99개의 제형 후보 중 이것만 남았습니다.
                  탈락 사유와 최종 선택의 근거를 기록합니다.
                </p>
                <div className="space-y-1 text-[10px] text-charcoal/40">
                  <p>#001-#023: 본드 리페어 효과 미달 (Corelink-S 농도 최적화 전)</p>
                  <p>#024-#067: 전달 효율 부족 (Plussome 도입 전)</p>
                  <p>#068-#098: 텍스처/향 부조화</p>
                  <p className="font-medium text-charcoal/70">#099: 최종 제형 확정</p>
                </div>
                <div className="mt-4 pt-3" style={{ borderTop: "1px solid rgba(197,165,90,0.2)" }}>
                  <p className="text-[9px] font-[family-name:var(--font-cormorant)] italic" style={{ color: "#5B4A8A" }}>
                    DOI: 10.1002/adhm.202503538
                  </p>
                </div>
              </div>
              {/* Spec */}
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-bold text-charcoal mb-1">소재</p>
                  <p className="text-xs text-charcoal/60">코튼 120gsm &mdash; 손가락으로 느낄 수 있는 면 섬유의 결</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-charcoal mb-1">인쇄</p>
                  <p className="text-xs text-charcoal/60">Charcoal 텍스트 + Burnished Gold 테두리 엠보싱</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-charcoal mb-1">크기</p>
                  <p className="text-xs text-charcoal/60">90 x 55mm &mdash; 명함보다 약간 크게. 지갑에 넣을 수 있는 크기.</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-charcoal mb-1">의미</p>
                  <p className="text-xs text-charcoal/60 leading-relaxed">
                    물리적 투명성의 촉각. 디지털 시대에 종이에 인쇄된 탈락 기록을
                    손에 쥐고 읽는 행위 자체가 브랜드 경험.
                    연구 노트를 넘기듯, 과학의 과정을 손끝으로 느낀다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Label Layout */}
      <SectionReveal delay={0.22}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">라벨 디자인</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Front label */}
            <div>
              <p className="text-xs font-bold text-charcoal mb-3">전면 라벨 &mdash; 학술적 미니멀</p>
              <div className="rounded-2xl p-6 space-y-3 border" style={{ borderColor: "rgba(91,74,138,0.12)", backgroundColor: "rgba(91,74,138,0.02)" }}>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-semibold tracking-tight text-charcoal font-[family-name:var(--font-outfit)]">
                    pikipixi
                  </span>
                </div>
                <p className="text-sm font-bold text-charcoal">Re:Link Essence</p>
                <div className="flex gap-2">
                  <span className="text-[9px] px-2 py-0.5 rounded-full border font-medium" style={{ borderColor: "rgba(91,74,138,0.25)", color: "#5B4A8A" }}>
                    Corelink-S
                  </span>
                  <span className="text-[9px] px-2 py-0.5 rounded-full border font-medium" style={{ borderColor: "rgba(91,74,138,0.25)", color: "#5B4A8A" }}>
                    K-Plussome
                  </span>
                </div>
                <p className="text-[10px] font-[family-name:var(--font-cormorant)] italic" style={{ color: "#5B4A8A" }}>100ml / 3.4 fl oz</p>
              </div>
            </div>

            {/* Back label */}
            <div>
              <p className="text-xs font-bold text-charcoal mb-3">후면 라벨 &mdash; 성분 투명 공개</p>
              <div className="rounded-2xl p-6 space-y-3 text-[10px] border" style={{ borderColor: "rgba(91,74,138,0.12)", backgroundColor: "rgba(91,74,138,0.02)" }}>
                <p className="text-[9px] tracking-widest uppercase text-charcoal/40 font-medium font-[family-name:var(--font-cormorant)]">
                  Ingredient Transparency
                </p>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-charcoal font-medium">Corelink-S</span>
                    <span className="font-bold" style={{ color: "#5B4A8A" }}>1-2%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal font-medium">Keratin Plussome</span>
                    <span className="font-bold" style={{ color: "#5B4A8A" }}>최적 농도</span>
                  </div>
                  <div className="border-t border-dashed my-2" style={{ borderColor: "rgba(91,74,138,0.15)" }} />
                  <p className="text-[9px] italic" style={{ color: "rgba(91,74,138,0.5)" }}>아래 성분 0.001% &mdash; 마케팅 수준</p>
                  <div className="flex justify-between text-charcoal/50">
                    <span>쌀 단백질</span>
                    <span>0.001%</span>
                  </div>
                  <div className="flex justify-between text-charcoal/50">
                    <span>미강 PDRN</span>
                    <span>0.001%</span>
                  </div>
                  <div className="flex justify-between text-charcoal/50">
                    <span>에델바이스</span>
                    <span>0.001%</span>
                  </div>
                </div>
                <div className="pt-2" style={{ borderTop: "1px solid rgba(91,74,138,0.1)" }}>
                  <p className="text-[9px] font-[family-name:var(--font-cormorant)] italic" style={{ color: "#5B4A8A" }}>
                    Kang et al. 2025 &mdash; DOI: 10.1002/adhm.202503538
                  </p>
                  <p className="text-[9px] font-[family-name:var(--font-cormorant)] italic" style={{ color: "#5B4A8A" }}>
                    Bui et al. 2025 &mdash; IJCS
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Seal */}
      <SectionReveal delay={0.25}>
        <div className="rounded-2xl p-6 border" style={{ borderColor: "rgba(91,74,138,0.1)", backgroundColor: "rgba(91,74,138,0.02)" }}>
          <h2 className="text-lg font-bold text-charcoal mb-2">오팔레선트 씰</h2>
          <p className="text-xs font-[family-name:var(--font-cormorant)] italic mb-4" style={{ color: "#5B4A8A" }}>
            The seal of spectral verification
          </p>
          <p className="text-xs text-charcoal/60 leading-relaxed mb-4">
            개봉 시 오팔레선스 체험. 프로스트 질감의 원형 씰 위에 Burnished Gold 엠보싱.
            {"\u201C"}SpectraMap analyzed. 99 rejected. 1 chosen.{"\u201D"} 문구.
          </p>
          <div className="flex gap-4 items-center">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center shrink-0"
              style={{ background: "linear-gradient(135deg, #5B4A8A, #7B6AAA, #C5A55A)" }}
            >
              <span className="text-[8px] font-bold text-white text-center leading-tight font-[family-name:var(--font-cormorant)] tracking-wider">
                SPECTRA<br />MAP
              </span>
            </div>
            <div className="flex-1 text-[10px] text-charcoal/60 space-y-1">
              <p>직경: 30mm</p>
              <p>소재: 오팔레선트 포일 + Burnished Gold 엠보싱</p>
              <p>위치: 박스 개봉부 또는 병 캡 상단</p>
              <p>색상: 프로스트 실버-골드 그라디언트 (유백광 + 골드 악센트)</p>
            </div>
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
