"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { heroContent } from "@/data/content";

const HeroCanvas = dynamic(
  () => import("./HeroCanvas").then((mod) => mod.HeroCanvas),
  { ssr: false },
);

export function HeroSection() {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        overlay,
        { backgroundPosition: "0% 0%" },
        {
          backgroundPosition: "100% 100%",
          duration: 12,
          ease: "none",
          repeat: -1,
          yoyo: true,
        },
      );
    }, overlay);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-[92vh] items-center overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.25),transparent_55%)] px-6 py-24 sm:px-16 lg:px-24"
    >
      <div
        ref={overlayRef}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.18),transparent_55%)] opacity-70"
      />

      <div className="absolute inset-0">
        <HeroCanvas />
      </div>

      <div className="relative z-10 flex w-full max-w-4xl flex-col gap-10">
        <motion.span
          className="inline-flex max-w-max rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.4em] text-sky-200"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
        >
          One Stop Digital Solution
        </motion.span>

        <motion.h1
          className="text-balance text-4xl font-semibold leading-tight tracking-tight text-sky-50 sm:text-5xl lg:text-6xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease: "easeOut" }}
        >
          {heroContent.title}
        </motion.h1>

        <motion.p
          className="max-w-2xl text-lg text-slate-300 sm:text-xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.55, ease: "easeOut" }}
        >
          {heroContent.description}
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center gap-6"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.75, ease: "easeOut" }}
        >
          <a
            href={heroContent.cta.href}
            className="group inline-flex items-center gap-2 rounded-full bg-sky-500/90 px-8 py-3 text-sm font-semibold uppercase tracking-wide text-slate-950 transition hover:bg-sky-400/90"
          >
            {heroContent.cta.label}
            <span className="transition group-hover:translate-x-1">→</span>
          </a>
          <div className="flex flex-col text-xs uppercase tracking-[0.35em] text-slate-400">
            <span>Home • About • Offerings • Blog • Contact</span>
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black via-black/50 to-transparent" />
    </section>
  );
}
