import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Eyebrow, Reveal, Spot, WordsIn, ease } from "./ui";

const tiers = [
  {
    name: "Starter",
    m: 49,
    desc: "For founders getting their books in order.",
    feats: ["Up to 3 bank connections", "Automated categorization", "Monthly AI insights", "Email support"],
  },
  {
    name: "Growth",
    m: 199,
    desc: "For scaling teams who need real automation.",
    feats: ["Unlimited connections", "Autonomous workflows", "90-day cash forecasting", "Priority support", "Virtual Visa cards"],
    featured: true,
  },
  {
    name: "Enterprise",
    m: null,
    desc: "Bespoke infrastructure for complex finance orgs.",
    feats: ["Dedicated success engineer", "Custom integrations", "SSO & audit trails", "99.99% SLA"],
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);
  return (
    <section id="pricing" className="relative px-6 py-24 md:px-16 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <Reveal><Eyebrow>Pricing</Eyebrow></Reveal>
          <h2 className="tight text-metal mt-6 text-[clamp(38px,6vw,76px)] font-light">
            <WordsIn inView text="Simple, transparent" />
            <br />
            <WordsIn inView delay={0.2} text="pricing" />
          </h2>
          <Reveal delay={0.2} className="mt-10">
            <div className="relative inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1 text-sm">
              {[
                { l: "Monthly", v: false },
                { l: "Yearly · save 20%", v: true },
              ].map((o) => (
                <button
                  key={o.l}
                  onClick={() => setYearly(o.v)}
                  className={`relative rounded-full px-5 py-2 transition-colors ${yearly === o.v ? "text-black" : "text-white/60"}`}
                >
                  {yearly === o.v && (
                    <motion.span layoutId="billing" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative z-10">{o.l}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {tiers.map((t, i) => {
            const price = t.m ? Math.round(yearly ? t.m * 0.8 : t.m) : null;
            return (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1.1, delay: i * 0.12, ease }}
                whileHover={{ y: -8 }}
              >
                <Spot className={`h-full ${t.featured ? "!border-white/30 !bg-gradient-to-b from-[#151515] to-black" : ""}`}>
                  <div className="relative flex h-full flex-col p-8">
                    {t.featured && (
                      <span className="absolute right-6 top-6 rounded-full bg-white px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-black">
                        Popular
                      </span>
                    )}
                    <h3 className="text-lg text-white/80">{t.name}</h3>
                    <div className="mt-6 flex h-16 items-end gap-1">
                      {price ? (
                        <>
                          <span className="text-5xl font-light tracking-[-0.05em]">$</span>
                          <div className="relative h-[56px] overflow-hidden">
                            <AnimatePresence mode="popLayout">
                              <motion.span
                                key={price}
                                initial={{ y: 56, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -56, opacity: 0 }}
                                transition={{ duration: 0.6, ease }}
                                className="block text-6xl font-light leading-none tracking-[-0.06em]"
                              >
                                {price}
                              </motion.span>
                            </AnimatePresence>
                          </div>
                          <span className="pb-1.5 text-sm text-white/40">/mo</span>
                        </>
                      ) : (
                        <span className="text-5xl font-light tracking-[-0.05em]">Custom</span>
                      )}
                    </div>
                    <p className="mt-4 text-sm text-white/50">{t.desc}</p>
                    <ul className="mt-8 space-y-3.5">
                      {t.feats.map((f) => (
                        <li key={f} className="flex items-center gap-3 text-sm text-white/75">
                          <span className="grid h-5 w-5 place-items-center rounded-full bg-white/10 text-[10px] text-accent">✓</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <motion.a
                      href="#contact"
                      whileTap={{ scale: 0.97 }}
                      className={`mt-10 block rounded-full py-3 text-center text-sm font-medium transition-colors ${
                        t.featured ? "bg-white text-black hover:bg-accent" : "border border-white/15 text-white hover:bg-white hover:text-black"
                      }`}
                    >
                      {t.m ? "Get started" : "Talk to sales"}
                    </motion.a>
                  </div>
                </Spot>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
