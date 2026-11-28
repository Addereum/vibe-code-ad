const items = [
  "Bug gefixt",
  "Tests geschrieben",
  "PR geöffnet",
  "CI repariert",
  "Refactor gewagt",
  "Feature gebaut",
  "README aktualisiert",
  "Typen gesichert",
  "Lint sauber",
  "Deploy vorbereitet",
];

export default function Marquee() {
  const doubled = [...items, ...items];
  return (
    <section className="overflow-hidden border-y border-zinc-800/60 py-5">
      <div className="animate-marquee flex w-max gap-8 whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-8 font-mono text-sm text-zinc-500"
          >
            {item}
            <span className="text-orange-500">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
