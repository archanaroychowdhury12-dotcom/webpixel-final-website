import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const ROW_ONE = [
  { name: "Mobile", tag: "iOS / Android" },
  { name: "Swift", tag: "Native Apple" },
  { name: "Kotlin", tag: "Modern JVM" },
  { name: "React Native", tag: "Cross-Platform" },
  { name: "Java", tag: "Enterprise" },
];

const ROW_TWO = [
  { name: "Web", tag: "Platforms" },
  { name: "JavaScript", tag: "ESNext" },
  { name: "Node.js", tag: "Backend" },
  { name: "HTML5", tag: "Semantics" },
  { name: "Redis", tag: "In-Memory" },
];

function BrandWordmark({
  name,
  tag,
  index,
}: {
  name: string;
  tag: string;
  index: number;
}) {
  return (
    <div className="group mx-8 flex items-center gap-6 whitespace-nowrap md:mx-14">
      <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/30 transition-colors group-hover:text-[#e0fd60]">
        0{(index % 5) + 1}
      </span>
      <div className="flex items-baseline gap-4">
        <span className="text-[clamp(2.4rem,5.2vw,4.8rem)] font-medium tracking-[-0.04em] text-white/85 transition-colors duration-300 group-hover:text-[#e0fd60]">
          {name}
        </span>
        <span className="font-editorial italic text-[clamp(1.2rem,2vw,1.7rem)] text-white/35 transition-colors group-hover:text-white/80">
          {tag}
        </span>
      </div>
      <span className="ml-6 h-2.5 w-2.5 rotate-45 border border-white/25 transition-all duration-300 group-hover:rotate-180 group-hover:border-[#e0fd60] group-hover:bg-[#e0fd60]" />
    </div>
  );
}

export function GreetingMarqueeSection() {
  const bannerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"],
  });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1.14, 1]);
  const imgY = useTransform(scrollYProgress, [0, 1], [-36, 36]);

  return (
    <section id="stack" className="relative z-20 bg-black text-white">
      {/* FULL-BLEED GREETING PANORAMIC BANNER */}
      <div
        ref={bannerRef}
        className="relative min-h-[72vh] w-full overflow-hidden bg-[#0a0a0a]"
      >
        <motion.img
          style={{ scale: imgScale, y: imgY }}
          src="/images/greeting-wave.jpg"
          alt="Webtech Digital Studio Abstract 3D Waves"
          className="absolute inset-0 h-full w-full object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/25" />

        <div className="relative z-10 mx-auto flex min-h-[72vh] max-w-[1440px] flex-col justify-end px-6 py-16 md:px-12 md:py-24">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="mb-4 font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#e0fd60]"
          >
            Hello from Webtech
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, delay: 0.08 }}
            className="max-w-4xl text-[clamp(2rem,4.6vw,4.3rem)] font-medium leading-[1.08] tracking-[-0.035em] text-white"
          >
            Developing digital products since 2010. We help bring ideas to life
            and create digital products that work.
          </motion.p>
        </div>
      </div>

      {/* PURE #000000 TECH STACK STATEMENT + DUAL MARQUEES */}
      <div className="px-6 py-24 md:px-12 md:py-36">
        <div className="mx-auto max-w-[1440px]">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-6xl"
          >
            <p className="mb-6 font-mono-tech text-[11px] uppercase tracking-[0.24em] text-white/45">
              (03) — Core Stack
            </p>
            <h2 className="text-[clamp(2.4rem,6vw,5.6rem)] font-medium leading-[1.04] tracking-[-0.04em] text-white">
              <span className="font-editorial italic font-normal text-[#e0fd60]">
                We think and speak mainly
              </span>{" "}
              Swift, Kotlin, Node, React.{" "}
              <span className="text-white/35">
                That&apos;s Everything you need!
              </span>
            </h2>
          </motion.div>
        </div>
      </div>

      {/* Dual opposing infinite sleek logo ribbons */}
      <div className="marquee-paused space-y-2 border-y border-white/10 py-10 md:space-y-4 md:py-14">
        <div className="overflow-hidden">
          <div className="animate-marquee-left items-center">
            {[...ROW_ONE, ...ROW_ONE, ...ROW_ONE].map((item, idx) => (
              <BrandWordmark
                key={`r1-${item.name}-${idx}`}
                name={item.name}
                tag={item.tag}
                index={idx}
              />
            ))}
          </div>
        </div>

        <div className="h-[1px] w-full bg-white/[0.06]" />

        <div className="overflow-hidden">
          <div className="animate-marquee-right items-center">
            {[...ROW_TWO, ...ROW_TWO, ...ROW_TWO].map((item, idx) => (
              <BrandWordmark
                key={`r2-${item.name}-${idx}`}
                name={item.name}
                tag={item.tag}
                index={idx}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
