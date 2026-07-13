"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 group", className)}>
      {/* Wordmark */}
      <span className="font-bold text-xl text-white tracking-tight group-hover:text-brand-500 transition-colors duration-150">
        Nurone
      </span>
      {/* Blue dot accent */}
      <motion.span
        className="w-1.5 h-1.5 rounded-full bg-brand-600 shadow-[0_0_8px_rgba(64,107,254,0.80)]"
        animate={{ opacity: [1, 0.4, 1] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />
    </Link>
  );
}
