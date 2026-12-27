import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import { useMemo, useRef } from "react";
import { PillButton, WordsIn, ease } from "./ui";

function CardLogo() {
  return (
    <svg viewBox="0 0 120 100" className="h-full w-full drop-shadow-[0_0_30px_rgba(61,224,196,0.7)]">
      <defs>
        <linearGradient id="tg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7ff5de" />
          <stop offset="1" stopColor="#14917f" />
        </linearGradient>
      </defs>
      <path d="M22 18c0-6 4-10 10-10h40c8 0 12 7 8 13L66 38H40c-8 0-10 7-6 12l10 14-18 18C14 70 14 56 22 46l4-5c3-4 1-9-4-9z" fill="url(#tg)" opacity=".95" />
      <path d="M98 82c0 6-4 10-10 10H48c-8 0-12-7-8-13l14-17h26c8 0 10-7 6-12L76 36l18-18c12 12 12 26 4 36l-4 5c-3 4-1 9 4 9z" fill="url(#tg)" />
    </svg>
  );
}

function Card() {
  return (
    <div
      className="relative aspect-[1.586] w-[min(560px,84vw)] rounded-[22px]"
      style={{
        background:
          "linear-gradient(135deg, #1b1d1f 0%, #050606 40%, #0b0d0e 70%, #1a1c1e 100%)",
        boxShadow:
          "inset 0 0 0 1px rgba(255,255,255,0.14), inset 0 1px 0 rgba(255,255,255,0.35), 0 60px 120px -20px rgba(0,0,0,0.9), 0 0 100px rgba(255,255,255,0.08)",
      }}
    >
      {/* brushed texture */}
      <div
        className="absolute inset-0 rounded-[22px] opacity-40"
        style={{
          background:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.025) 0 1px, transparent 1px 3px)",
        }}
      />
      {/* teal glow */}
      <div className="absolute left-1/2 top-[44%] h-[60%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl [animation:pulse-soft_5s_ease-in-out_infinite]" />
      <div className="absolute left-1/2 top-[44%] h-[34%] -translate-x-1/2 -translate-y-1/2 aspect-[1.2]">
        <CardLogo />
      </div>
      {/* visa */}
      <div className="absolute bottom-[12%] right-[7%] font-serif text-[clamp(22px,4vw,34px)] font-semibold italic tracking-wider text-white/90" style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontStyle: "italic", letterSpacing: "-0.02em" }}>
        VISA
      </div>
      <div className="absolute left-[7%] top-[12%] text-[10px] uppercase tracking-[0.35em] text-white/35">
        Lunova · Business
      </div>
      {/* chip */}
      <div className="absolute left-[7%] top-[30%] h-[13%] w-[17%] rounded-md border border-white/10 bg-gradient-to-br from-white/20 to-white/5" />
      {/* ruler ticks */}
      <div
        className="absolute inset-x-[4%] bottom-[3%] h-2 opacity-60"
        style={{
          background:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.55) 0 1px, transparent 1px 6px)",
          maskImage: "linear-gradient(0deg,#000,transparent)",
          WebkitMaskImage: "linear-gradient(0deg,#000,transparent)",
        }}
      />
      {/* sheen */}
      <div className="absolute inset-0 overflow-hidden rounded-[22px]">
        <div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent [animation:sheen_6s_ease-in-out_infinite]" />
      </div>
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const rotZ = useTransform(sx, [-1, 1], [-30, -10]);
  const rotX = useTransform(sy, [-1, 1], [66, 52]);
  const px = useTransform(sx, [-1, 1], [-30, 30]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const particles = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        id: i,
        left: (i * 53) % 100,
        top: 15 + ((i * 37) % 70),
        size: 1 + (i % 3),
        dur: 6 + (i % 7),
        delay: (i % 9) * 0.6,
      })),
    []
  );

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={(e) => {
        mx.set((e.clientX / window.innerWidth) * 2 - 1);
        my.set((e.clientY / window.innerHeight) * 2 - 1);
      }}
      className="relative min-h-[100svh] overflow-hidden pb-10 pt-32 md:pt-36"
    >
      {/* background atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_30%,rgba(255,255,255,0.14),transparent_70%)]" />
        <svg
          className="absolute left-1/2 top-0 h-full w-[180%] min-w-[1400px] -translate-x-1/2 md:w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMin slice"
          fill="none"
        >
          <defs>
            <linearGradient id="arc" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset=".5" stopColor="#fff" stopOpacity=".8" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 1, 2, 3].map((i) => (
            <motion.path
              key={i}
              d={`M-100 ${430 + i * 40} C 300 ${-60 + i * 50}, 1140 ${-60 + i * 50}, 1540 ${430 + i * 40}`}
              stroke="url(#arc)"
              strokeWidth={1.2 - i * 0.2}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.9 - i * 0.18 }}
              transition={{ duration: 2.6, delay: 0.3 + i * 0.25, ease }}
            />
          ))}
          {[0, 1, 2].map((i) => (
            <path
              key={`d${i}`}
              d={`M-100 ${470 + i * 40} C 300 ${-20 + i * 50}, 1140 ${-20 + i * 50}, 1540 ${470 + i * 40}`}
              stroke="#fff"
              strokeOpacity=".5"
              strokeWidth="1"
              strokeDasharray="60 340"
              style={{ animation: `dash ${7 + i * 2}s linear infinite` }}
            />
          ))}
          {/* vertical guide lines */}
          {[-1, 1].map((s) =>
            [0, 1, 2].map((i) => (
              <path
                key={`${s}${i}`}
                d={`M${720 + s * (260 + i * 150)} 140 Q ${720 + s * (300 + i * 170)} 420 ${720 + s * (200 + i * 190)} 800`}
                stroke="#fff"
                strokeOpacity={0.1 - i * 0.02}
              />
            ))
          )}
        </svg>

        {/* center beam */}
        <div className="absolute left-1/2 top-[22%] h-[60%] w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-white to-transparent [animation:beam_4s_ease-in-out_infinite]" />
        <div className="absolute left-1/2 top-[22%] h-[60%] w-40 -translate-x-1/2 bg-gradient-to-b from-transparent via-white/20 to-transparent blur-2xl" />

        {/* floor halo */}
        <div className="absolute bottom-[-6%] left-1/2 h-[420px] w-[140%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.35),rgba(255,255,255,0.06)_45%,transparent_70%)] blur-2xl" />
        <div className="absolute bottom-[8%] left-1/2 h-[300px] w-[900px] max-w-[130%]">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute left-1/2 top-1/2 h-full w-full rounded-[100%] border border-white/30"
              style={{ animation: `ring-out 7s ease-out ${i * 2.3}s infinite` }}
            />
          ))}
        </div>

        {/* particles */}
        {particles.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-white"
            style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size }}
            animate={{ y: [0, -60, 0], opacity: [0, 0.8, 0] }}
            transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-black" />
      </div>

      <motion.div style={{ y: contentY, opacity: fade }} className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 text-center">
        <motion.a
          href="#services"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease }}
          className="glass group mb-8 inline-flex items-center gap-2.5 rounded-lg p-1 pr-3 text-[11px] text-white/80"
        >
          <span className="rounded-md bg-white/10 px-2 py-1 text-white">
            <span className="mr-1 text-accent">•</span>New
          </span>
          Amplify Your Platform Reach
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </motion.a>

        <h1 className="tight text-metal text-[clamp(44px,8.2vw,112px)] font-light">
          <WordsIn text="Help you achieve" delay={0.6} />
          <br />
          <WordsIn text="your growth objectives" delay={1.0} />
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.6, ease }}
          className="mt-10 flex flex-col items-center gap-5 sm:flex-row"
        >
          <PillButton href="#contact">Get A Quote</PillButton>
          <a href="#about" className="text-sm text-white/55 underline-offset-8 transition-colors hover:text-white hover:underline">
            See how it works
          </a>
        </motion.div>
      </motion.div>

      {/* card */}
      <motion.div
        style={{ y: cardY }}
        className="relative z-10 mt-4 flex justify-center md:-mt-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 160 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, delay: 1.2, ease }}
          style={{ perspective: 1600 }}
          className="relative pb-24 pt-10 md:pb-32"
        >
          <motion.div
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.div
              style={{ rotateX: rotX, rotateZ: rotZ, x: px, transformStyle: "preserve-3d" }}
            >
              <Card />
            </motion.div>
          </motion.div>
          {/* shadow */}
          <motion.div
            animate={{ scaleX: [1, 0.9, 1], opacity: [0.7, 0.45, 0.7] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-16 left-1/2 h-10 w-[70%] -translate-x-1/2 rounded-[100%] bg-black blur-2xl md:bottom-24"
          />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6, duration: 1 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/40 md:flex"
      >
        Scroll
        <span className="relative h-8 w-px overflow-hidden bg-white/15">
          <motion.span
            className="absolute inset-x-0 h-3 bg-white"
            animate={{ y: [-12, 32] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
