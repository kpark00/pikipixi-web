"use client";

import Link from "next/link";
import { SectionReveal } from "@/components/SectionReveal";
import { Flask, FileText, ListChecks, Eye } from "@phosphor-icons/react";

const principles = [
  {
    icon: Flask,
    title: "성분 투명",
    description: "0.001%는 0.001%라고 표기합니다",
  },
  {
    icon: FileText,
    title: "근거 투명",
    description: "논문 DOI를 제품에 적습니다",
  },
  {
    icon: ListChecks,
    title: "과정 투명",
    description: "탈락한 99개 기록을 공개합니다",
  },
  {
    icon: Eye,
    title: "물리적 투명",
    description: "병이 투명합니다. 제형이 보입니다",
  },
];

export function TransparencyTeaser() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionReveal>
          <div className="max-w-2xl mx-auto text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-teal mb-6">
              Transparency Manifesto
            </p>
            <h2 className="text-2xl md:text-4xl font-bold tracking-tight leading-tight text-charcoal mb-4">
              숨기지 않고 보여주는 과학
            </h2>
            <p className="text-base text-slate leading-relaxed">
              투명함은 자신감.
              보여줄 것이 있는 브랜드만이 할 수 있는 일.
            </p>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {principles.map((item, i) => (
            <SectionReveal key={item.title} delay={i * 0.08}>
              <div className="group p-6 rounded-2xl border border-gray-100 hover:border-teal/20 transition-colors">
                <item.icon
                  size={28}
                  weight="light"
                  className="text-teal mb-4"
                />
                <h3 className="text-sm font-semibold text-charcoal mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate leading-relaxed">
                  {item.description}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={0.4}>
          <div className="text-center mt-12">
            <Link
              href="/transparency"
              className="inline-flex items-center gap-2 text-sm text-teal hover:text-teal-dark transition-colors"
            >
              투명성 원칙 전체 보기 →
            </Link>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
