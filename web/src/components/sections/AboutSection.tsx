"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { coreValues, story } from "@/data/content";

export function AboutSection() {
  const introStatement =
    "Clever Ventures is a dedicated team of 40 web experts specializing in custom design and marketing solutions to facilitate the growth of businesses in the digital landscape.";

  return (
    <section
      id="about"
      className="relative z-10 mt-32 grid gap-12 rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-2xl lg:grid-cols-[1.2fr_1fr] lg:p-16"
    >
      <motion.div
        initial={{ opacity: 0, x: -48 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative overflow-hidden rounded-[2rem]"
      >
        <Image
          src={story.backgroundImage}
          alt="Team collaborating in a modern workspace"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-black via-black/40 to-transparent" />
        <div className="relative flex h-full flex-col justify-end gap-6 p-10">
          <span className="text-xs uppercase tracking-[0.45em] text-sky-300">
            Our Story
          </span>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            {story.headline}
          </h2>
          <p className="text-sm leading-relaxed text-slate-200">
            {story.paragraph}
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 48 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
        className="flex flex-col gap-8"
      >
        <div className="space-y-5">
          <h3 className="text-2xl font-semibold text-white">Core Values</h3>
          <p className="text-sm leading-relaxed text-slate-200">{introStatement}</p>
          <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
            Guiding Principles for Success
          </p>
        </div>

        <div className="grid gap-4">
          {coreValues.map(({ title, description, cta }) => (
            <div
              key={title}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-sky-400/50"
            >
              <div className="flex flex-col gap-3">
                <h4 className="text-lg font-semibold text-white">{title}</h4>
                <p className="text-sm leading-relaxed text-slate-300">
                  {description}
                </p>
                {cta && (
                  <a
                    href={cta.href}
                    className="text-xs uppercase tracking-[0.35em] text-sky-300 transition group-hover:text-sky-200"
                  >
                    {cta.label}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
