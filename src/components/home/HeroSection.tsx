"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SpectraMap } from "@/components/SpectraMap";
import { TechBadge } from "@/components/TechBadge";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

export function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-morning" />

      {/* SpectraMap background decoration */}
      <div className="absolute top-1/3 left-0 right-0 opacity-[0.06] pointer-events-none">
        <SpectraMap width={1400} height={120} color="#3B9C94" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            >
              <div className="flex gap-2 mb-6">
                <TechBadge name="Corelink-S" />
                <TechBadge name="K-Plussome" />
              </div>

              <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight text-charcoal mb-4">
                잇는다.
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-coral to-teal">
                  과학과 감성 사이를.
                </span>
              </h1>

              <p className="text-base md:text-lg text-slate leading-relaxed max-w-lg mb-2">
                논문 검증된 본드 리페어.
                <br />
                99번 탈락시키고 남은 1개.
              </p>

              <p className="text-sm text-iris font-[family-name:var(--font-cormorant)] italic mb-8">
                Kang et al. 2025 &middot; Bui et al. 2025
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-coral text-white text-sm font-medium tracking-wide hover:bg-coral-dark transition-colors active:scale-[0.98]"
                >
                  제품 보기
                </Link>
                <Link
                  href="/science"
                  className="inline-flex items-center justify-center h-12 px-8 rounded-full border border-charcoal/10 text-charcoal text-sm font-medium tracking-wide hover:bg-gray-50 transition-colors active:scale-[0.98]"
                >
                  과학 보기
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right: Product visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 20,
              delay: 0.2,
            }}
          >
            <ImagePlaceholder
              alt="투명 유리 병에 담긴 Re:Link Essence와 Mist. 아침 햇살이 투명한 병을 관통하며 코스틱 패턴을 만든다."
              prompt="Two transparent glass cosmetic bottles (pump essence 100ml + spray mist 100ml) on white marble surface, morning sunlight passing through clear glass creating caustic light patterns, golden ivory essence visible inside, soft coral colored caps, clean minimal composition, high-end Korean beauty brand photography, 4K product shot"
              aspect="square"
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-5 h-8 rounded-full border-2 border-charcoal/20 flex items-start justify-center pt-1.5">
          <div className="w-1 h-1.5 rounded-full bg-charcoal/30" />
        </div>
      </motion.div>
    </section>
  );
}
