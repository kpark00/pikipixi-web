"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SpectraMap } from "@/components/SpectraMap";

export function CTASection() {
  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-br from-morning via-white to-coral/5 overflow-hidden">
      {/* Background spectra */}
      <div className="absolute bottom-0 left-0 right-0 opacity-[0.04] pointer-events-none">
        <SpectraMap width={1400} height={100} color="#E8967A" />
      </div>

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
        >
          <h2 className="text-2xl md:text-4xl font-bold tracking-tight leading-tight text-charcoal mb-4">
            과학이 만든 에센스,
            <br />
            경험으로 확인하세요
          </h2>

          <p className="text-base text-slate leading-relaxed mb-8 max-w-md mx-auto">
            한 번 써보면 데이터가 손끝에서 느껴집니다.
            그리고 향이 하루를 바꿉니다.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-coral text-white text-sm font-medium tracking-wide hover:bg-coral-dark transition-colors active:scale-[0.98]"
            >
              제품 둘러보기
            </Link>
            <Link
              href="/transparency"
              className="inline-flex items-center justify-center h-12 px-8 rounded-full border border-charcoal/10 text-charcoal text-sm font-medium tracking-wide hover:bg-white transition-colors active:scale-[0.98]"
            >
              투명성 원칙 보기
            </Link>
          </div>

          <p className="mt-8 text-xs text-slate/60">
            Obsessively Picky, Delightfully Pixie.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
