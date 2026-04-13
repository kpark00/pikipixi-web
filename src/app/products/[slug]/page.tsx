import { notFound } from "next/navigation";
import { SectionReveal } from "@/components/SectionReveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { TechBadge } from "@/components/TechBadge";
import { products } from "@/lib/constants";
import type { Metadata } from "next";
import Link from "next/link";

type Slug = "essence" | "mist";

export function generateStaticParams() {
  return [{ slug: "essence" }, { slug: "mist" }];
}

export async function generateMetadata(
  props: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await props.params;
  const product = products[slug as Slug];
  if (!product) return {};
  return {
    title: `${product.name} — pikipixi`,
    description: product.description,
  };
}

const ingredients = {
  essence: [
    { name: "Corelink-S", amount: "1-2%", role: "본드 리페어", evidence: "논문 검증", highlight: true },
    { name: "Keratin Plussome", amount: "최적 농도", role: "스마트 전달", evidence: "64% 단백질 유실 감소", highlight: true },
    { name: "쌀 단백질", amount: "0.001%", role: "모발 보충", evidence: "마케팅 수준", highlight: false },
    { name: "미강 PDRN", amount: "0.001%", role: "트렌드 성분", evidence: "마케팅 수준", highlight: false },
    { name: "에델바이스", amount: "0.001%", role: "보조 케어", evidence: "ex vivo 활성 확인", highlight: false },
    { name: "히알루론산", amount: "0.001%", role: "보습", evidence: "마케팅 수준", highlight: false },
  ],
  mist: [
    { name: "Corelink-S", amount: "0.1%", role: "표면 보호", evidence: "논문 검증", highlight: true },
    { name: "Keratin Plussome", amount: "최적 농도", role: "모발 코팅", evidence: "논문 검증", highlight: true },
    { name: "쌀 단백질", amount: "0.001%", role: "모발 보충", evidence: "마케팅 수준", highlight: false },
    { name: "미강 PDRN", amount: "0.001%", role: "트렌드 성분", evidence: "마케팅 수준", highlight: false },
    { name: "히알루론산", amount: "0.001%", role: "보습", evidence: "마케팅 수준", highlight: false },
  ],
};

export default async function ProductDetailPage(
  props: { params: Promise<{ slug: string }> }
) {
  const { slug } = await props.params;
  const product = products[slug as Slug];
  if (!product) notFound();

  const ingredientList = ingredients[slug as Slug] || [];
  const otherSlug: Slug = slug === "essence" ? "mist" : "essence";
  const otherProduct = products[otherSlug];

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-b from-morning/40 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <SectionReveal>
              <ImagePlaceholder
                alt={`${product.name} 투명 유리 병 — ${product.hero}`}
                prompt={`Single transparent glass ${slug === "essence" ? "pump" : "spray"} bottle 100ml on white marble, ${slug === "essence" ? "golden ivory semi-translucent essence" : "clear transparent liquid"} visible inside, soft coral cap, morning light creating caustic patterns, high-end Korean beauty product hero shot, 4K`}
                aspect="square"
              />
            </SectionReveal>

            <SectionReveal delay={0.1}>
              <div className="flex gap-2 mb-4">
                {product.tech.map((t) => (
                  <TechBadge key={t.name} name={t.name} />
                ))}
              </div>

              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-charcoal mb-1 font-[family-name:var(--font-outfit)]">
                {product.name}
              </h1>
              <p className="text-sm text-slate mb-6">
                {product.nameKo} &middot; {product.subtitle} &middot; {product.volume}
              </p>

              <p className="text-lg text-charcoal/80 leading-relaxed mb-6">
                {product.tagline}
              </p>

              <p className="text-base text-slate leading-relaxed mb-8">
                {product.description}
              </p>

              <div className="flex items-baseline gap-4 mb-8">
                <span className="text-3xl font-bold text-charcoal">{product.price}</span>
                <span className="text-sm text-slate">{product.priceNote}</span>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs tracking-widest uppercase text-charcoal/40 mb-2">사용법</p>
                <p className="text-sm text-slate leading-relaxed">{product.usage}</p>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Ingredient Transparency */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <SectionReveal>
            <p className="text-xs tracking-[0.3em] uppercase text-teal mb-4">
              Ingredient Transparency
            </p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-charcoal mb-2">
              정직한 성분 공개
            </h2>
            <p className="text-sm text-slate mb-10">
              0.001%는 0.001%라고 말합니다. 그래야 1-2%인 성분의 가치가 정확히 전달됩니다.
            </p>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 pr-4 text-xs tracking-widest uppercase text-charcoal/40 font-medium">성분</th>
                    <th className="text-left py-3 pr-4 text-xs tracking-widest uppercase text-charcoal/40 font-medium">함량</th>
                    <th className="text-left py-3 pr-4 text-xs tracking-widest uppercase text-charcoal/40 font-medium">역할</th>
                    <th className="text-left py-3 text-xs tracking-widest uppercase text-charcoal/40 font-medium">근거</th>
                  </tr>
                </thead>
                <tbody>
                  {ingredientList.map((ing, i) => (
                    <tr
                      key={ing.name}
                      className={`border-b border-gray-100 ${!ing.highlight ? "opacity-60" : ""}`}
                    >
                      {i === ingredientList.findIndex((item) => !item.highlight) && i > 0 && (
                        <td colSpan={4} className="py-2">
                          <div className="border-t border-dashed border-teal/30" />
                          <p className="text-[10px] text-teal/50 mt-1 italic">
                            아래 성분은 0.001% — 마케팅 수준
                          </p>
                        </td>
                      )}
                      <td className="py-3 pr-4 font-medium text-charcoal">{ing.name}</td>
                      <td className="py-3 pr-4 text-slate">{ing.amount}</td>
                      <td className="py-3 pr-4 text-slate">{ing.role}</td>
                      <td className="py-3 text-slate text-xs">{ing.evidence}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Cross-sell */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <SectionReveal>
            <p className="text-xs tracking-[0.3em] uppercase text-coral mb-4">
              Complete the Routine
            </p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-charcoal mb-4">
              {slug === "essence" ? "지키는 단계를 더하세요" : "잇는 단계에서 시작하세요"}
            </h2>
            <p className="text-base text-slate mb-8">
              {slug === "essence"
                ? "에센스로 잇고, 미스트로 지킨다. 설계된 듀얼 시스템."
                : "미스트로 지키기 전에, 에센스로 먼저 잇는다."
              }
            </p>
            <Link
              href={`/products/${otherSlug}`}
              className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-coral text-white text-sm font-medium tracking-wide hover:bg-coral-dark transition-colors"
            >
              {otherProduct.name} 보기 →
            </Link>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
