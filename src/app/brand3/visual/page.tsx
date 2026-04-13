import { SectionReveal } from "@/components/SectionReveal";
import { SpectraMap } from "@/components/SpectraMap";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

export default function VisualLanguagePage() {
  return (
    <>
      <SectionReveal>
        <p className="text-xs tracking-[0.3em] uppercase text-[#D4A843] mb-4">
          Visual Language
        </p>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-charcoal mb-2">
          비주얼 언어
        </h1>
        <p className="text-sm text-slate leading-relaxed mb-12 max-w-2xl">
          소프트 매터 물리학을 다크 럭셔리로 번역한다.
          이리데선스와 프리즘이 리드하고, 어둠 속의 빛이 변환의 마법을 시각화한다.
        </p>
      </SectionReveal>

      {/* 4 Soft Matter Elements */}
      <SectionReveal delay={0.05}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">소프트 매터 디자인 요소</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                name: "이리데선스",
                nameEn: "Iridescence",
                desc: "나노구조와 빛의 상호작용으로 생기는 구조색. 각도에 따라 변하는 홀로그래픽/무지개빛. 어둠 속에서 더 극적으로 빛난다.",
                apply: "박스 내부 포일, 씰, 웹 인터랙션, 패키징 전면",
                ref: "전복 껍데기, 비눗방울, 홀로그래픽 포일",
                color: "bg-gradient-to-br from-[#1B2838] via-[#2A3D54] to-[#1B2838]",
                textColor: "text-white",
                descColor: "text-white/60",
                labelColor: "text-white/40",
                lead: true,
              },
              {
                name: "프리즘",
                nameEn: "Prism / Refraction",
                desc: "빛의 스펙트럼 분리. 분광 그래프 패턴을 브랜드 패턴으로 전환. 골드 빛이 어둠을 관통하며 스펙트럼으로 분산.",
                apply: "로고 시스템, 제너레이티브 패턴, 데이터 시각화, 상세페이지 배경",
                ref: "프리즘, 분광계 출력, 다크 프리즘 포토그래피",
                color: "bg-gradient-to-br from-[#1B2838] via-[#D4A843]/20 to-[#1B2838]",
                textColor: "text-white",
                descColor: "text-white/60",
                labelColor: "text-white/40",
                lead: true,
              },
              {
                name: "상전이",
                nameEn: "Phase Transition",
                desc: "고체-액체-기체 간 변환. 다크 네이비에서 골드로, 골드에서 앰버로 모핑하는 그라디언트.",
                apply: "에센스(액체)→미스트(기체) 제품 라인 시각화, 언박싱 경험",
                ref: "용광로의 금속 변환, 연금술의 변성",
                color: "bg-gradient-to-r from-[#1B2838] via-[#D4A843] to-[#E8C07A]",
                textColor: "text-white",
                descColor: "text-white/70",
                labelColor: "text-white/50",
              },
              {
                name: "오팔레선스",
                nameEn: "Opalescence",
                desc: "투명 매질 내 빛 산란이 만드는 부드러운 유백광. 다크 앰버 유리를 통해 보이는 골든 글로우.",
                apply: "앰버 유리 용기의 제형 투과, 브랜드 필름, 배경 텍스처",
                ref: "앰버 속 빛, 위스키 잔의 골드 투과",
                color: "bg-gradient-to-br from-[#FAF5EF] via-[#E8C07A]/30 to-[#FAF5EF]",
                textColor: "text-charcoal",
                descColor: "text-charcoal/60",
                labelColor: "text-charcoal/40",
              },
            ].map((item) => (
              <div key={item.name} className={`${item.color} rounded-2xl p-6 border border-gray-100/10`}>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className={`text-sm font-bold ${item.textColor}`}>{item.name}</span>
                  <span className={`text-xs ${item.descColor}`}>{item.nameEn}</span>
                  {item.lead && (
                    <span className="text-[9px] font-medium text-[#D4A843] bg-[#D4A843]/10 px-1.5 py-0.5 rounded">
                      LEAD
                    </span>
                  )}
                </div>
                <p className={`text-xs ${item.descColor} leading-relaxed mb-3`}>{item.desc}</p>
                <div className="space-y-1">
                  <p className={`text-[10px] ${item.labelColor}`}>
                    <strong className={item.descColor}>적용:</strong> {item.apply}
                  </p>
                  <p className={`text-[10px] ${item.labelColor}`}>
                    <strong className={item.descColor}>레퍼런스:</strong> {item.ref}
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
            옵션 C에서는 골드/앰버 계열로 렌더링하여 연금술적 변환을 시각화한다.
          </p>

          {/* Dark background — primary for Option C */}
          <div className="rounded-2xl p-6 mb-6" style={{ backgroundColor: "#1B2838" }}>
            <p className="text-xs text-white/40 mb-4">Midnight Navy 배경 (primary)</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <SpectraMap width={200} height={60} color="#D4A843" />
                </div>
                <p className="text-xs font-medium text-[#D4A843]">에센스 패턴</p>
                <p className="text-[10px] text-white/40">골드 곡선 — 액체의 흐름</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <SpectraMap width={200} height={60} color="#E8C07A" />
                </div>
                <p className="text-xs font-medium text-[#E8C07A]">미스트 패턴</p>
                <p className="text-[10px] text-white/40">앰버 진동 — 기체의 분산</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <SpectraMap width={200} height={60} color="#9CA3AF" />
                </div>
                <p className="text-xs font-medium text-[#9CA3AF]">과학 패턴</p>
                <p className="text-[10px] text-white/40">그레이 복합 파형 — 분석</p>
              </div>
            </div>
          </div>

          {/* Light background */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#FAF5EF] rounded-2xl p-6 text-center">
              <div className="flex justify-center mb-4">
                <SpectraMap width={200} height={60} color="#1B2838" />
              </div>
              <p className="text-xs font-medium text-charcoal">네이비 패턴</p>
              <p className="text-[10px] text-slate">라이트 배경에서의 패턴</p>
            </div>
            <div className="bg-[#FAF5EF] rounded-2xl p-6 text-center">
              <div className="flex justify-center mb-4">
                <SpectraMap width={200} height={60} color="#D4A843" />
              </div>
              <p className="text-xs font-medium text-charcoal">골드 패턴</p>
              <p className="text-[10px] text-slate">아이보리 위의 악센트</p>
            </div>
            <div className="bg-[#FAF5EF] rounded-2xl p-6 text-center">
              <div className="flex justify-center mb-4">
                <SpectraMap width={200} height={60} color="#B08A2E" />
              </div>
              <p className="text-xs font-medium text-charcoal">다크 골드 패턴</p>
              <p className="text-[10px] text-slate">인쇄용 고대비 버전</p>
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
                alt="pikipixi Option C — 다크 앰버 유리 병, 골드 하이라이트, 프리즘 스펙트럼"
                prompt="Two dark amber glass bottles (pump essence and spray mist) on matte black surface, dramatic side lighting creating golden glow through amber glass, gold metallic pump and spray heads, Midnight Navy rubber-coated caps, prism spectrum rainbow light refracting through glass, dark moody atmosphere with gold accents, Korean luxury beauty editorial photography, 4K"
                aspect="square"
                bgColor="linear-gradient(135deg, #1B2838 0%, #2A3D54 50%, #1B2838 100%)"
              />
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold text-charcoal mb-1">조명</p>
                <p className="text-xs text-slate">드라마틱 사이드 라이팅. 앰버 유리를 통과하는 골든 글로우. 어둠 속 빛 포착.</p>
              </div>
              <div>
                <p className="text-xs font-bold text-charcoal mb-1">구도</p>
                <p className="text-xs text-slate">다크 무디. 블랙/네이비 배경. 명암 대비 극대화. 여백은 어둠으로.</p>
              </div>
              <div>
                <p className="text-xs font-bold text-charcoal mb-1">소프트 매터 요소</p>
                <p className="text-xs text-slate">
                  앰버 유리를 통과하는 빛의 굴절, 프리즘 스펙트럼 레인보우,
                  홀로그래픽 씰의 구조색, 골드 펌프의 메탈릭 반사.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-charcoal mb-1">모델</p>
                <p className="text-xs text-slate">
                  등장시키지 않거나 손/뒷모습만. 제품과 빛이 주인공.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-charcoal mb-1">색감</p>
                <p className="text-xs text-slate">
                  전체적으로 다크 무디. 네이비/블랙 배경에 골드/앰버 하이라이트.
                  프리즘 스펙트럼은 절제된 포인트로만.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-charcoal mb-1">SEM 이미지</p>
                <p className="text-xs text-slate">
                  다크 배경 위 골드/앰버 팔스 컬러링. 통계 수치는 Transmute Gold로 강조.
                  p값이 유의미한 결과는 골드 배지로 표시.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Brand Personality as Soft Matter */}
      <SectionReveal delay={0.2}>
        <div className="rounded-2xl p-6" style={{ backgroundColor: "#1B2838" }}>
          <h2 className="text-lg font-bold text-white mb-4">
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
                physics: "변환 (Transmutation)",
                brand: "어둠에서 빛으로, 손상에서 회복으로의 연금술",
              },
            ].map((item) => (
              <div key={item.physics} className="rounded-xl p-4" style={{ backgroundColor: "rgba(212, 168, 67, 0.08)" }}>
                <p className="text-xs font-bold text-[#D4A843] mb-1">{item.physics}</p>
                <p className="text-xs text-white/60">{item.brand}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>
    </>
  );
}
