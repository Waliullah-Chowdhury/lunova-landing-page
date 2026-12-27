import { motion } from "framer-motion";
import { Logo, PillButton, Reveal, WordsIn } from "./ui";

export default function Footer() {
  return (
    <>
      <section id="contact" className="relative overflow-hidden px-6 py-32 md:py-44">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute bottom-0 left-1/2 h-[500px] w-[160%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.35),rgba(255,255,255,0.05)_50%,transparent_70%)] blur-2xl" />
          <motion.div
            className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
            animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute left-1/2 top-1/2 h-[1000px] w-[1000px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]"
            animate={{ scale: [1.1, 1, 1.1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
          <h2 className="tight text-metal text-[clamp(44px,8vw,108px)] font-light">
            <WordsIn inView text="Ready to grow" />
            <br />
            <WordsIn inView delay={0.2} text="without limits?" />
          </h2>
          <Reveal delay={0.3} className="mt-6 max-w-md text-white/55">
            Join thousands of ambitious teams running their finances on Lunova.
          </Reveal>
          <Reveal delay={0.45} className="mt-10">
            <PillButton light href="mailto:hello@lunova.com">Get A Quote</PillButton>
          </Reveal>
        </div>
      </section>

      <footer className="relative border-t border-white/[0.07] px-6 py-12 md:px-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div className="flex items-center gap-2.5">
            <Logo />
            <span className="text-lg font-medium tracking-tight">Lunova</span>
          </div>
          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/55">
            {["Home", "Services", "About", "Pricing", "Blog", "Privacy", "Terms"].map((l) => (
              <a key={l} href="#" className="transition-colors hover:text-white">{l}</a>
            ))}
          </nav>
          <p className="text-xs text-white/35">© 2026 Lunova Financial, Inc.</p>
        </div>
      </footer>
    </>
  );
}
