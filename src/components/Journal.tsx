import { motion } from "framer-motion";
import { Eyebrow, Reveal, WordsIn, ease } from "./ui";

const posts = [
  { tag: "Insights", t: "The end of the month-end close", d: "How autonomous reconciliation is rewriting finance operations.", g: "from-white/20" },
  { tag: "Product", t: "Introducing Lunova Cards", d: "Metal-grade virtual and physical Visa cards, programmable by AI.", g: "from-accent/30" },
  { tag: "Security", t: "Zero-trust, by default", d: "A look inside the architecture that protects every transaction.", g: "from-white/10" },
];

export default function Journal() {
  return (
    <section id="journal" className="relative px-6 py-24 md:px-16 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal><Eyebrow>Journal</Eyebrow></Reveal>
        <h2 className="tight text-metal mt-6 text-[clamp(38px,6vw,76px)] font-light">
          <WordsIn inView text="Latest thinking" />
        </h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {posts.map((p, i) => (
            <motion.a
              href="#"
              key={p.t}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.1, delay: i * 0.12, ease }}
              className="group block"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0a0a]">
                <div className={`absolute inset-0 bg-gradient-to-br ${p.g} to-transparent opacity-60 transition-transform duration-[1200ms] group-hover:scale-125`} />
                <div className="absolute -bottom-20 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full border border-white/30 shadow-[0_0_80px_rgba(255,255,255,0.25)] transition-all duration-1000 group-hover:-bottom-10 group-hover:scale-110" />
                <div className="absolute -bottom-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full border border-white/10" />
                <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-[10px] uppercase tracking-widest backdrop-blur">
                  {p.tag}
                </span>
              </div>
              <h3 className="mt-5 flex items-center justify-between text-xl font-light tracking-[-0.02em]">
                {p.t}
                <span className="-translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">↗</span>
              </h3>
              <p className="mt-2 text-sm text-white/50">{p.d}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
