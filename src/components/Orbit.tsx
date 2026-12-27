import { motion } from "framer-motion";
import { Reveal, WordsIn, ease } from "./ui";

type Node = { angle: number; label?: string; arrow?: string };
const nodes: Node[] = [
  { angle: 0, label: "Sync Accounts" },
  { angle: 60, arrow: "↘" },
  { angle: 120, label: "Automate Workflows" },
  { angle: 180, arrow: "←" },
  { angle: 240, label: "Improve Outcomes" },
  { angle: 300, arrow: "↗" },
];

export default function Orbit() {
  return (
    <section className="relative flex justify-center px-6 py-24 md:py-36">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.04] blur-3xl" />
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.6, ease }}
        className="relative aspect-square w-[min(88vw,560px)] [--r:calc(min(88vw,560px)/2)]"
      >
        {/* ring */}
        <div className="absolute inset-0 rounded-full border border-white/50 shadow-[0_0_60px_rgba(255,255,255,0.18),inset_0_0_60px_rgba(255,255,255,0.12)]" />
        <div className="absolute inset-[-14px] rounded-full border border-white/10" />
        <div className="absolute inset-[-40px] rounded-full border border-dashed border-white/[0.07] [animation:spin_90s_linear_infinite_reverse]" />

        {/* rotating nodes */}
        <div className="absolute inset-0 [animation:spin_50s_linear_infinite]">
          {nodes.map((n) => (
            <div
              key={n.angle}
              className="absolute left-1/2 top-1/2"
              style={{
                transform: `rotate(${n.angle}deg) translateY(calc(var(--r) * -1)) rotate(${-n.angle}deg)`,
              }}
            >
              <div className="[animation:spin-rev_50s_linear_infinite]">
                <div className="-translate-x-1/2 -translate-y-1/2">
                  {n.label ? (
                    <div className="whitespace-nowrap rounded-full bg-gradient-to-b from-white to-[#cfd3d6] px-4 py-1.5 text-[11px] font-medium text-black shadow-[0_0_30px_rgba(255,255,255,0.5)] md:text-xs">
                      {n.label}
                    </div>
                  ) : (
                    <div className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-b from-white to-[#cfd3d6] text-xs text-black shadow-[0_0_24px_rgba(255,255,255,0.5)]">
                      {n.arrow}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* center text */}
        <div className="absolute inset-0 grid place-items-center px-[16%] text-center">
          <h2 className="text-[clamp(22px,3.6vw,38px)] font-light leading-[1.12] tracking-[-0.03em] text-white">
            <WordsIn
              inView
              stagger={0.05}
              delay={0.4}
              text="Lunova is the platform that offers secure, AI-powered tools to help businesses and optimize their finances."
            />
          </h2>
        </div>
      </motion.div>
      <Reveal className="sr-only">Platform overview</Reveal>
    </section>
  );
}
