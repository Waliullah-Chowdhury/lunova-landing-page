import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./ui";

function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const opacity = useTransform(p, [i / n, (i + 1) / n], [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {w}
    </motion.span>
  );
}

const cards = [
  { name: "FinoraAI", glyph: "✦", x: -22, r: -8 },
  { name: "Monexa", glyph: "✺", x: 0, r: 2 },
  { name: "Lumio Pay", glyph: "◈", x: 22, r: 9 },
];

function StackCard({
  c,
  i,
  p,
}: {
  c: (typeof cards)[number];
  i: number;
  p: MotionValue<number>;
}) {
  const y = useTransform(p, [0, 1], [140 + i * 60, -40 - i * 30]);
  const rotate = useTransform(p, [0, 1], [c.r * 2, c.r * 0.4]);
  return (
    <motion.div
      style={{ y, rotate, left: `${50 + c.x}%`, zIndex: i }}
      whileHover={{ y: -30, scale: 1.04 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="absolute top-0 w-[min(62vw,380px)] -translate-x-1/2"
    >
      <div className="rounded-[28px] border border-white/10 bg-gradient-to-b from-[#161616] to-[#070707] p-3 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)]">
        <div className="relative grid aspect-[1.6] place-items-center overflow-hidden rounded-[20px] border border-white/[0.07] bg-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.1),transparent_60%)]" />
          <div className="relative flex items-center gap-2 text-xl font-medium tracking-tight md:text-2xl">
            <span className="text-accent">{c.glyph}</span>
            {c.name}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function About() {
  const text = "At Lunova, we help businesses operate smarter through AI-driven financial automation.";
  const words = text.split(" ");
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: sp } = useScroll({ target: stackRef, offset: ["start end", "end 0.7"] });

  return (
    <section id="about" className="relative px-6 py-24 md:px-16 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div ref={ref}>
          <p className="max-w-3xl text-[clamp(30px,5vw,64px)] font-light leading-[1.05] tracking-[-0.04em]">
            {words.map((w, i) => (
              <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} />
            ))}
          </p>
        </div>

        <div className="mt-12 flex justify-end">
          <Reveal className="max-w-xs text-sm leading-relaxed text-white/60 md:max-w-sm md:text-[15px]">
            Lunova centralizes financial data, automates repetitive workflows, and enhances decision-making. Companies gain faster insights, cleaner records, and a smoother path to growth.
          </Reveal>
        </div>

        <div ref={stackRef} className="relative mt-10 h-[340px] md:h-[420px]">
          {cards.map((c, i) => (
            <StackCard key={c.name} c={c} i={i} p={sp} />
          ))}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-b from-transparent to-black" />
        </div>
      </div>
    </section>
  );
}
