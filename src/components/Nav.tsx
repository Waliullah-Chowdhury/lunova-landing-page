import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { Logo, ease } from "./ui";

const links = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "#journal" },
];

export default function Nav() {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 40);
      const ids = links.map((l) => l.href.slice(1));
      let cur = 0;
      ids.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = i;
      });
      setActive(links[cur].label);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.2, ease, delay: 0.2 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`mx-auto flex items-center justify-between px-5 py-3 transition-all duration-700 md:px-8 ${
          scrolled
            ? "bg-black/55 backdrop-blur-xl border-b border-white/[0.06]"
            : "border-b border-transparent"
        }`}
      >
        <a href="#home" className="flex items-center gap-2.5">
          <motion.span whileHover={{ rotate: 90 }} transition={{ duration: 0.6, ease }}>
            <Logo />
          </motion.span>
          <span className="text-[17px] font-medium tracking-tight">Lunova</span>
        </a>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.03] p-1 backdrop-blur-md md:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={`relative rounded-full px-4 py-1.5 text-[13px] transition-colors ${
                active === l.label ? "text-black" : "text-white/70 hover:text-white"
              }`}
            >
              {active === l.label && (
                <motion.span
                  layoutId="navpill"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{l.label}</span>
            </a>
          ))}
        </nav>

        <motion.a
          href="#contact"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="rounded-lg bg-white px-4 py-2 text-[13px] font-medium text-black"
        >
          Contact Us
        </motion.a>
      </div>
      <motion.div
        style={{ scaleX: progress }}
        className="h-px origin-left bg-gradient-to-r from-transparent via-accent to-white"
      />
    </motion.header>
  );
}
