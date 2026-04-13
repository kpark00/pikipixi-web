import { SectionReveal } from "@/components/SectionReveal";
import { SpectraMap } from "@/components/SpectraMap";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

export default function VisualLanguagePageA() {
  return (
    <>
      <SectionReveal>
        <p className="text-xs tracking-[0.3em] uppercase text-iris mb-4">
          Visual Language
        </p>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-charcoal mb-2">
          비주얼 언어
        </h1>
        <p className="text-sm text-slate leading-relaxed mb-12 max-w-2xl">
          소프트 매터 물리학을 디자인 언어로 번역한다.
          연구자의 서재에서 오팔레선스가 리드하는, 학술적이면서 따스한 비주얼.
        </p>
      </SectionReveal>

      {/* 4 Soft Matter Elements */}
      <SectionReveal delay={0.05}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">소프트 매터 디자인 요소</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                name: "오팔레선스",
                nameEn: "Opalescence",
                desc: "투명 매질 내 빛 산란이 만드는 부드러운 유백광. 프로스트 글라스와 밀키 루미네선스.",
                apply: "프로스트 글라스 용기, 상세페이지 배경, 브랜드 필름, 전체 톤",
                ref: "오팔 원석, 달빛에 비친 우유, 프로스트 유리창",
                color: "bg-gradient-to-br from-[#F5F0E8] via-[#E8EDF5] to-[#F5F0E8]",
                lead: true,
              },
              {
                name: "굴절/프리즘",
                nameEn: "Refraction",
                desc: "빛의 스펙트럼 분리. 분광 그래프 패턴을 브랜드 패턴으로 전환.",
                apply: "로고 시스템, 제너레이티브 패턴, 데이터 시각화",
                ref: "프리즘, 분광계 출력, 만년필 잉크의 sheen",
                color: "bg-gradient-to-br from-iris/10 via-white to-[#C5A55A]/10",
              },
              {
                name: "이리데선스",
                nameEn: "Iridescence",
                desc: "나노구조와 빛의 상호작용으로 생기는 구조색. 서재의 빈티지 잉크병에 반사되는 빛.",
                apply: "한정판 디자인, 포일 디테일, 웹 인터랙션",
                ref: "만년필 잉크, 옛 책장의 금박, 오래된 유리병",
                color: "bg-gradient-to-br from-iris/10 via-[#C5A55A]/5 to-iris/10",
              },
              {
                name: "상전이",
                nameEn: "Phase Transition",
                desc: "고체-액체-기체 간 변환. 에센스(액체)→미스트(기체) 제품 라인 시각화.",
                apply: "제품 라인 시각화, 사용 전/후 그라디언트",
                ref: "아침 안개, 잉크가 물에 퍼지는 순간",
                color: "bg-gradient-to-r from-iris/10 to-[#C5A55A]/10",
              },
            ].map((item) => (
              <div key={item.name} className={`${item.color} rounded-2xl p-6 border border-gray-100`}>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-sm font-bold text-charcoal">{item.name}</span>
                  <span className="text-xs text-slate">{item.nameEn}</span>
                  {item.lead && (
                    <span className="text-[9px] font-medium text-iris bg-iris/10 px-1.5 py-0.5 rounded">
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

      {/* SpectraMap Pattern System */}
      <SectionReveal delay={0.1}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-2">SpectraMap 패턴</h2>
          <p className="text-xs text-slate mb-6">
            PiQuant 분광계의 실제 파형 데이터를 추상화한 제너레이티브 VI.
            분광학에서 출발한 브랜드의 시각적 증거.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Essence pattern */}
            <div className="rounded-2xl p-6 text-center" style={{ backgroundColor: "#F5F0E8" }}>
              <div className="flex justify-center mb-4">
                <SpectraMap width={200} height={60} color="#5B4A8A" />
              </div>
              <p className="text-xs font-medium text-charcoal">에센스 패턴</p>
              <p className="text-[10px] text-slate">Deep Iris 부드러운 곡선 — 액체의 흐름</p>
            </div>
            {/* Mist pattern */}
            <div className="rounded-2xl p-6 text-center" style={{ backgroundColor: "#F5F0E8" }}>
              <div className="flex justify-center mb-4">
                <SpectraMap width={200} height={60} color="#C5A55A" />
              </div>
              <p className="text-xs font-medium text-charcoal">미스트 패턴</p>
              <p className="text-[10px] text-slate">Burnished Gold 미세한 진동 — 기체의 분산</p>
            </div>
            {/* Brand pattern */}
            <div className="rounded-2xl p-6 text-center" style={{ backgroundColor: "#E8EDF5" }}>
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
              <SpectraMap width={240} height={40} color="#5B4A8A" />
              <SpectraMap width={240} height={40} color="#C5A55A" />
              <SpectraMap width={240} height={40} color="#7B6AAA" />
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Photography Direction */}
      <SectionReveal delay={0.15}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">포토그래피 디렉션</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <ImagePlaceholder
                alt="pikipixi 포토그래피 디렉션 — 프로스트 글라스 병, 오후 빛, 리넨+대리석"
                prompt="Two frosted glass bottles (pump essence and spray mist) on scholarly desk with linen cloth and white marble, warm afternoon golden light casting long shadows, brushed gold pump head, deep iris matte velvet-touch cap, opalescent milky luminescence visible through frosted glass, old books and dried flowers in background, academic atelier atmosphere, Korean premium beauty editorial photography, 4K"
                aspect="square"
                bgColor="linear-gradient(135deg, #F5F0E8 0%, #E8EDF520 50%, #5B4A8A10 100%)"
              />
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold text-charcoal mb-1">조명</p>
                <p className="text-xs text-slate">오후의 따뜻한 자연광. 긴 그림자. 프로스트 글라스를 통과하는 확산광.</p>
              </div>
              <div>
                <p className="text-xs font-bold text-charcoal mb-1">구도</p>
                <p className="text-xs text-slate">학자의 서재. 리넨/마블 배경. 오래된 서적, 말린 꽃 소품.</p>
              </div>
              <div>
                <p className="text-xs font-bold text-charcoal mb-1">소프트 매터 요소</p>
                <p className="text-xs text-slate">
                  프로스트 글라스의 유백광(오팔레선스), 골드 금속 마감의 따스한 반사,
                  리넨 위에 드리워진 빛의 산란.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-charcoal mb-1">모델</p>
                <p className="text-xs text-slate">
                  등장시키지 않거나 손/뒷모습만. 제품과 과학이 주인공.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-charcoal mb-1">색감</p>
                <p className="text-xs text-slate">
                  전체적으로 따뜻한 리넨 톤. Deep Iris 포인트 + Gold 악센트의 학술적 중후함.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-charcoal mb-1">SEM 이미지</p>
                <p className="text-xs text-slate">
                  과학 논문 Figure 형태로 프레이밍. 통계 수치 오버레이.
                  p값이 유의미한 결과는 Deep Iris로 강조.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Brand Personality as Soft Matter */}
      <SectionReveal delay={0.2}>
        <div className="rounded-2xl p-6" style={{ backgroundColor: "#F5F0E8" }}>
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
              <div key={item.physics} className="bg-white rounded-xl p-4">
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
