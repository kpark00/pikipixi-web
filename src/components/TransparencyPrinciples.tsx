"use client";

import { SectionReveal } from "@/components/SectionReveal";
import { Flask, FileText, ListChecks, Eye } from "@phosphor-icons/react";

const principles = [
  {
    icon: Flask,
    title: "성분 투명",
    detail: "0.001%는 0.001%라고 표기합니다",
    description: "마케팅 수준의 성분과 작동 농도의 성분을 구분합니다. 진짜 일하는 성분은 Corelink-S(1-2%)와 Keratin Plussome. 쌀 단백질, 미강 PDRN, 에델바이스는 0.001% — 기능적 효과를 기대하는 농도가 아닙니다. 그 구분을 숨기지 않습니다.",
    color: "bg-teal/5",
    iconColor: "#3B9C94",
  },
  {
    icon: FileText,
    title: "근거 투명",
    detail: "논문 DOI를 제품에 적습니다",
    description: "Kang et al. 2025 (Advanced Healthcare Materials), Bui et al. 2025 (International Journal of Cosmetic Science). 피어 리뷰를 통과한 국제 학술지 논문 2편. DOI를 라벨에 직접 표기합니다. 직접 검색해볼 수 있습니다.",
    color: "bg-iris/5",
    iconColor: "#5B4A8A",
  },
  {
    icon: ListChecks,
    title: "과정 투명",
    detail: "탈락한 99개 기록을 공개합니다",
    description: "이 에센스가 나오기까지 Cosmax와 5차 이상 샘플링. 끈적임, 향 변질, 미세 알갱이 — 하나라도 기준에 못 미치면 탈락. 통과한 건 하나뿐. 전체 Rejection Log를 공개합니다.",
    color: "bg-coral/5",
    iconColor: "#E8967A",
  },
  {
    icon: Eye,
    title: "물리적 투명",
    detail: "병이 투명합니다. 제형이 보입니다",
    description: "Nothing의 투명 케이싱 철학. 제형의 색상과 농도를 눈으로 확인할 수 있습니다. 숨길 것이 없으니 보여줍니다. 투명 UV 필터 유리에 담긴 골든 아이보리 에센스.",
    color: "bg-morning",
    iconColor: "#D47A5E",
  },
];

export function TransparencyPrinciples() {
  return (
    <div className="space-y-8">
      {principles.map((item, i) => (
        <SectionReveal key={item.title} delay={i * 0.08}>
          <div className={`${item.color} rounded-3xl p-8 md:p-10`}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-4">
                <item.icon
                  size={32}
                  weight="light"
                  style={{ color: item.iconColor }}
                  className="mb-4"
                />
                <h3 className="text-xl font-bold text-charcoal mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-slate">
                  {item.detail}
                </p>
              </div>
              <div className="md:col-span-8">
                <p className="text-base text-charcoal/70 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        </SectionReveal>
      ))}
    </div>
  );
}
