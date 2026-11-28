"use client";

import { motion } from "framer-motion";

export default function Nav() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-x-0 top-0 z-50 border-b border-zinc-800/50 bg-black/40 backdrop-blur-md"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-bold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-rose-500 text-sm">
            V
          </span>
          Vibe<span className="text-gradient">Code</span>
        </a>
        <div className="hidden items-center gap-8 text-sm text-zinc-400 sm:flex">
          <a href="#features" className="transition hover:text-white">
            Features
          </a>
          <a href="#cta" className="transition hover:text-white">
            Loslegen
          </a>
        </div>
        <a
          href="#cta"
          className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition hover:scale-105"
        >
          Anfragen
        </a>
      </nav>
    </motion.header>
  );
}
