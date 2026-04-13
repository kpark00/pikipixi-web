import { SectionReveal } from "@/components/SectionReveal";
import { SpectraMap } from "@/components/SpectraMap";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Story — pikipixi",
  description: "분광학 기술 기업에서 태어난 헤어케어. PiQuant에서 pikipixi까지, Bridge의 이야기.",
};

export default function StoryPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-b from-morning/40 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal>
            <p className="text-xs tracking-[0.3em] uppercase text-teal mb-6">
              Brand Story
            </p>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight text-charcoal mb-6 max-w-2xl">
              빛을 읽는 기술이,
              <br />
              모발을 읽는 과학이 되다
            </h1>
            <p className="text-lg text-slate leading-relaxed max-w-xl">
              분광학 기술 기업에서 태어난 헤어케어.
              정량적 결과와 감성적 선호 사이에 다리를 놓다.
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* PiQuant Origin */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <SectionReveal>
              <ImagePlaceholder
                alt="프리즘이 백색광을 스펙트럼으로 분리하는 모습 → 투명 유리 에센스 병으로 연결되는 그래픽"
                prompt="Scientific glass prism splitting white light into visible spectrum rainbow, transitioning into transparent glass cosmetic bottle with golden essence, conceptual bridge between laboratory optics and beauty product, clean white background, minimal elegant composition, 4K"
                aspect="landscape"
              />
            </SectionReveal>

            <SectionReveal delay={0.1}>
              <p className="text-xs tracking-[0.3em] uppercase text-iris mb-4">
                PiQuant Origins
              </p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight text-charcoal mb-6">
                분광학 기술 기업이
                왜 에센스를 만드냐고요?
              </h2>
              <div className="space-y-4 text-base text-slate leading-relaxed">
                <p>
                  PiQuant는 빛으로 물질을 분석하는 분광학 기술 기업입니다.
                  화장품에 빛을 쏘면, 겉에 쓰여 있는 것과 안에서 실제로 일어나는 일이
                  다른 경우가 꽤 있었습니다.
                </p>
                <p>
                  &ldquo;단백질 20,000ppm&rdquo;의 표기와 &ldquo;그 단백질이 모발 어디까지
                  도달하는가&rdquo;는 전혀 다른 질문이라는 것을 알게 되었습니다.
                </p>
                <p className="text-charcoal font-medium">
                  그걸 보면서 가만히 있을 수가 없었습니다.
                  직접 만들면 되잖아. 그래서 만들었습니다.
                </p>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Soft Matter Physics */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal>
            <div className="max-w-2xl mx-auto text-center mb-16">
              <p className="text-xs tracking-[0.3em] uppercase text-teal mb-6">
                Soft Matter Visual Language
              </p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight text-charcoal mb-4">
                소프트 매터 — 부드러운 과학
              </h2>
              <p className="text-base text-slate leading-relaxed">
                리포좀, 에멀전, 콜로이드. 딱딱하지도 않고, 흘러내리지도 않는 물질들.
                자극에 부드럽게 반응하고, 스스로 구조를 만들고, 필요한 곳을 찾아가는 물질들.
              </p>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Iridescence", ko: "무지갯빛", desc: "빛이 나노 구조와 만나 만드는 구조적 색. 비눗방울, 조개 껍데기, 나비 날개." },
              { name: "Opalescence", ko: "유백광", desc: "투명한 매질 안에서 빛이 산란되며 만드는 부드러운 발광. 오팔, 달빛 우유." },
              { name: "Phase Transition", ko: "상전이", desc: "물이 수증기가 되듯이. 에센스(액체) → 미스트(기체). 복원에서 보호로." },
              { name: "Refraction", ko: "굴절", desc: "빛이 매질을 통과하며 스펙트럼으로 분리. 분광학의 본질, pikipixi의 DNA." },
            ].map((item, i) => (
              <SectionReveal key={item.name} delay={i * 0.08}>
                <div className="bg-white p-6 rounded-2xl border border-gray-100">
                  <p className="text-xs tracking-widest uppercase text-teal mb-1">
                    {item.name}
                  </p>
                  <p className="text-sm font-semibold text-charcoal mb-3">
                    {item.ko}
                  </p>
                  <p className="text-sm text-slate leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SpectraMap System */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <SectionReveal>
              <p className="text-xs tracking-[0.3em] uppercase text-teal mb-4">
                SpectraMap
              </p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight text-charcoal mb-6">
                분광학의 지도
              </h2>
              <p className="text-base text-slate leading-relaxed mb-4">
                우리는 제형에 빛을 쏘고, 그 응답을 읽습니다.
                SpectraMap으로 분석하고, 99번 탈락시키고, 1개를 선택했습니다.
              </p>
              <p className="text-base text-slate leading-relaxed">
                PiQuant의 분광 데이터 파형이 pikipixi의 시각 언어가 되었습니다.
                제품마다 고유한 파형 패턴 — 에센스는 부드러운 곡선(액체의 복원),
                미스트는 분산된 점(기체의 보호).
              </p>
            </SectionReveal>

            <SectionReveal delay={0.15}>
              <div className="bg-gray-50 rounded-3xl p-8 md:p-12">
                <p className="text-xs tracking-widest uppercase text-charcoal/40 mb-6">
                  Generative Pattern System
                </p>
                <div className="space-y-6">
                  <div>
                    <p className="text-xs text-teal mb-2">Essence Waveform</p>
                    <SpectraMap width={400} height={50} color="#3B9C94" />
                  </div>
                  <div>
                    <p className="text-xs text-coral mb-2">Mist Waveform</p>
                    <SpectraMap width={400} height={50} color="#E8967A" />
                  </div>
                  <div>
                    <p className="text-xs text-iris mb-2">Science Accent</p>
                    <SpectraMap width={400} height={50} color="#5B4A8A" />
                  </div>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Bridge Statement */}
      <section className="py-24 md:py-32 bg-charcoal text-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <SectionReveal>
            <p className="text-xs tracking-[0.3em] uppercase text-teal mb-8">
              Bridge
            </p>
            <blockquote className="text-2xl md:text-4xl font-bold tracking-tight leading-tight mb-8">
              과학은 깊이,
              <br />
              경험은 마법처럼
            </blockquote>
            <p className="text-base text-white/50 leading-relaxed max-w-lg mx-auto mb-4">
              집요한 검증, 마법 같은 경험.
              Obsessively Picky, Delightfully Pixie.
            </p>
            <div className="opacity-20 flex justify-center mt-8">
              <SpectraMap width={300} height={40} color="#3B9C94" />
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
