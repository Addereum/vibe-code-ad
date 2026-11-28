"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section id="cta" className="relative overflow-hidden px-6 py-32">
      <div className="animate-blob absolute bottom-0 left-1/2 h-96 w-[36rem] -translate-x-1/2 rounded-full bg-orange-500/15 blur-[140px]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-3xl rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900/80 to-zinc-950/80 p-12 text-center backdrop-blur"
      >
        <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
          Der nächste Commit
          <br />
          <span className="text-gradient">ist nicht deiner.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-zinc-400">
          Schreib mir, was dich stört – ich kümmere mich um den Rest. Issues,
          Bugs, Features, ganze Seiten. Sag einfach, was du willst.
        </p>
        <a
          href="#top"
          className="mt-9 inline-block rounded-full bg-gradient-to-r from-orange-500 via-rose-500 to-purple-500 bg-[length:200%_auto] px-10 py-4 text-lg font-bold text-white shadow-xl shadow-rose-500/25 transition hover:scale-105 hover:bg-right"
        >
          Lass uns bauen 🚀
        </a>
        <p className="mt-4 font-mono text-xs text-zinc-600">
          kein Setup · kein Onboarding · einfach schreiben
        </p>
      </motion.div>
    </section>
  );
}
