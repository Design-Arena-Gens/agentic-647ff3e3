"use client";

import { footerCopy } from "@/data/content";

export function Footer() {
  return (
    <footer className="relative z-10 mt-20 border-t border-white/10 py-10 text-center text-xs uppercase tracking-[0.35em] text-slate-500">
      {footerCopy}
    </footer>
  );
}
