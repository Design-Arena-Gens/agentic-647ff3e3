"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { techHighlights } from "@/data/content";

export function HighlightsSection() {
  return (
    <section className="relative z-10 mt-28 space-y-8">
      <motion.div
        className="flex flex-col gap-3"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <span className="text-sm uppercase tracking-[0.5em] text-sky-200">
          Why Choose Us?
        </span>
        <p className="max-w-2xl text-lg text-slate-300">
          Discover the unique benefits of working with Clever Ventures that set us
          apart from the rest.
        </p>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-2">
        {techHighlights.map((highlight, index) => (
          <motion.article
            key={highlight.title}
            className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-2xl"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, delay: index * 0.2, ease: "easeOut" }}
          >
            <div className="relative mb-6 h-60 overflow-hidden rounded-2xl">
              <Image
                src={highlight.image}
                alt={highlight.alt}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
            </div>
            <h3 className="text-2xl font-semibold text-white">{highlight.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {highlight.description}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
