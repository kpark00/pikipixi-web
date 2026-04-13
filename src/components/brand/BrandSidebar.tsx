"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { brandGuideNav } from "@/lib/constants";

export function BrandSidebar() {
  const pathname = usePathname();

  return (
    <nav className="space-y-1">
      <p className="text-[10px] tracking-[0.3em] uppercase text-teal mb-4 font-medium">
        Brand Guide
      </p>
      {brandGuideNav.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className="relative block px-3 py-2 rounded-lg text-sm transition-colors"
            style={{
              color: active ? "#374151" : "#6B7280",
              backgroundColor: active ? "#FEF3E2" : "transparent",
              fontWeight: active ? 600 : 400,
            }}
          >
            {active && (
              <motion.div
                layoutId="brand-sidebar-indicator"
                className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 bg-teal rounded-full"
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
