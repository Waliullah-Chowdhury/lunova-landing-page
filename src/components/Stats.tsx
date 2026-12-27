import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { Reveal } from "./ui";

function Counter({ to, prefix = "", suffix = "", decimals = 0 }: { to: number; prefix?: string; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const c = animate(0, to, {
      duration: 2.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${prefix}${v.toFixed(decimals)}${suffix}`;
      },
    });
    return () => c.stop();
  }, [inView, to, prefix, suffix, decimals]);
  return <span ref={ref}>{`${prefix}0${suffix}`}</span>;
}

const stats = [
  { to: 12, prefix: "$", suffix: "B+", label: "Volume processed" },
  { to: 99.99, suffix: "%", decimals: 2, label: "Platform uptime" },
  { to: 4200, suffix: "+", label: "Teams onboarded" },
  { to: 38, suffix: "%", label: "Faster month-end close" },
];

export default function Stats() {
  return (
    <section className="relative px-6 py-20 md:px-16">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.07] md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} y={30} className="bg-black p-7 md:p-10">
            <div className="text-shine text-[clamp(36px,5vw,64px)] font-light tracking-[-0.05em]">
              <Counter {...s} />
            </div>
            <div className="mt-2 text-xs uppercase tracking-[0.2em] text-white/45">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
