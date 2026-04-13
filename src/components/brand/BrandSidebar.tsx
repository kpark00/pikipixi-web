"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { brandGuideSections } from "@/lib/constants";

interface BrandSidebarProps {
  basePath: string;
  label?: string;
  accentColor?: string;
  activeBg?: string;
}

export function BrandSidebar({
  basePath,
  label = "Brand Guide",
  accentColor = "#3B9C94",
  activeBg = "#FEF3E2",
}: BrandSidebarProps) {
  const pathname = usePathname();

  return (
    <nav className="space-y-1">
      <p
        className="text-[10px] tracking-[0.3em] uppercase mb-4 font-medium"
        style={{ color: accentColor }}
      >
        {label}
      </p>
      {brandGuideSections.map((item) => {
        const href = `${basePath}${item.path}`;
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className="relative block px-3 py-2 rounded-lg text-sm transition-colors"
            style={{
              color: active ? "#374151" : "#6B7280",
              backgroundColor: active ? activeBg : "transparent",
              fontWeight: active ? 600 : 400,
            }}
          >
            {active && (
              <motion.div
                layoutId={`sidebar-${basePath}`}
                className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 rounded-full"
                style={{ backgroundColor: accentColor }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            <span className="mr-2">{item.nameKo}</span>
            <span className="text-xs text-slate/60">{item.name}</span>
          </Link>
        );
      })}
    </nav>
  );
}
