import { SectionReveal } from "@/components/SectionReveal";
import { SpectraMap } from "@/components/SpectraMap";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

export default function VisualLanguagePage() {
  return (
    <>
      {/* Iridescence Hero — the dominant visual story */}
      <SectionReveal>
        <div className="relative -mx-6 md:-mx-10 -mt-8 mb-12 rounded-b-3xl overflow-hidden">
          {/* Full iridescent gradient background */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(135deg, #1B2838 0%, #2A3D54 15%, #1B2838 25%, #D4A843 40%, #E8C07A 45%, #6BCB77 50%, #4D96FF 55%, #9B59B6 60%, #E74C9A 65%, #1B2838 75%, #2A3D54 85%, #1B2838 100%)",
              backgroundSize: "300% 300%",
              animation: "iridescent 12s ease-in-out infinite",
            }}
          />
          {/* Dark overlay to keep text readable */}
          <div className="absolute inset-0 bg-[#1B2838]/75" />
          <div className="relative px-8 md:px-14 py-16 md:py-24">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#D4A843]/60 mb-4 font-mono">
              Visual Language
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.9] text-white mb-3 font-[family-name:var(--font-cormorant)]">
              <span className="text-[#D4A843]">Iridescence</span>
              <br />
              &amp; Prism
            </h1>
            <p className="text-sm text-white/40 leading-relaxed max-w-lg">
              소프트 매터 물리학을 다크 럭셔리로 번역한다.
              이리데선스와 프리즘이 리드하고, 어둠 속의 빛이 변환의 마법을 시각화한다.
            </p>
          </div>
          <div className="relative h-[2px] bg-gradient-to-r from-[#D4A843] via-[#E8C07A] via-[#6BCB77] via-[#4D96FF] to-[#D4A843]" />
        </div>
      </SectionReveal>

      {/* The Prism Concept — White light splits into pikipixi spectrum */}
      <SectionReveal delay={0.05}>
        <div className="mb-16">
          <div className="rounded-3xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
            <div className="p-8 md:p-10">
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#D4A843]/50 mb-4 font-mono">
                The Prism Concept
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 font-[family-name:var(--font-cormorant)]">
                하나의 <span className="text-[#D4A843]">빛</span>이 스펙트럼으로 분리된다
              </h2>
              <p className="text-xs text-white/30 mb-8 max-w-lg">
                PiQuant의 분광 센서가 빛을 스펙트럼으로 분해하듯,
                pikipixi는 하나의 과학적 진실을 다양한 감각적 경험으로 분해한다.
              </p>

              {/* Visual: light → prism → spectrum */}
              <div className="flex items-center justify-center gap-0 py-6">
                {/* White light */}
                <div className="w-16 text-center">
                  <div className="w-3 h-3 rounded-full bg-white/80 mx-auto mb-2" />
                  <p className="text-[9px] text-white/20">White Light</p>
                </div>
                {/* Beam */}
                <div className="w-16 h-px bg-gradient-to-r from-white/40 to-white/10" />
                {/* Prism */}
                <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-b-[35px] border-b-[#D4A843]/30 mx-2" />
                {/* Spectrum fan */}
                <div className="flex flex-col gap-0.5 ml-2">
                  {["#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF", "#9B59B6", "#E74C9A"].map((c) => (
                    <div key={c} className="h-1 rounded-full" style={{ backgroundColor: c, width: `${40 + Math.random() * 30}px`, opacity: 0.6 }} />
                  ))}
                </div>
                {/* Label */}
                <div className="ml-4 text-center">
                  <p className="text-[9px] text-[#D4A843]/40">pikipixi</p>
                  <p className="text-[8px] text-white/15">Spectrum</p>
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                name: "이리데선스",
                nameEn: "Iridescence",
                desc: "나노구조와 빛의 상호작용으로 생기는 구조색. 각도에 따라 변하는 홀로그래픽/무지개빛. 어둠 속에서 더 극적으로 빛난다.",
                apply: "박스 내부 포일, 씰, 웹 인터랙션, 패키징 전면",
                ref: "전복 껍데기, 비눗방울, 홀로그래픽 포일",
                gradient: "linear-gradient(135deg, #1B2838 0%, #D4A843 25%, #6BCB77 50%, #4D96FF 75%, #1B2838 100%)",
                lead: true,
              },
              {
                name: "프리즘",
                nameEn: "Prism / Refraction",
                desc: "빛의 스펙트럼 분리. 분광 그래프 패턴을 브랜드 패턴으로 전환. 골드 빛이 어둠을 관통하며 스펙트럼으로 분산.",
                apply: "로고 시스템, 제너레이티브 패턴, 데이터 시각화, 상세페이지 배경",
                ref: "프리즘, 분광계 출력, 다크 프리즘 포토그래피",
                gradient: "linear-gradient(135deg, #1B2838 0%, #2A3D54 30%, #D4A843 50%, #E8C07A 70%, #1B2838 100%)",
                lead: true,
              },
              {
                name: "상전이",
                nameEn: "Phase Transition",
                desc: "고체-액체-기체 간 변환. 다크 네이비에서 골드로, 골드에서 앰버로 모핑하는 그라디언트.",
                apply: "에센스(액체)→미스트(기체) 제품 라인 시각화, 언박싱 경험",
                ref: "용광로의 금속 변환, 연금술의 변성",
                gradient: "linear-gradient(135deg, #1B2838 0%, #B08A2E 40%, #D4A843 60%, #E8C07A 80%, #F0D49A 100%)",
              },
              {
                name: "오팔레선스",
                nameEn: "Opalescence",
                desc: "투명 매질 내 빛 산란이 만드는 부드러운 유백광. 다크 앰버 유리를 통해 보이는 골든 글로우.",
                apply: "앰버 유리 용기의 제형 투과, 브랜드 필름, 배경 텍스처",
                ref: "앰버 속 빛, 위스키 잔의 골드 투과",
                gradient: "linear-gradient(135deg, #2A3D54 0%, #E8C07A 30%, #FAF5EF 50%, #E8C07A 70%, #2A3D54 100%)",
              },
            ].map((item) => (
              <div key={item.name} className="rounded-2xl overflow-hidden border border-[#D4A843]/10">
                {/* Gradient strip */}
                <div className="h-20" style={{ background: item.gradient }} />
                <div className="p-5" style={{ backgroundColor: "#1B2838" }}>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-sm font-bold text-white">{item.name}</span>
                    <span className="text-xs text-white/30">{item.nameEn}</span>
                    {item.lead && (
                      <span className="text-[9px] font-bold text-[#1B2838] bg-[#D4A843] px-1.5 py-0.5 rounded">
                        LEAD
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-white/40 leading-relaxed mb-3">{item.desc}</p>
                  <div className="space-y-1 text-[10px]">
                    <p className="text-white/20">
                      <strong className="text-white/30">적용:</strong> {item.apply}
                    </p>
                    <p className="text-white/20">
                      <strong className="text-white/30">레퍼런스:</strong> {item.ref}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* SpectraMap Pattern System — all gold/amber on dark */}
      <SectionReveal delay={0.15}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-2">SpectraMap 패턴</h2>
          <p className="text-xs text-slate mb-6">
            PiQuant 분광계의 실제 파형 데이터를 추상화한 제너레이티브 VI.
            옵션 C에서는 골드/앰버 계열로 렌더링하여 연금술적 변환을 시각화한다.
          </p>

          <div className="rounded-3xl p-6 md:p-8" style={{ backgroundColor: "#1B2838" }}>
            <p className="text-[10px] text-white/20 mb-6 font-mono">Midnight Navy background (primary)</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center rounded-xl p-4 border border-white/5" style={{ backgroundColor: "rgba(255,255,255,0.02)" }}>
                <div className="flex justify-center mb-4">
                  <SpectraMap width={200} height={60} color="#D4A843" />
                </div>
                <p className="text-xs font-medium text-[#D4A843]">에센스 패턴</p>
                <p className="text-[10px] text-white/20">Transmute Gold &mdash; 액체의 흐름</p>
              </div>
              <div className="text-center rounded-xl p-4 border border-white/5" style={{ backgroundColor: "rgba(255,255,255,0.02)" }}>
                <div className="flex justify-center mb-4">
                  <SpectraMap width={200} height={60} color="#E8C07A" />
                </div>
                <p className="text-xs font-medium text-[#E8C07A]">미스트 패턴</p>
                <p className="text-[10px] text-white/20">Elixir Amber &mdash; 기체의 분산</p>
              </div>
              <div className="text-center rounded-xl p-4 border border-white/5" style={{ backgroundColor: "rgba(255,255,255,0.02)" }}>
                <div className="flex justify-center mb-4">
                  <SpectraMap width={200} height={60} color="#9CA3AF" />
                </div>
                <p className="text-xs font-medium text-[#9CA3AF]">과학 패턴</p>
                <p className="text-[10px] text-white/20">Grey &mdash; 분석 데이터 그래프</p>
              </div>
            </div>

            {/* Light background variants */}
            <p className="text-[10px] text-white/15 mb-4 font-mono">Light background variants</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#FAF5EF] rounded-xl p-4 text-center">
                <div className="flex justify-center mb-3">
                  <SpectraMap width={180} height={50} color="#1B2838" />
                </div>
                <p className="text-[10px] font-medium text-charcoal">Navy on Ivory</p>
              </div>
              <div className="bg-[#FAF5EF] rounded-xl p-4 text-center">
                <div className="flex justify-center mb-3">
                  <SpectraMap width={180} height={50} color="#D4A843" />
                </div>
                <p className="text-[10px] font-medium text-charcoal">Gold on Ivory</p>
              </div>
              <div className="bg-[#FAF5EF] rounded-xl p-4 text-center">
                <div className="flex justify-center mb-3">
                  <SpectraMap width={180} height={50} color="#B08A2E" />
                </div>
                <p className="text-[10px] font-medium text-charcoal">Dark Gold &mdash; print</p>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Photography Direction — dark moody */}
      <SectionReveal delay={0.2}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">포토그래피 디렉션</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ImagePlaceholder
              alt="pikipixi Option C — 다크 앰버 유리 병, 골드 하이라이트, 프리즘 스펙트럼, 미드나잇 분위기"
              prompt="Two dark amber glass bottles (pump essence and spray mist) on matte black surface, dramatic side lighting creating golden glow through amber glass, gold metallic pump and spray heads, Midnight Navy rubber-coated caps, prism spectrum rainbow light refracting through glass, dark moody atmosphere with gold accents, Korean luxury beauty editorial photography, 4K"
              aspect="square"
              bgColor="linear-gradient(135deg, #1B2838 0%, #2A3D54 30%, #D4A843 50%, #2A3D54 70%, #1B2838 100%)"
            />
            <div className="rounded-2xl p-6" style={{ backgroundColor: "#1B2838" }}>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#D4A843]/40 mb-4 font-mono">Photography Rules</p>
              <div className="space-y-4">
                {[
                  { label: "조명", desc: "드라마틱 사이드 라이팅. 앰버 유리를 통과하는 골든 글로우. 어둠 속 빛 포착." },
                  { label: "구도", desc: "다크 무디. 블랙/네이비 배경. 명암 대비 극대화. 여백은 어둠으로." },
                  { label: "소프트 매터", desc: "앰버 유리를 통과하는 빛의 굴절, 프리즘 스펙트럼 레인보우, 홀로그래픽 씰의 구조색, 골드 펌프의 메탈릭 반사." },
                  { label: "모델", desc: "등장시키지 않거나 손/뒷모습만. 제품과 빛이 주인공." },
                  { label: "색감", desc: "전체적으로 다크 무디. 네이비/블랙 배경에 골드/앰버 하이라이트. 프리즘 스펙트럼은 절제된 포인트로만." },
                  { label: "SEM", desc: "다크 배경 위 골드/앰버 팔스 컬러링. 유의미한 결과는 골드 배지로 표시." },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="text-xs font-bold text-[#D4A843] mb-1">{item.label}</p>
                    <p className="text-[10px] text-white/40 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Alchemy Metaphor — transformation visual */}
      <SectionReveal delay={0.25}>
        <div className="mb-16">
          <h2 className="text-lg font-bold text-charcoal mb-6">연금술 메타포</h2>
          <div className="rounded-3xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
            <div className="p-8 md:p-10">
              <p className="text-xl md:text-2xl font-bold text-white mb-6 font-[family-name:var(--font-cormorant)]">
                {"\u201C"}Lead &rarr; <span className="text-[#D4A843]">Gold</span>{"\u201D"} as a visual system
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <div className="rounded-xl p-4 border border-white/5" style={{ backgroundColor: "rgba(255,255,255,0.02)" }}>
                    <p className="text-xs font-bold text-white/60 mb-1">Before</p>
                    <p className="text-[10px] text-white/30">탈색, 손상, 건조 &mdash; 회색/무채색 비주얼</p>
                    <p className="text-[10px] text-white/15 mt-1">SEM: 거친 큐티클 표면</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="rounded-xl p-4 border border-[#D4A843]/15" style={{ backgroundColor: "rgba(212,168,67,0.05)" }}>
                    <p className="text-xs font-bold text-[#D4A843] mb-1">Transmutation</p>
                    <p className="text-[10px] text-white/40">Corelink-S 활성화 &mdash; 골드 글로우 이펙트</p>
                    <p className="text-[10px] text-[#D4A843]/30 mt-1">분자 결합 재건 시각화</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="rounded-xl p-4 border border-[#E8C07A]/15" style={{ backgroundColor: "rgba(232,192,122,0.05)" }}>
                    <p className="text-xs font-bold text-[#E8C07A] mb-1">After &mdash; Gold</p>
                    <p className="text-[10px] text-white/40">윤기, 프리즘 반사 &mdash; 이리데선트 비주얼</p>
                    <p className="text-[10px] text-[#E8C07A]/30 mt-1">SEM: 매끈한 큐티클 &mdash; 골드 컬러링</p>
                  </div>
                </div>
              </div>
              <p className="text-xs text-white/15 mt-6 font-[family-name:var(--font-cormorant)] italic text-center">
                모든 비포/애프터 시각 자료에 이 연금술 색상 코드를 적용한다
              </p>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Brand Personality as Soft Matter */}
      <SectionReveal delay={0.3}>
        <div className="rounded-3xl overflow-hidden" style={{ backgroundColor: "#1B2838" }}>
          <div className="h-1 bg-gradient-to-r from-[#D4A843] via-[#E8C07A] to-[#D4A843]" />
          <div className="p-8 md:p-10">
            <h2 className="text-xl font-bold text-white mb-6 font-[family-name:var(--font-cormorant)]">
              소프트 매터 = 브랜드 <span className="text-[#D4A843]">퍼스낼리티</span>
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
                <div key={item.physics} className="rounded-xl p-4 border border-[#D4A843]/10" style={{ backgroundColor: "rgba(212,168,67,0.05)" }}>
                  <p className="text-xs font-bold text-[#D4A843] mb-1">{item.physics}</p>
                  <p className="text-xs text-white/40">{item.brand}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* CSS Animations */}
      <style>{`
        @keyframes iridescent {
          0% { background-position: 0% 0%; }
          50% { background-position: 100% 100%; }
          100% { background-position: 0% 0%; }
        }
      `}</style>
    </>
  );
}
