"use client";

import { motion } from "framer-motion";

const features = [
  {
    icon: "🧠",
    title: "Versteht dein Repo",
    text: "AGENTS.md, Architektur, Konventionen – Vibe Code liest alles, bevor die erste Zeile fällt. Kein gefusche am fremden Code.",
  },
  {
    icon: "⚡",
    title: "End-to-End statt Halbfertig",
    text: "Ticket rein, fertiger Draft PR raus. Branch, Commits, Tests, Push – der komplette Workflow läuft automatisch durch.",
  },
  {
    icon: "🐛",
    title: "Fixt die Ursache, nicht das Symptom",
    text: "Fehler werden reproduziert, die echte Wurzel gefunden und sauber behoben – inklusive Verifikation, dass der Build wieder grün ist.",
  },
  {
    icon: "🛡️",
    title: "Spielt nach den Regeln",
    text: "Dein Style, deine Conventions, deine Scope-Grenzen. Keine ungewollten Dependencies, keine Überraschungs-Commits auf main.",
  },
  {
    icon: "🔁",
    title: "Iteriert bis es sitzt",
    text: "CI rot? Vibe Code schaut in die Logs, findet die Ursache, pusht den Fix – und wiederholt das, bis alles durchläuft.",
  },
  {
    icon: "🚀",
    title: "Läuft, wo du arbeitest",
    text: "Direkt in deinem Workflow verbunden: GitHub-Repos, Issues, Pull Requests. Beschreiben genügt – der Rest passiert von selbst.",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative mx-auto max-w-6xl px-6 py-28">
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center text-4xl font-black tracking-tight sm:text-5xl"
      >
        Kein Copilot. <span className="text-gradient">Ein Kollege.</span>
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mx-auto mt-4 max-w-xl text-center text-zinc-400"
      >
        Andere Tools vervollständigen Zeilen. Vibe Code übernimmt ganze
        Aufgaben – von der Idee bis zum grünen CI.
      </motion.p>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
            className="card-glow rounded-2xl border border-zinc-800 bg-zinc-900/40 p-7"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500/20 to-rose-500/20 text-2xl">
              {f.icon}
            </div>
            <h3 className="text-lg font-bold">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              {f.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
