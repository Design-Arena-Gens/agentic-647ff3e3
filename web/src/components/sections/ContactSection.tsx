"use client";

import { motion } from "framer-motion";
import { contactContent } from "@/data/content";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative z-10 mt-28 overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-2xl sm:p-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
        className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between"
      >
        <div className="max-w-xl space-y-6">
          <span className="text-xs uppercase tracking-[0.45em] text-sky-200">
            Contact Us
          </span>
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">
            {contactContent.title}
          </h2>
          <p className="text-base leading-relaxed text-slate-300">
            {contactContent.description}
          </p>
        </div>

        <div className="grid gap-6 text-sm uppercase tracking-[0.35em] text-slate-300">
          <div>
            <p className="text-xs text-slate-500">Address</p>
            <p>{contactContent.address}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Phone</p>
            <p>{contactContent.phone}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Email</p>
            <a href={`mailto:${contactContent.email}`} className="hover:text-sky-300">
              {contactContent.emailDisplay}
            </a>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="mt-12 flex flex-wrap items-center gap-6"
      >
        <a
          href="https://cleverventures.net/contact/"
          className="rounded-full bg-sky-500/90 px-8 py-3 text-sm font-semibold uppercase tracking-[0.4em] text-slate-950 transition hover:bg-sky-400"
        >
          Get Started
        </a>
        <div className="text-xs uppercase tracking-[0.45em] text-slate-400">
          {contactContent.phone} • {contactContent.emailDisplay}
        </div>
      </motion.div>
    </section>
  );
}
