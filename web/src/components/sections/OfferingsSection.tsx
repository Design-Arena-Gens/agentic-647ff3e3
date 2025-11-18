"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { offeringsIntro, services } from "@/data/content";

const itemVariants = {
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
};

export function OfferingsSection() {
  return (
    <section id="offerings" className="relative z-10 mt-28 flex flex-col gap-12">
      <motion.div
        className="max-w-2xl space-y-6"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-120px" }}
        variants={itemVariants}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <p className="text-sm uppercase tracking-[0.5em] text-sky-200">
          Our Services
        </p>
        <h2 className="text-balance text-4xl font-semibold text-slate-50 lg:text-5xl">
          {offeringsIntro.title}
        </h2>
        <p className="max-w-xl text-lg text-slate-300">
          {offeringsIntro.description}
        </p>
      </motion.div>

      <div className="grid gap-8 md:grid-cols-3">
        {services.map((service, index) => (
          <motion.article
            key={service.title}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:border-sky-400/50"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.4 }}
            variants={itemVariants}
            transition={{ duration: 0.75, delay: index * 0.15, ease: "easeOut" }}
          >
            <div className="relative mb-6 h-48 overflow-hidden rounded-2xl">
              <Image
                src={service.image}
                alt={service.alt}
                fill
                priority={index === 0}
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            </div>
            <h3 className="text-2xl font-semibold text-white">{service.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {service.description}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
