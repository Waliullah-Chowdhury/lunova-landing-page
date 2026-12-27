import { motion } from "framer-motion";
import { Eyebrow, Reveal, Spot, WordsIn, ease } from "./ui";

function SyncViz() {
  const banks = ["Chase", "Mercury", "Stripe", "Ramp", "Brex"];
  return (
    <div className="relative mt-6 flex h-40 items-center justify-center overflow-hidden">
      <div className="absolute h-36 w-36 rounded-full border border-white/10" />
      <div className="absolute h-24 w-24 rounded-full border border-white/10" />
      <div className="absolute h-36 w-36 [animation:spin_14s_linear_infinite]">
        {banks.map((b, i) => (
          <div
            key={b}
            className="absolute left-1/2 top-1/2"
            style={{ transform: `rotate(${i * 72}deg) translateY(-72px)` }}
          >
            <span className="block h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_#fff]" />
          </div>
        ))}
      </div>
      <div className="relative grid h-14 w-14 place-items-center rounded-full bg-white text-black shadow-[0_0_50px_rgba(255,255,255,0.5)]">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="[animation:spin_4s_linear_infinite]">
          <path d="M21 12a9 9 0 0 1-15.5 6.2M3 12a9 9 0 0 1 15.5-6.2M18 2v4h-4M6 22v-4h4" />
        </svg>
      </div>
    </div>
  );
}

function ChartViz() {
  const d = "M0 90 C 40 80, 60 85, 90 60 S 150 70, 180 40 S 240 45, 280 12";
  return (
    <div className="relative mt-6 h-40">
      <svg viewBox="0 0 280 110" className="h-full w-full overflow-visible" preserveAspectRatio="none">
        <defs>
          <linearGradient id="cf" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3de0c4" stopOpacity=".35" />
            <stop offset="1" stopColor="#3de0c4" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d={`${d} L280 110 L0 110 Z`}
          fill="url(#cf)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.8 }}
        />
        <motion.path
          d={d}
          fill="none"
          stroke="#3de0c4"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.2, ease }}
        />
        <circle cx="280" cy="12" r="4" fill="#fff" />
        <circle cx="280" cy="12" r="4" fill="none" stroke="#3de0c4" strokeWidth="1.5">
          <animate attributeName="r" values="4;16" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.9;0" dur="2s" repeatCount="indefinite" />
        </circle>
      </svg>
      <div className="absolute right-0 top-0 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-black">
        +38.2%
      </div>
    </div>
  );
}

function FlowViz() {
  const steps = ["Invoice", "Approve", "Reconcile", "Report"];
  return (
    <div className="mt-6 flex h-40 items-center">
      <div className="relative flex w-full items-center justify-between">
        <div className="absolute left-3 right-3 top-1/2 h-px bg-white/15" />
        <motion.div
          className="absolute left-3 top-1/2 h-px bg-gradient-to-r from-transparent via-white to-transparent"
          style={{ width: 80 }}
          animate={{ x: [0, 260, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        {steps.map((s, i) => (
          <motion.div
            key={s}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, delay: i * 0.4, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 flex flex-col items-center gap-2"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black text-[11px] text-white/80">
              {i + 1}
            </span>
            <span className="text-[10px] text-white/50">{s}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ShieldViz() {
  return (
    <div className="relative mt-6 grid h-40 place-items-center">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="absolute h-24 w-24 rounded-full border border-accent/40"
          style={{ animation: `ring-out 4s ease-out ${i * 1.3}s infinite`, left: "50%", top: "50%" }}
        />
      ))}
      <svg width="64" height="72" viewBox="0 0 64 72" fill="none" className="relative drop-shadow-[0_0_24px_rgba(61,224,196,0.6)]">
        <motion.path
          d="M32 3 L58 13 V36 C58 52 47 63 32 69 C17 63 6 52 6 36 V13 Z"
          stroke="#fff"
          strokeWidth="1.8"
          fill="rgba(61,224,196,0.08)"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease }}
        />
        <motion.path
          d="M21 36 L29 44 L44 27"
          stroke="#3de0c4"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.6 }}
        />
      </svg>
    </div>
  );
}

const items = [
  { t: "Real-time ledger sync", d: "Every account, card and invoice unified in one living source of truth.", v: <SyncViz />, span: "md:col-span-4" },
  { t: "AI forecasting", d: "Predict cash flow ninety days out with uncanny precision.", v: <ChartViz />, span: "md:col-span-2" },
  { t: "Autonomous workflows", d: "From invoice to reconciliation — handled while you sleep.", v: <FlowViz />, span: "md:col-span-3" },
  { t: "Bank-grade security", d: "SOC 2 Type II, end-to-end encryption, zero-trust by design.", v: <ShieldViz />, span: "md:col-span-3" },
];

export default function Features() {
  return (
    <section id="services" className="relative px-6 py-24 md:px-16 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal><Eyebrow>Services</Eyebrow></Reveal>
            <h2 className="tight text-metal mt-6 text-[clamp(38px,6vw,76px)] font-light">
              <WordsIn inView text="Engineered for" />
              <br />
              <WordsIn inView delay={0.2} text="financial precision" />
            </h2>
          </div>
          <Reveal className="max-w-sm text-[15px] leading-relaxed text-white/55">
            A complete intelligence layer for your finance team — quietly powerful, relentlessly automated.
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-6">
          {items.map((it, i) => (
            <motion.div
              key={it.t}
              className={it.span}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.1, delay: (i % 2) * 0.12, ease }}
            >
              <Spot className="h-full">
                <div className="flex h-full flex-col p-7 md:p-9">
                  {it.v}
                  <div className="mt-auto pt-8">
                    <h3 className="text-2xl font-light tracking-[-0.03em]">{it.t}</h3>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/50">{it.d}</p>
                  </div>
                </div>
              </Spot>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
