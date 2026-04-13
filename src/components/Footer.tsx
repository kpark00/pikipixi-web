import Link from "next/link";
import { SpectraMap } from "./SpectraMap";
import { navigation } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white/70 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-5">
            <p className="text-2xl font-semibold text-white tracking-tight font-[family-name:var(--font-outfit)] mb-3">
              pikipixi
            </p>
            <p className="text-sm leading-relaxed max-w-sm">
              Obsessively Picky, Delightfully Pixie.
              <br />
              잇는다. 과학과 감성 사이를.
            </p>
            <div className="mt-6 opacity-30">
              <SpectraMap width={200} height={30} color="#3B9C94" />
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="text-xs tracking-widest uppercase text-white/40 mb-4">
              Navigate
            </p>
            <div className="flex flex-col gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm hover:text-white transition-colors"
                >
                  {item.nameKo}
                </Link>
              ))}
            </div>
          </div>

          {/* Science */}
          <div className="md:col-span-4">
            <p className="text-xs tracking-widest uppercase text-white/40 mb-4">
              Paper-Validated
            </p>
            <p className="text-xs leading-relaxed font-[family-name:var(--font-cormorant)] italic text-white/50">
              Kang et al. 2025, Advanced Healthcare Materials
              <br />
              Bui et al. 2025, International Journal of Cosmetic Science
            </p>
            <p className="text-xs mt-4 text-white/30">
              SpectraMap analyzed. 99 rejected. 1 chosen.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/30">
            {new Date().getFullYear()} pikipixi by PiQuant
          </p>
          <p className="text-xs text-white/20">
            Cosmax exclusive technology
          </p>
        </div>
      </div>
    </footer>
  );
}
