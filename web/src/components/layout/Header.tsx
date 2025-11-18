"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { navigation } from "@/data/content";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed left-0 right-0 top-0 z-50 flex justify-center px-4 pt-6"
    >
      <div
        className={`flex w-full max-w-6xl items-center justify-between rounded-full border border-white/10 px-6 py-4 backdrop-blur-lg transition ${
          scrolled ? "bg-black/70 shadow-[0_15px_60px_rgba(2,6,23,0.55)]" : "bg-white/5"
        }`}
      >
        <Link
          href="#hero"
          className="text-sm font-semibold uppercase tracking-[0.5em] text-slate-200"
        >
          Clever Ventures
        </Link>

        <nav className="flex items-center gap-4 overflow-x-auto px-2 text-[10px] uppercase tracking-[0.35em] text-slate-300 md:gap-6 md:px-0 md:text-xs md:tracking-[0.4em]">
          {navigation.map(({ label, href, external }) =>
            external ? (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-[0.4em] text-slate-300 transition hover:text-sky-300"
              >
                {label}
              </a>
            ) : (
              <a
                key={label}
                href={href}
                className="text-xs uppercase tracking-[0.4em] text-slate-300 transition hover:text-sky-300"
              >
                {label}
              </a>
            ),
          )}
        </nav>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="rounded-full bg-sky-500/90 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-950 transition hover:bg-sky-400"
          >
            Get Started
          </a>
        </div>
      </div>
    </motion.header>
  );
}
