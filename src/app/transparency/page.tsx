import { SectionReveal } from "@/components/SectionReveal";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { SpectraMap } from "@/components/SpectraMap";
import { TransparencyPrinciples } from "@/components/TransparencyPrinciples";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Transparency — pikipixi",
  description: "숨기지 않고 보여주는 과학. pikipixi의 4가지 투명성 원칙과 Rejection Log.",
};

const rejectionLog = [
  { id: "#2", reason: "끈적임이 남는다", status: "OUT" },
  { id: "#3", reason: "2주 후 향이 변한다", status: "OUT" },
  { id: "#5", reason: "미세한 알갱이가 보인다", status: "OUT" },
  { id: "#7", reason: "점도가 기준 미달", status: "OUT" },
  { id: "#12", reason: "Corelink-S 농도 조정 필요", status: "OUT" },
  { id: "FINAL", reason: "모든 기준 통과", status: "PASS" },
];

export default function TransparencyPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-b from-morning/40 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal>
            <p className="text-xs tracking-[0.3em] uppercase text-teal mb-6">
              Transparency Manifesto
            </p>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight text-charcoal mb-6 max-w-3xl">
              숨기지 않고 보여주는 과학
            </h1>
            <p className="text-lg text-slate leading-relaxed max-w-xl">
              투명한 브랜드라고 하면 다들 그렇게 말합니다.
              그래서 증거로 보여드립니다.
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* 4 Principles */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <TransparencyPrinciples />
        </div>
      </section>

      {/* Rejection Log */}
      <section className="py-24 md:py-32 bg-charcoal text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <SectionReveal>
              <p className="text-xs tracking-[0.3em] uppercase text-coral mb-6">
                Rejection Log
              </p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight mb-6">
                99번 탈락시키고 남은 1개
              </h2>
              <p className="text-base text-white/60 leading-relaxed mb-4">
                이 에센스에는 이야기가 있습니다.
                Cosmax와 5차 이상 샘플링.
                세밀함과 완성도를 타협하지 않는 것 — 그것이 pikipixi가 존재하는 이유입니다.
              </p>
              <p className="text-sm text-white/30">
                전체 기록은 자사몰에서 공개됩니다.
              </p>
            </SectionReveal>

            <SectionReveal delay={0.15}>
              <div className="space-y-3">
                {rejectionLog.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-center gap-4 p-4 rounded-xl ${
                      item.status === "PASS"
                        ? "bg-teal/10 border border-teal/20"
                        : "bg-white/5"
                    }`}
                  >
                    <span
                      className={`text-xs font-mono font-bold w-16 shrink-0 ${
                        item.status === "PASS" ? "text-teal" : "text-white/30"
                      }`}
                    >
                      Sample {item.id}
                    </span>
                    <span
                      className={`text-sm flex-1 ${
                        item.status === "PASS"
                          ? "text-white font-medium"
                          : "text-white/50 line-through"
                      }`}
                    >
                      {item.reason}
                    </span>
                    <span
                      className={`text-xs font-bold tracking-wider ${
                        item.status === "PASS" ? "text-teal" : "text-coral/60"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Product Visual */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <SectionReveal>
            <ImagePlaceholder
              alt="투명 유리 병 뒤로 빛이 투과하는 모습. 병 안의 골든 아이보리 에센스가 보인다. 숨기지 않는 브랜드."
              prompt="Transparent glass pump bottle with golden ivory essence visible inside, backlit by soft morning light creating beautiful caustic light patterns on white marble surface, frosted UV coating on pure white box visible in background, iridescent holographic seal catching light, clean minimal Korean beauty product photography, editorial style, 4K"
              aspect="wide"
            />
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <div className="text-center mt-12">
              <p className="text-lg font-bold text-charcoal mb-2">
                보여줄 것이 있는 브랜드만이 할 수 있는 일.
              </p>
              <p className="text-sm text-slate">
                &ldquo;투명합니다&rdquo;는 카피가 아니라 팩트.
              </p>
              <div className="opacity-20 flex justify-center mt-8">
                <SpectraMap width={200} height={30} color="#3B9C94" />
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
