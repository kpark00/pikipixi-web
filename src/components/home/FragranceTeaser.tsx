"use client";

import { SectionReveal } from "@/components/SectionReveal";
import { fragrance } from "@/lib/constants";

const layers = [
  { key: "top", label: "Top", color: "#FEF3E2", textColor: "#D47A5E", ...fragrance.top },
  { key: "middle", label: "Middle", color: "#E8967A20", textColor: "#E8967A", ...fragrance.middle },
  { key: "base", label: "Base", color: "#3B9C9415", textColor: "#3B9C94", ...fragrance.base },
];

export function FragranceTeaser() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-white to-morning/20">
      <div className="max-w-7xl mx-auto px-6">
        <SectionReveal>
          <div className="max-w-2xl mx-auto text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-coral mb-6">
              Fragrance
            </p>
            <h2 className="text-2xl md:text-4xl font-bold tracking-tight leading-tight text-charcoal mb-2">
              Rice Fields at Dusk
            </h2>
            <p className="text-lg text-slate font-[family-name:var(--font-cormorant)] italic">
              저녁 들판
            </p>
          </div>
        </SectionReveal>

        <div className="max-w-2xl mx-auto space-y-4">
          {layers.map((layer, i) => (
            <SectionReveal key={layer.key} delay={i * 0.12}>
              <div
                className="rounded-2xl p-6 md:p-8 transition-all"
                style={{ backgroundColor: layer.color }}
              >
                <div className="flex items-start gap-6">
                  <div className="shrink-0">
                    <span
                      className="text-xs tracking-widest uppercase font-medium"
                      style={{ color: layer.textColor }}
                    >
                      {layer.label}
                    </span>
                  </div>
                  <div>
                    <p className="text-base font-semibold text-charcoal mb-1">
                      {layer.notes}
                    </p>
                    <p className="text-sm text-slate leading-relaxed">
                      {layer.description}
                    </p>
                  </div>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={0.4}>
          <p className="text-center text-sm text-slate mt-10">
            우디/머스크 베이스로 <span className="text-charcoal font-medium">4시간 지속</span> 설계
          </p>
        </SectionReveal>
      </div>
    </section>
  );
}
