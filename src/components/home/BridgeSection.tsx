"use client";

import { SectionReveal } from "@/components/SectionReveal";

export function BridgeSection() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionReveal>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs tracking-[0.3em] uppercase text-teal mb-6">
              The Bridge Concept
            </p>
            <h2 className="text-2xl md:text-4xl font-bold tracking-tight leading-tight text-charcoal mb-6">
              연구실에서 드레서까지,
              <br />
              하나의 다리
            </h2>
            <p className="text-base text-slate leading-relaxed mb-12">
              PiQuant는 빛으로 물질을 분석하는 분광학 기술 기업입니다.
              <br className="hidden md:block" />
              겉에 적힌 성분 이야기와 모발 안쪽에서 실제로 일어나는 일이 달랐습니다.
              <br className="hidden md:block" />
              그래서 직접 만들기로 했습니다.
            </p>
          </div>
        </SectionReveal>

        {/* Bridge visualization */}
        <SectionReveal delay={0.15}>
          <div className="relative max-w-4xl mx-auto">
            {/* The arch */}
            <svg viewBox="0 0 800 200" className="w-full h-auto" aria-hidden="true">
              {/* Gradient arch */}
              <defs>
                <linearGradient id="bridge-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3B9C94" />
                  <stop offset="50%" stopColor="#E8967A" />
                  <stop offset="100%" stopColor="#5B4A8A" />
                </linearGradient>
              </defs>
              <path
                d="M 50 180 Q 400 -20, 750 180"
                fill="none"
                stroke="url(#bridge-gradient)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* pikipixi at apex */}
              <text x="400" y="70" textAnchor="middle" className="text-sm font-medium fill-charcoal" style={{ fontFamily: "var(--font-outfit)" }}>
                pikipixi
              </text>
            </svg>

            {/* Labels */}
            <div className="grid grid-cols-2 gap-8 -mt-8">
              <div className="text-right pr-8">
                <p className="text-sm font-semibold text-teal mb-1">Science</p>
                <p className="text-xs text-slate leading-relaxed">
                  Corelink-S &middot; SEM p&lt;0.0001
                  <br />
                  논문 2편 &middot; SpectraMap
                </p>
              </div>
              <div className="text-left pl-8">
                <p className="text-sm font-semibold text-coral mb-1">Sensory</p>
                <p className="text-xs text-slate leading-relaxed">
                  Rice Fields at Dusk
                  <br />
                  나를 위한 3초 &middot; 힐링 루틴
                </p>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
