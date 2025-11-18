"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { testimonial } from "@/data/content";

export function TestimonialSection() {
  return (
    <section className="relative z-10 mt-28 flex flex-col items-center gap-8 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-slate-900/90 p-8 text-center backdrop-blur-2xl sm:p-16">
      <motion.span
        className="text-xs uppercase tracking-[0.45em] text-sky-200"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        Client Voices
      </motion.span>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
        className="w-full max-w-3xl space-y-6"
      >
        <Image
          src={testimonial.avatar}
          alt={testimonial.name}
          width={80}
          height={80}
          className="mx-auto rounded-full border border-white/10"
        />
        <blockquote className="text-balance text-xl font-medium leading-relaxed text-slate-100 sm:text-2xl">
          “{testimonial.quote}”
        </blockquote>
        <p className="text-sm uppercase tracking-[0.45em] text-slate-400">
          {testimonial.name}
        </p>
      </motion.div>
    </section>
  );
}
