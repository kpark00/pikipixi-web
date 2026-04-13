import Link from "next/link";
import { SectionReveal } from "@/components/SectionReveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { TechBadge } from "@/components/TechBadge";
import { products, fragrance } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products — pikipixi",
  description: "Re:Link Essence와 Re:Link Mist. 잇고, 지킨다. 논문 검증된 본드 리페어 듀얼 시스템.",
};

const productList = [products.essence, products.mist];

export default function ProductsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-b from-morning/40 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal>
            <p className="text-xs tracking-[0.3em] uppercase text-teal mb-6">
              Re:Link Collection
            </p>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight text-charcoal mb-6">
              잇고, 지킨다
            </h1>
            <p className="text-lg text-slate leading-relaxed max-w-xl">
              에센스는 잇는 역할. 미스트는 지키는 역할.
              따로 써도 가치, 함께 쓰면 설계된 한 쌍.
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-24">
          {productList.map((product, i) => (
            <SectionReveal key={product.slug}>
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${i % 2 === 1 ? "lg:[direction:rtl] lg:*:[direction:ltr]" : ""}`}>
                <div>
                  <ImagePlaceholder
                    alt={`${product.name} 투명 유리 병 클로즈업`}
                    prompt={`Single transparent glass ${product.slug === "essence" ? "pump bottle" : "spray mist bottle"} 100ml, ${product.slug === "essence" ? "golden ivory semi-translucent essence" : "clear transparent liquid"} inside clear UV-filtered glass, soft coral cap with matte coating, morning sunlight creating caustic patterns on white marble, Korean premium beauty product photography, editorial style, 4K`}
                    aspect="square"
                  />
                </div>

                <div>
                  <div className="flex gap-2 mb-4">
                    {product.tech.map((t) => (
                      <TechBadge key={t.name} name={t.name} />
                    ))}
                  </div>

                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-charcoal mb-1 font-[family-name:var(--font-outfit)]">
                    {product.name}
                  </h2>
                  <p className="text-sm text-slate mb-6">
                    {product.nameKo} &middot; {product.subtitle} &middot; {product.volume}
                  </p>

                  <p className="text-base text-charcoal/80 leading-relaxed mb-6">
                    {product.description}
                  </p>

                  {/* Tech specs */}
                  <div className="space-y-3 mb-6">
                    {product.tech.map((t) => (
                      <div key={t.name} className="flex items-center gap-3 text-sm">
                        <span className="w-2 h-2 rounded-full bg-teal shrink-0" />
                        <span className="text-charcoal font-medium">{t.name}</span>
                        <span className="text-slate">{t.concentration} — {t.role}</span>
                      </div>
                    ))}
                  </div>

                  {/* Usage */}
                  <div className="bg-gray-50 rounded-xl p-4 mb-6">
                    <p className="text-xs tracking-widest uppercase text-charcoal/40 mb-2">
                      사용법
                    </p>
                    <p className="text-sm text-slate leading-relaxed">
                      {product.usage}
                    </p>
                  </div>

                  <div className="flex items-center gap-6">
                    <span className="text-2xl font-bold text-charcoal">
                      {product.price}
                    </span>
                    <span className="text-xs text-slate">
                      {product.priceNote}
                    </span>
                  </div>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* Phase Transition Routine */}
      <section className="py-24 md:py-32 bg-gradient-to-r from-morning/50 via-white to-teal/5">
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal>
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-xs tracking-[0.3em] uppercase text-teal mb-6">
                Phase Transition Routine
              </p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight text-charcoal mb-6">
                액체에서 기체로. 복원에서 보호로.
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-coral/10 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl text-coral">1</span>
                  </div>
                  <p className="text-sm font-semibold text-charcoal mb-1">아침 — 에센스</p>
                  <p className="text-sm text-slate">
                    샴푸 후 젖은 모발에 2펌프.
                    <br />
                    끊어진 결합을 다시 잇는 3초.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                    <span className="text-lg text-slate">→</span>
                  </div>
                  <p className="text-sm font-semibold text-charcoal mb-1">상전이</p>
                  <p className="text-sm text-slate">
                    물이 수증기가 되듯이.
                    <br />
                    액체 → 기체. 깊이 → 가벼움.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-teal/10 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl text-teal">2</span>
                  </div>
                  <p className="text-sm font-semibold text-charcoal mb-1">낮 — 미스트</p>
                  <p className="text-sm text-slate">
                    건조한 모발에 미스트 한 번.
                    <br />
                    유자와 샌달우드가 번지는 3초.
                  </p>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Fragrance */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal>
            <div className="max-w-2xl mx-auto text-center mb-12">
              <p className="text-xs tracking-[0.3em] uppercase text-coral mb-6">
                {fragrance.name}
              </p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight text-charcoal mb-4">
                쌀에서 시작해 저녁 들판으로 끝나는 향
              </h2>
              <p className="text-base text-slate leading-relaxed">
                과학과 감각 사이, 향이 잇는 마지막 다리.
              </p>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <div className="max-w-xl mx-auto">
              <div className="space-y-1">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-morning/50">
                  <span className="text-xs tracking-widest uppercase text-coral-dark w-16 shrink-0">Top</span>
                  <div>
                    <p className="text-sm font-medium text-charcoal">{fragrance.top.notes}</p>
                    <p className="text-xs text-slate">{fragrance.top.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-xl bg-coral/5">
                  <span className="text-xs tracking-widest uppercase text-coral w-16 shrink-0">Middle</span>
                  <div>
                    <p className="text-sm font-medium text-charcoal">{fragrance.middle.notes}</p>
                    <p className="text-xs text-slate">{fragrance.middle.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-xl bg-teal/5">
                  <span className="text-xs tracking-widest uppercase text-teal w-16 shrink-0">Base</span>
                  <div>
                    <p className="text-sm font-medium text-charcoal">{fragrance.base.notes}</p>
                    <p className="text-xs text-slate">{fragrance.base.description}</p>
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
