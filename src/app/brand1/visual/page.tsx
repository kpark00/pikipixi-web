import { SectionReveal } from "@/components/SectionReveal";
import { SpectraMap } from "@/components/SpectraMap";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

export default function VisualLanguagePageA() {
  return (
    <>
      <SectionReveal>
        <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "#5B4A8A" }}>
          Visual Language
        </p>
        <h1 className="text-3xl md:text-4xl font-normal tracking-wide mb-2 font-[family-name:var(--font-cormorant)]" style={{ color: "#5B4A8A" }}>
          Visual Identity
        </h1>
        <h2 className="text-xl font-bold text-charcoal mb-4">
          비주얼 언어
        </h2>
        <p className="text-sm text-charcoal/70 leading-relaxed mb-12 max-w-2xl">
          소프트 매터 물리학을 디자인 언어로 번역한다.
          연구자의 서재에서 오팔레선스가 리드하는, 학술적이면서 따스한 비주얼.
        </p>
      </SectionReveal>

      {/* OPALESCENCE — Dominant hero section, its own large space */}
      <SectionReveal delay={0.05}>
        <div className="mb-16">
          <div className="rounded-3xl overflow-hidden border" style={{ borderColor: "rgba(91,74,138,0.1)" }}>
            {/* Hero area */}
            <div className="p-8 md:p-12" style={{ background: "linear-gradient(135deg, #F5F0E8 0%, #E8EDF5 40%, #F5F0E8 70%, #E8EDF5 100%)" }}>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[10px] font-mono px-2.5 py-1 rounded-full font-bold text-white" style={{ backgroundColor: "#5B4A8A" }}>
                  LEAD
                </span>
                <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#C5A55A" }}>
                  Primary Visual Concept
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-[family-name:var(--font-cormorant)] font-normal leading-tight mb-4" style={{ color: "#5B4A8A" }}>
                Opalescence
              </h2>
              <p className="text-xl font-bold text-charcoal mb-6">
                오팔레선스
              </p>
              <p className="text-base text-charcoal/60 leading-relaxed max-w-xl font-[family-name:var(--font-cormorant)] italic" style={{ color: "#5B4A8A" }}>
                프로스트 글라스를 통과하는 빛의 산란 &mdash;
                과학의 정돈된 아름다움.
                투명 매질 속에서 빛이 부드럽게 흩어지며
                밀키 루미네선스를 만들어내는 순간.
              </p>
            </div>
            {/* Detail grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0" style={{ borderTop: "1px solid rgba(91,74,138,0.08)" }}>
              <div className="p-6" style={{ borderRight: "1px solid rgba(91,74,138,0.08)" }}>
                <p className="text-[10px] tracking-[0.3em] uppercase mb-2" style={{ color: "#C5A55A" }}>
                  적용
                </p>
                <p className="text-xs text-charcoal/60 leading-relaxed">
                  프로스트 글라스 용기, 상세페이지 배경, 브랜드 필름, 전체 비주얼 톤
                </p>
              </div>
              <div className="p-6" style={{ borderRight: "1px solid rgba(91,74,138,0.08)" }}>
                <p className="text-[10px] tracking-[0.3em] uppercase mb-2" style={{ color: "#C5A55A" }}>
                  레퍼런스
                </p>
                <p className="text-xs text-charcoal/60 leading-relaxed">
                  오팔 원석, 달빛에 비친 우유, 프로스트 유리창, 서재 창문의 오후 빛
                </p>
              </div>
              <div className="p-6">
                <p className="text-[10px] tracking-[0.3em] uppercase mb-2" style={{ color: "#C5A55A" }}>
                  물리적 원리
                </p>
                <p className="text-xs text-charcoal/60 leading-relaxed">
                  투명 매질 내 빛 산란 (Tyndall effect). 유백광은 입자 크기와 빛 파장의 함수.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Supporting Visual Elements */}
      <SectionReveal delay={0.1}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-2">서포트 디자인 요소</h2>
          <p className="text-xs font-[family-name:var(--font-cormorant)] italic mb-6" style={{ color: "#5B4A8A" }}>
            Supporting soft matter design elements
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                name: "굴절/프리즘",
                nameEn: "Refraction",
                desc: "빛의 스펙트럼 분리. 분광 그래프 패턴을 브랜드 패턴으로.",
                apply: "로고 시스템, 제너레이티브 패턴, 데이터 시각화",
                ref: "프리즘, 분광계 출력, 만년필 잉크의 sheen",
              },
              {
                name: "이리데선스",
                nameEn: "Iridescence",
                desc: "나노구조와 빛의 상호작용. 서재의 빈티지 잉크병에 반사되는 빛.",
                apply: "한정판 디자인, 포일 디테일, 웹 인터랙션",
                ref: "만년필 잉크, 옛 책장의 금박, 오래된 유리병",
              },
              {
                name: "상전이",
                nameEn: "Phase Transition",
                desc: "고체-액체-기체 간 변환. 에센스(액체)에서 미스트(기체)로.",
                apply: "제품 라인 시각화, 사용 전/후 그라디언트",
                ref: "아침 안개, 잉크가 물에 퍼지는 순간",
              },
            ].map((item) => (
              <div key={item.name} className="rounded-xl p-5 border" style={{ borderColor: "rgba(91,74,138,0.1)", backgroundColor: "rgba(91,74,138,0.02)" }}>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-sm font-bold text-charcoal">{item.name}</span>
                  <span className="text-xs font-[family-name:var(--font-cormorant)] italic" style={{ color: "#5B4A8A" }}>{item.nameEn}</span>
                </div>
                <p className="text-xs text-charcoal/60 leading-relaxed mb-3">{item.desc}</p>
                <div className="space-y-1">
                  <p className="text-[10px] text-charcoal/50">
                    <strong className="text-charcoal/70">적용:</strong> {item.apply}
                  </p>
                  <p className="text-[10px] text-charcoal/50">
                    <strong className="text-charcoal/70">레퍼런스:</strong> {item.ref}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* SpectraMap Pattern System — Burnished Gold & Deep Iris */}
      <SectionReveal delay={0.15}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-2">SpectraMap 패턴</h2>
          <p className="text-xs text-charcoal/60 mb-6">
            PiQuant 분광계의 실제 파형 데이터를 추상화한 제너레이티브 VI.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Essence — Deep Iris */}
            <div className="rounded-xl p-6 text-center border" style={{ borderColor: "rgba(91,74,138,0.1)", backgroundColor: "rgba(91,74,138,0.03)" }}>
              <div className="flex justify-center mb-4">
                <SpectraMap width={200} height={60} color="#5B4A8A" />
              </div>
              <p className="text-xs font-medium text-charcoal">에센스 패턴</p>
              <p className="text-[10px] font-[family-name:var(--font-cormorant)] italic" style={{ color: "#5B4A8A" }}>
                Deep Iris &mdash; fluid curves
              </p>
            </div>
            {/* Mist — Burnished Gold */}
            <div className="rounded-xl p-6 text-center border" style={{ borderColor: "rgba(197,165,90,0.15)", backgroundColor: "rgba(197,165,90,0.04)" }}>
              <div className="flex justify-center mb-4">
                <SpectraMap width={200} height={60} color="#C5A55A" />
              </div>
              <p className="text-xs font-medium text-charcoal">미스트 패턴</p>
              <p className="text-[10px] font-[family-name:var(--font-cormorant)] italic" style={{ color: "#9E7F38" }}>
                Burnished Gold &mdash; fine oscillation
              </p>
            </div>
            {/* Science — combined */}
            <div className="rounded-xl p-6 text-center border" style={{ borderColor: "rgba(91,74,138,0.1)", backgroundColor: "rgba(232,237,245,0.4)" }}>
              <div className="flex justify-center mb-4">
                <SpectraMap width={200} height={60} color="#3D3066" />
              </div>
              <p className="text-xs font-medium text-charcoal">과학 패턴</p>
              <p className="text-[10px] font-[family-name:var(--font-cormorant)] italic" style={{ color: "#5B4A8A" }}>
                Iris Deep &mdash; spectral analysis
              </p>
            </div>
          </div>

          {/* Dark background — Deep Iris, NOT charcoal */}
          <div className="mt-4 rounded-xl p-6" style={{ backgroundColor: "#5B4A8A" }}>
            <p className="text-xs text-white/40 mb-4 font-[family-name:var(--font-cormorant)] italic">Dark surface application</p>
            <div className="flex flex-wrap gap-8 justify-center">
              <SpectraMap width={220} height={40} color="#C5A55A" />
              <SpectraMap width={220} height={40} color="#7B6AAA" />
              <SpectraMap width={220} height={40} color="#D4BC7E" />
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Photography Direction — brass, linen, frosted glass, afternoon shadows */}
      <SectionReveal delay={0.2}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-2">포토그래피 디렉션</h2>
          <p className="text-xs font-[family-name:var(--font-cormorant)] italic mb-6" style={{ color: "#5B4A8A" }}>
            Photography Direction &mdash; the Scholar{"\u2019"}s Atelier atmosphere
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <ImagePlaceholder
                alt="pikipixi \uD3EC\uD1A0\uADF8\uB798\uD53C \uB514\uB809\uC158 \u2014 \uD504\uB85C\uC2A4\uD2B8 \uAE00\uB798\uC2A4 \uBCD1, \uC624\uD6C4 \uBE5B, \uB9AC\uB128+\uD669\uB3D9 \uAE30\uAD6C"
                prompt="Two frosted glass bottles (pump essence and spray mist) on a scholarly oak desk with cream linen tablecloth and polished brass spectroscope instrument, warm golden afternoon light streaming through frosted glass window casting long diagonal shadows, leather-bound notebook open nearby with handwritten notes, dried lavender stems in a brass vase, brushed gold pump head catching light, deep iris matte velvet-touch cap, opalescent milky luminescence visible through frosted glass bottles, old academic books stacked behind, Korean premium beauty editorial photography, 4K"
                aspect="square"
                bgColor="linear-gradient(135deg, #F5F0E8 0%, #E8EDF5 30%, #F5F0E8 60%, #5B4A8A08 100%)"
              />
            </div>
            <div className="space-y-5">
              <div>
                <p className="text-xs font-bold text-charcoal mb-1">조명</p>
                <p className="text-xs text-charcoal/60 leading-relaxed">
                  오후의 따뜻한 자연광이 프로스트 유리창을 통과하며 부드럽게 확산.
                  긴 대각선 그림자. 황동 기구에 반사되는 골드빛.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-charcoal mb-1">구도</p>
                <p className="text-xs text-charcoal/60 leading-relaxed">
                  학자의 서재 책상. 리넨 테이블보와 참나무 위에 황동 기구, 가죽 노트,
                  말린 라벤더. 학술적 오브제들이 자연스럽게 배치된 스틸라이프.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-charcoal mb-1">핵심 소품</p>
                <p className="text-xs text-charcoal/60 leading-relaxed">
                  황동 분광기, 리넨 직물, 프로스트 글라스, 가죽 제본 노트,
                  말린 꽃, 대리석 표면, 만년필, 오래된 학술 서적.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-charcoal mb-1">색감</p>
                <p className="text-xs text-charcoal/60 leading-relaxed">
                  전체적으로 따뜻한 리넨 톤. Deep Iris는 캡과 라벨에서,
                  Burnished Gold는 펌프와 빛 반사에서 자연스럽게 등장.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-charcoal mb-1">모델</p>
                <p className="text-xs text-charcoal/60 leading-relaxed">
                  등장시키지 않거나 손/뒷모습만. 제품과 과학이 주인공.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-charcoal mb-1">SEM 이미지</p>
                <p className="text-xs text-charcoal/60 leading-relaxed">
                  과학 논문 Figure 형태로 프레이밍. 통계 수치 오버레이.
                  p값이 유의미한 결과는 Deep Iris로 강조.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Soft Matter = Brand Personality — Warm Linen cards with Deep Iris accents */}
      <SectionReveal delay={0.25}>
        <div className="rounded-2xl p-6 border" style={{ borderColor: "rgba(91,74,138,0.1)", backgroundColor: "rgba(91,74,138,0.02)" }}>
          <h2 className="text-lg font-bold text-charcoal mb-2">
            소프트 매터 = 브랜드 퍼스낼리티
          </h2>
          <p className="text-xs font-[family-name:var(--font-cormorant)] italic mb-5" style={{ color: "#5B4A8A" }}>
            Soft matter physics as brand personality framework
          </p>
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
              <div key={item.physics} className="rounded-xl p-4 border" style={{ borderColor: "rgba(91,74,138,0.08)", backgroundColor: "rgba(91,74,138,0.03)" }}>
                <p className="text-xs font-bold mb-1" style={{ color: "#5B4A8A" }}>{item.physics}</p>
                <p className="text-xs text-charcoal/60">{item.brand}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
