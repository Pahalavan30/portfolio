const ITEMS = [
  "Data Analysis",
  "Machine Learning",
  "SQL",
  "Python",
  "Audit Analytics",
  "Power BI",
  "Statistics",
  "Data Storytelling",
  "R",
  "Next.js",
];

function Row() {
  return (
    <div className="flex items-center gap-10">
      {ITEMS.map((item) => (
        <span key={item} className="flex items-center gap-10">
          <span className="font-display text-sm uppercase tracking-[0.3em] text-muted/80">
            {item}
          </span>
          <span className="text-accent/70">·</span>
        </span>
      ))}
    </div>
  );
}

// Infinite editorial ticker — the track holds two identical rows and slides
// -50%, so the loop is seamless. Pauses on hover (see .marquee in globals).
export default function Marquee() {
  return (
    <div
      aria-hidden
      className="marquee relative overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
    >
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
        <Row />
        <Row />
      </div>
    </div>
  );
}
