"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SectionReveal } from "@/components/SectionReveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { TechBadge } from "@/components/TechBadge";
import { products } from "@/lib/constants";

const items = [products.essence, products.mist];

export function ProductsPreview() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-white to-morning/30">
      <div className="max-w-7xl mx-auto px-6">
        <SectionReveal>
          <p className="text-xs tracking-[0.3em] uppercase text-teal mb-4 text-center">
            Products
          </p>
          <h2 className="text-2xl md:text-4xl font-bold tracking-tight leading-tight text-charcoal text-center mb-4">
            잇고, 지킨다
          </h2>
          <p className="text-base text-slate text-center mb-16 max-w-lg mx-auto">
            에센스로 끊어진 결합을 잇고, 미스트로 이어진 것을 지킨다.
            <br />
            따로 써도 작동. 함께 쓰면 설계된 루틴.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {items.map((product, i) => (
            <SectionReveal key={product.slug} delay={i * 0.1}>
              <Link href={`/products/${product.slug}`} className="group block">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 hover:border-coral/20 transition-colors"
                >
                  <ImagePlaceholder
                    alt={`${product.name} 투명 유리 병`}
                    prompt={`Single transparent glass ${product.slug === "essence" ? "pump bottle" : "spray mist bottle"} 100ml, ${product.slug === "essence" ? "golden ivory semi-translucent essence" : "clear transparent liquid"} inside clear glass, ${product.slug === "essence" ? "soft coral" : "soft coral"} cap, clean white background, studio lighting, Korean premium beauty product photography`}
                    aspect="landscape"
                    className="mb-6"
                  />

                  <div className="flex gap-2 mb-3">
                    {product.tech.map((t) => (
                      <TechBadge key={t.name} name={t.name} />
                    ))}
                  </div>

                  <h3 className="text-xl font-bold text-charcoal tracking-tight mb-1 font-[family-name:var(--font-outfit)]">
                    {product.name}
                  </h3>
                  <p className="text-sm text-slate mb-2">
                    {product.nameKo} &middot; {product.volume}
                  </p>
                  <p className="text-sm text-charcoal/70 leading-relaxed mb-4">
                    {product.tagline}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-charcoal">
                      {product.price}
                    </span>
                    <span className="text-sm text-coral group-hover:translate-x-1 transition-transform">
                      자세히 보기 →
                    </span>
                  </div>
                </motion.div>
              </Link>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
