import { Reveal } from "./ui";

const brands = [
  { name: "Gemini", cls: "font-light tracking-tight" },
  { name: "perplexity", cls: "italic font-normal" },
  { name: "OpenAI", cls: "font-semibold tracking-tight" },
  { name: "emergent", cls: "font-serif italic text-2xl" },
  { name: "Lovable", cls: "font-bold tracking-tight" },
  { name: "Anthropic", cls: "font-medium tracking-[0.12em] uppercase text-base" },
  { name: "Mistral", cls: "font-semibold" },
  { name: "Vercel", cls: "font-bold tracking-tighter" },
];

export default function Trusted() {
  const row = [...brands, ...brands];
  return (
    <section className="relative px-6 pb-20 pt-6">
      <Reveal className="text-center text-sm text-white/70">Trusted by</Reveal>
      <div className="marquee-mask mx-auto mt-10 max-w-5xl overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-16 pr-16">
          {row.map((b, i) => (
            <span
              key={i}
              className={`whitespace-nowrap text-xl text-white/80 transition-colors hover:text-white ${b.cls}`}
            >
              {b.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
