"use client";

import { motion } from "framer-motion";
import Typewriter from "./Typewriter";

const lines = [
  "> vibe code: bau mir eine landing page mit animationen",
  "✓ Repo analysiert · Regeln gelesen · Plan erstellt",
  "✓ 12 Dateien geschrieben · Tests gelaufen · Build grün",
  "✓ Branch gepusht · Draft PR geöffnet → fertig.",
];

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-16">
      <div className="bg-grid absolute inset-0" />
      <div className="animate-blob absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-orange-500/20 blur-[120px]" />
      <div className="animate-blob absolute top-1/3 right-1/4 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px] [animation-delay:-5s]" />
      <div className="animate-blob absolute bottom-0 left-1/2 h-80 w-80 rounded-full bg-rose-500/15 blur-[120px] [animation-delay:-9s]" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative mb-8 flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-sm text-orange-300"
      >
        <span className="animate-pulse-slow h-2 w-2 rounded-full bg-orange-400" />
        Dein AI Software-Engineer · 24/7 wach
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="relative max-w-4xl text-center text-5xl font-black tracking-tight sm:text-7xl"
      >
        Du beschreibst es.
        <br />
        <span className="text-gradient">Wir bauen es.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="relative mt-6 max-w-2xl text-center text-lg text-zinc-400 sm:text-xl"
      >
        Vibe Code liest dein Repo, plant, schreibt Code, fixt Bugs, lässt Tests
        laufen und öffnet den Pull Request. Ganz ohne, dass du eine Zeile
        anfassen musst.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="relative mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <a
          href="#cta"
          className="rounded-full bg-gradient-to-r from-orange-500 to-rose-500 px-8 py-3.5 font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:scale-105 hover:shadow-orange-500/40"
        >
          Jetzt viben →
        </a>
        <a
          href="#features"
          className="rounded-full border border-zinc-700 px-8 py-3.5 font-semibold text-zinc-300 transition hover:border-zinc-500 hover:text-white"
        >
          Was kann es?
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="animate-float relative mt-16 w-full max-w-2xl"
      >
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950/80 shadow-2xl shadow-black/60 backdrop-blur">
          <div className="flex items-center gap-2 border-b border-zinc-800 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-rose-500" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-500" />
            <span className="ml-3 font-mono text-xs text-zinc-500">
              vibe-code — sandbox
            </span>
          </div>
          <div className="space-y-2 px-6 py-5 font-mono text-sm sm:text-base">
            <Typewriter lines={lines} />
            <span className="animate-caret inline-block h-5 w-2 bg-orange-400 align-middle" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
