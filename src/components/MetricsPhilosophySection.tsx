import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { STUDIO_METRICS } from "../data/studioData";

function AnimatedCounter({
  prefix,
  target,
  suffix,
}: {
  prefix: string;
  target: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export function MetricsPhilosophySection() {
  return (
    <section
      id="philosophy"
      className="relative z-20 rounded-t-[2.8rem] bg-white px-6 py-24 text-black md:rounded-t-[4rem] md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Exact Cuberto Hello lifecycle statement */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-6xl"
        >
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-black/45">
            (05) — Full Lifecycle
          </p>
          <h2 className="mt-5 text-[clamp(2.4rem,5.8vw,5.4rem)] font-medium leading-[1.04] tracking-[-0.04em] text-black">
            From project specification{" "}
            <span className="text-black/35">and wireframes</span>{" "}
            <span className="font-editorial italic font-normal underline decoration-[#e0fd60] decoration-[6px] underline-offset-[8px]">
              to product launch and maintenance
            </span>
          </h2>
        </motion.div>

        {/* Three monumental bare-typographic stat columns */}
        <div className="mt-20 grid grid-cols-1 gap-12 border-t border-black/15 pt-14 md:mt-28 md:grid-cols-3 md:gap-12 md:pt-16">
          {STUDIO_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col justify-between gap-8 border-b border-black/10 pb-10 md:border-b-0 md:pb-0"
            >
              <div>
                <div className="inline-block text-[clamp(4rem,7.2vw,6.8rem)] font-medium leading-none tracking-[-0.05em] text-black transition-transform duration-300 group-hover:translate-x-2">
                  <AnimatedCounter
                    prefix={metric.prefix}
                    target={metric.target}
                    suffix={metric.suffix}
                  />
                </div>
                <div className="mt-4 h-[3px] w-14 bg-[#e0fd60] transition-all duration-500 group-hover:w-28" />
                <p className="mt-4 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-black/50">
                  {metric.label}
                </p>
              </div>
              <p className="max-w-sm text-[16px] leading-[1.65] text-black/70">
                {metric.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Our Philosophy — Clean two-column split echoing hello.cuberto.com */}
        <div className="mt-28 grid grid-cols-1 gap-12 border-t border-black/15 pt-20 md:mt-40 md:pt-28 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-5"
          >
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-black/45">
              (06) — Culture
            </p>
            <h3 className="mt-4 text-[clamp(2.8rem,5.4vw,4.8rem)] font-medium leading-[0.98] tracking-[-0.04em] text-black">
              Our{" "}
              <span className="font-editorial italic font-normal">
                philosophy
              </span>
            </h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-6 lg:col-span-7"
          >
            <p className="text-[clamp(1.2rem,2vw,1.65rem)] font-normal leading-[1.52] tracking-[-0.015em] text-black/85">
              In our team, developers work alongside designers, strategists and
              analysts. Webtech Digital Studio doesn&apos;t do cookie-cutter
              solutions and we build products exactly as they were during the
              design phase, no short cuts or simplifications.
            </p>
            <p className="text-[17px] leading-[1.7] text-black/65">
              We&apos;re driven by user-centered design that drives productivity
              and increases revenue. Our expertise and ingenuity are remarkable,
              yet we always strive to outdo and outperform our previous
              achievements.
            </p>

            <div className="pt-6">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] bg-zinc-100 md:rounded-[2.8rem]">
                <img
                  src="/images/philosophy-studio.jpg"
                  alt="Webtech Digital Studio Loft Workspace"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
