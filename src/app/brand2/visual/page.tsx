import { SectionReveal } from "@/components/SectionReveal";
import { SpectraMap } from "@/components/SpectraMap";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

export default function VisualLanguagePage() {
  return (
    <>
      <SectionReveal>
        <p className="text-xs tracking-[0.3em] uppercase text-teal mb-4">
          Visual Language
        </p>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-charcoal mb-2">
          비주얼 언어
        </h1>
        <p className="text-sm text-slate leading-relaxed mb-12 max-w-2xl">
          소프트 매터 물리학을 디자인 언어로 번역한다.
          어떤 헤어케어 브랜드도 이 비주얼 언어를 사용하고 있지 않다.
        </p>
      </SectionReveal>

      {/* Phase Transition Hero */}
      <SectionReveal delay={0.05}>
        <div className="mb-16">
          <div className="bg-gradient-to-r from-coral/10 via-white to-teal/10 rounded-3xl p-8 md:p-12 border border-gray-100 relative overflow-hidden">
            {/* Decorative gradient orbs */}
            <div className="absolute top-0 left-0 w-48 h-48 bg-coral/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-teal/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <p className="text-xs tracking-[0.3em] uppercase text-teal mb-3">
                Lead Element
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-charcoal mb-3">
                상전이 (Phase Transition)
              </h2>
              <p className="text-sm text-slate leading-relaxed mb-8 max-w-xl">
                액체에서 기체로. 에센스에서 미스트로. 상태가 변하는 순간의 아름다움이
                pikipixi 비주얼의 핵심이다. 코랄의 따뜻한 액체가 틸의 맑은 기체로 전이되는
                그라디언트 — 이것이 Bridge.
              </p>
              <div className="flex items-center gap-6 md:gap-10 flex-wrap justify-center">
                {/* Liquid state */}
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-coral to-coral-light shadow-lg shadow-coral/20" />
                  <p className="text-xs font-bold text-coral-dark mt-3">액체</p>
                  <p className="text-[10px] text-slate">Essence</p>
                </div>
                {/* Transition arrow with gradient */}
                <div className="flex flex-col items-center">
                  <div className="h-1.5 w-20 md:w-32 rounded-full bg-gradient-to-r from-coral via-coral-light to-teal" />
                  <div className="h-1 w-16 md:w-24 rounded-full bg-gradient-to-r from-coral/30 to-teal/30 mt-1" />
                  <p className="text-[9px] text-slate/50 font-[family-name:var(--font-cormorant)] italic mt-2">
                    phase transition
                  </p>
                </div>
                {/* Gas state */}
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-teal/60 to-teal-light/40 shadow-lg shadow-teal/10" />
                  <p className="text-xs font-bold text-teal-dark mt-3">기체</p>
                  <p className="text-[10px] text-slate">Mist</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* 4 Soft Matter Elements */}
      <SectionReveal delay={0.1}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">소프트 매터 디자인 요소</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                name: "이리데선스",
                nameEn: "Iridescence",
                desc: "나노구조와 빛의 상호작용으로 생기는 구조색. 각도에 따라 변하는 홀로그래픽/무지개빛.",
                apply: "패키징 포일, 웹 인터랙션, 한정판 디자인",
                ref: "비눗방울, 전복 껍데기, 나비 날개",
                color: "bg-gradient-to-br from-coral/10 via-teal/10 to-iris/10",
                borderColor: "border-iris/15",
                lead: true,
              },
              {
                name: "오팔레선스",
                nameEn: "Opalescence",
                desc: "투명 매질 내 빛 산란이 만드는 부드러운 유백광.",
                apply: "프로스트 글라스 용기, 상세페이지 배경, 브랜드 필름",
                ref: "오팔 원석, 달빛에 비친 우유",
                color: "bg-gradient-to-br from-white via-morning to-white",
                borderColor: "border-coral/10",
                lead: false,
              },
              {
                name: "상전이",
                nameEn: "Phase Transition",
                desc: "고체-액체-기체 간 변환. 색상/상태 사이를 모핑하는 그라디언트.",
                apply: "에센스(액체)->미스트(기체) 제품 라인 시각화",
                ref: "얼음이 녹는 순간, 안개가 피어오르는 새벽",
                color: "bg-gradient-to-r from-coral/10 to-teal/10",
                borderColor: "border-teal/15",
                lead: true,
              },
              {
                name: "굴절/프리즘",
                nameEn: "Refraction",
                desc: "빛의 스펙트럼 분리. 분광 그래프 패턴을 브랜드 패턴으로 전환.",
                apply: "로고 시스템, 제너레이티브 패턴, 데이터 시각화",
                ref: "프리즘, 분광계 출력",
                color: "bg-gradient-to-br from-iris/10 via-white to-teal/10",
                borderColor: "border-iris/10",
                lead: false,
              },
            ].map((item) => (
              <div key={item.name} className={`${item.color} rounded-2xl p-6 border ${item.borderColor}`}>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-sm font-bold text-charcoal">{item.name}</span>
                  <span className="text-xs text-slate">{item.nameEn}</span>
                  {item.lead && (
                    <span className="text-[9px] font-medium text-teal bg-teal/10 px-1.5 py-0.5 rounded">
                      LEAD
                    </span>
                  )}
                </div>
                <p className="text-xs text-charcoal/70 leading-relaxed mb-3">{item.desc}</p>
                <div className="space-y-1">
                  <p className="text-[10px] text-slate">
                    <strong className="text-charcoal/60">적용:</strong> {item.apply}
                  </p>
                  <p className="text-[10px] text-slate">
                    <strong className="text-charcoal/60">레퍼런스:</strong> {item.ref}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Nothing Transparency Reference */}
      <SectionReveal delay={0.12}>
        <div className="mb-16">
          <div className="bg-charcoal rounded-2xl p-6 md:p-8 text-white relative overflow-hidden">
            {/* Glass-like highlight */}
            <div className="absolute top-0 right-0 w-96 h-32 bg-gradient-to-bl from-white/5 to-transparent pointer-events-none rounded-br-2xl" />
            <div className="relative z-10">
              <p className="text-xs tracking-[0.3em] uppercase text-teal mb-3">
                Design Philosophy
              </p>
              <h2 className="text-xl font-bold mb-3">
                과학을 숨기지 않고 보여주는 디자인
              </h2>
              <p className="text-sm text-white/60 leading-relaxed mb-6 max-w-xl">
                Nothing Phone은 투명 케이싱으로 내부 기판을 보여준다.
                pikipixi는 투명 유리로 제형을 보여주고, 성분 농도를 공개하고,
                논문 DOI를 패키지에 넣는다.
                숨길 것이 없으면, 보여주는 것이 디자인이 된다.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: "Nothing", point: "내부 기판 = 디자인" },
                  { label: "pikipixi", point: "내부 제형 = 디자인" },
                  { label: "Nothing", point: "LED 글리프 = 알림" },
                  { label: "pikipixi", point: "SpectraMap = 품질 증거" },
                ].map((item, i) => (
                  <div key={i} className="bg-white/5 rounded-xl p-3">
                    <p className="text-[10px] text-teal font-bold mb-1">{item.label}</p>
                    <p className="text-[10px] text-white/50">{item.point}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* SpectraMap Pattern System */}
      <SectionReveal delay={0.15}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-2">SpectraMap 패턴</h2>
          <p className="text-xs text-slate mb-6">
            PiQuant 분광계의 실제 파형 데이터를 추상화한 제너레이티브 VI.
            분광학에서 출발한 브랜드의 시각적 증거.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-coral/5 rounded-2xl p-6 text-center border border-coral/10">
              <div className="flex justify-center mb-4">
                <SpectraMap width={200} height={60} color="#E8967A" />
              </div>
              <p className="text-xs font-medium text-charcoal">에센스 패턴</p>
              <p className="text-[10px] text-slate">부드러운 곡선 — 액체의 흐름</p>
            </div>
            <div className="bg-teal/5 rounded-2xl p-6 text-center border border-teal/10">
              <div className="flex justify-center mb-4">
                <SpectraMap width={200} height={60} color="#3B9C94" />
              </div>
              <p className="text-xs font-medium text-charcoal">미스트 패턴</p>
              <p className="text-[10px] text-slate">미세한 진동 — 기체의 분산</p>
            </div>
            <div className="bg-iris/5 rounded-2xl p-6 text-center border border-iris/10">
              <div className="flex justify-center mb-4">
                <SpectraMap width={200} height={60} color="#5B4A8A" />
              </div>
              <p className="text-xs font-medium text-charcoal">과학 패턴</p>
              <p className="text-[10px] text-slate">복합 파형 — 분광 분석</p>
            </div>
          </div>

          <div className="mt-6 bg-charcoal rounded-2xl p-6">
            <p className="text-xs text-white/40 mb-3">다크 배경 활용</p>
            <div className="flex flex-wrap gap-8 justify-center">
              <SpectraMap width={240} height={40} color="#E8967A" />
              <SpectraMap width={240} height={40} color="#3B9C94" />
              <SpectraMap width={240} height={40} color="#5B4A8A" />
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Photography Direction */}
      <SectionReveal delay={0.2}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">포토그래피 디렉션</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <ImagePlaceholder
                alt="pikipixi 포토그래피 디렉션 — 투명 유리 병, 아침 빛, 대리석"
                prompt="Two transparent glass bottles (pump essence and spray mist) on white marble surface, soft morning light creating caustic patterns through clear glass, golden ivory essence visible inside pump bottle, coral-white gradient caps with soft touch matte finish, minimal clean composition, Korean premium beauty editorial photography, 4K"
                aspect="square"
              />
            </div>
            <div className="space-y-4">
              <div className="bg-morning/50 rounded-xl p-4 border border-coral/5">
                <p className="text-xs font-bold text-coral-dark mb-1">조명</p>
                <p className="text-xs text-slate">아침 빛(모닝 라이트). 투명 유리를 관통하며 코스틱 패턴을 만드는 자연광.</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <p className="text-xs font-bold text-charcoal mb-1">구도</p>
                <p className="text-xs text-slate">미니멀 클린. 화이트 또는 마블 배경. 여백 충분히. 밝고 환한 톤.</p>
              </div>
              <div className="bg-teal/5 rounded-xl p-4 border border-teal/10">
                <p className="text-xs font-bold text-teal-dark mb-1">투명 유리 = 핵심 소재</p>
                <p className="text-xs text-slate">
                  CLEAR glass 필수. 유리를 통과하는 빛의 굴절, 에센스의 골든 아이보리 투과,
                  코스틱 패턴 포착. 프로스트 유리(A) 또는 앰버 유리(C)는 사용하지 않는다.
                </p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <p className="text-xs font-bold text-charcoal mb-1">모델</p>
                <p className="text-xs text-slate">
                  등장시키지 않거나 손/뒷모습만. 제품과 과학이 주인공.
                </p>
              </div>
              <div className="bg-morning/50 rounded-xl p-4 border border-coral/5">
                <p className="text-xs font-bold text-coral-dark mb-1">색감</p>
                <p className="text-xs text-slate">
                  전체적으로 밝고 맑은 톤. 아침 햇살의 따뜻함. 코랄 온기 + 틸 차가움의 온도차.
                </p>
              </div>
              <div className="bg-iris/5 rounded-xl p-4 border border-iris/10">
                <p className="text-xs font-bold text-iris mb-1">SEM 이미지</p>
                <p className="text-xs text-slate">
                  과학 논문 Figure 형태로 프레이밍. 통계 수치 오버레이.
                  p값이 유의미한 결과는 Prism Teal로 강조.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Iridescence & Unboxing */}
      <SectionReveal delay={0.22}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-4">이리데선스 & 언박싱 순간</h2>
          <p className="text-xs text-slate mb-6 max-w-xl">
            순백의 박스를 열면, 내부의 이리데선트 포일이 빛의 스펙트럼을 펼친다.
            분광학 DNA의 물리적 체험. 일상에서 만나는 과학 발견의 순간.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-gray-100 rounded-2xl p-6 text-center">
              <div className="w-full aspect-[4/3] rounded-xl bg-white border border-gray-200 flex items-center justify-center mb-3">
                <p className="text-xs text-charcoal/30">순백 외부</p>
              </div>
              <p className="text-xs font-bold text-charcoal mb-1">박스 외부</p>
              <p className="text-[10px] text-slate">프로스트 UV 코팅. 클린. 아무것도 과하지 않은.</p>
            </div>
            <div className="bg-gradient-to-br from-coral/10 via-teal/10 to-iris/10 border border-iris/10 rounded-2xl p-6 text-center">
              <div className="w-full aspect-[4/3] rounded-xl bg-gradient-to-br from-coral/20 via-teal/15 to-iris/20 flex items-center justify-center mb-3">
                <p className="text-xs text-charcoal/40">이리데선트 포일</p>
              </div>
              <p className="text-xs font-bold text-charcoal mb-1">박스 내부</p>
              <p className="text-[10px] text-slate">열면 빛의 스펙트럼. 각도마다 다른 색상.</p>
            </div>
            <div className="bg-morning/50 border border-coral/10 rounded-2xl p-6 text-center">
              <div className="w-full aspect-[4/3] rounded-xl bg-gradient-to-b from-white to-morning flex items-center justify-center mb-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-coral via-teal to-iris" />
              </div>
              <p className="text-xs font-bold text-charcoal mb-1">홀로그래픽 씰</p>
              <p className="text-[10px] text-slate">{"\u201C"}SpectraMap analyzed. 99 rejected.{"\u201D"}</p>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Brand Personality as Soft Matter */}
      <SectionReveal delay={0.25}>
        <div className="bg-morning/40 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-charcoal mb-4">
            소프트 매터 = 브랜드 퍼스낼리티
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                physics: "반응적 (Responsive)",
                brand: "소비자의 요구에 섬세하게 응답",
              },
              {
                physics: "자기 조직화 (Self-organizing)",
                brand: "필요한 곳에 스스로 도달하는 기술",
              },
              {
                physics: "사이에 존재 (In-between)",
                brand: "과학과 감성의 경계에 서는 브랜드",
              },
              {
                physics: "부드러운 (Gentle)",
                brand: "강력한 과학이지만 결과는 자연스럽고 편안하게",
              },
            ].map((item) => (
              <div key={item.physics} className="bg-white rounded-xl p-4 border border-gray-100">
                <p className="text-xs font-bold text-iris mb-1">{item.physics}</p>
                <p className="text-xs text-slate">{item.brand}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
