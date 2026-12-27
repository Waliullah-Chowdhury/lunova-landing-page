import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import type { ReactNode, MouseEvent } from "react";
import { cn } from "../utils/cn";

export const ease = [0.22, 1, 0.36, 1] as const;

export function Logo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M16 2l6 6-6 6-6-6 6-6z" fill="#fff" />
      <path d="M8 10l6 6-6 6-6-6 6-6z" fill="#fff" opacity=".85" />
      <path d="M24 10l6 6-6 6-6-6 6-6z" fill="#fff" opacity=".85" />
      <path d="M16 18l6 6-6 6-6-6 6-6z" fill="#fff" />
    </svg>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
  y = 40,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.1, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function WordsIn({
  text,
  className,
  delay = 0,
  stagger = 0.07,
  inView = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  inView?: boolean;
}) {
  const words = text.split(" ");
  const anim = inView
    ? { whileInView: "show" as const, viewport: { once: true, margin: "-80px" } }
    : { animate: "show" as const };
  return (
    <motion.span
      className={cn("inline-block", className)}
      initial="hidden"
      {...anim}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", rotate: 4, opacity: 0 },
              show: { y: "0%", rotate: 0, opacity: 1 },
            }}
            transition={{ duration: 1.1, ease }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

export function Spot({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const bg = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgba(255,255,255,0.09), transparent 45%)`;
  const border = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, rgba(255,255,255,0.55), transparent 60%)`;
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };
  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={() => {
        x.set(-400);
        y.set(-400);
      }}
      className={cn(
        "group relative overflow-hidden rounded-3xl bg-[#080808] border border-white/[0.07]",
        className
      )}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background: bg }}
      />
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 rounded-3xl p-px"
        style={{
          background: border,
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export function PillButton({
  children,
  light = false,
  className,
  href = "#",
}: {
  children: ReactNode;
  light?: boolean;
  className?: string;
  href?: string;
}) {
  return (
    <motion.a
      href={href}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "group relative inline-flex items-center gap-3 overflow-hidden rounded-full pl-6 pr-1.5 py-1.5 text-sm font-medium",
        light
          ? "bg-white text-black"
          : "glass text-white shadow-[0_0_40px_rgba(255,255,255,0.08)]",
        className
      )}
    >
      <span className="relative z-10">{children}</span>
      <span
        className={cn(
          "relative z-10 grid h-9 w-9 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-[-45deg]",
          light ? "bg-black text-white" : "bg-white text-black"
        )}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
      <span className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent [animation:sheen_4.5s_ease-in-out_infinite]" />
    </motion.a>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[11px] uppercase tracking-[0.22em] text-white/60">
      <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)]" />
      {children}
    </span>
  );
}
