"use client";

import { motion } from "framer-motion";

export function BackgroundOrbs() {
  return (
    <>
      <motion.div
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-sky-500/20 blur-[160px]"
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="pointer-events-none absolute right-10 top-1/3 h-72 w-72 rounded-full bg-indigo-500/20 blur-[140px]"
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
    </>
  );
}
