"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 24, suffix: "/7", label: "immer im Dienst" },
  { value: 100, suffix: "%", label: "deiner Conventions treu" },
  { value: 0, suffix: " Ausreden", label: "„mache ich später“" },
  { value: 1, suffix: " Satz", label: "reicht als Anforderung" },
];

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    let frame: number;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative border-y border-zinc-800/60 bg-zinc-950/60 py-20">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-10 px-6 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="text-center"
          >
            <div className="text-gradient text-4xl font-black sm:text-5xl">
              <CountUp value={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-2 text-sm text-zinc-400">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
