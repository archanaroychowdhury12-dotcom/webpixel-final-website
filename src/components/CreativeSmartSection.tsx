import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { STUDIO_AREAS } from "../data/studioData";
import { useCursor } from "./MagneticCursor";

interface CreativeSmartSectionProps {
  onOpenProjectDrawer: () => void;
}

export function CreativeSmartSection({ onOpenProjectDrawer }: CreativeSmartSectionProps) {
  const limeRef = useRef<HTMLDivElement>(null);
  const { setCursor, resetCursor } = useCursor();

  const { scrollYProgress: limeScroll } = useScroll({
    target: limeRef,
    offset: ["start end", "end start"],
  });

  const textShift = useTransform(limeScroll, [0, 1], [-40, 40]);

  return (
    <section id="creative-design" className="relative z-10">
      {/* 1. SIGNATURE CUBERTO HELLO ACID LIME #E0FD60 POSTER BAND */}
      <div
        ref={limeRef}
        className="overflow-hidden rounded-t-[2.8rem] bg-[#e0fd60] px-6 py-24 text-black md:rounded-t-[4rem] md:px-12 md:py-36"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              style={{ x: textShift }}
              className="lg:col-span-7"
            >
              <p className="mb-6 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-black/60">
                (01) — Philosophy of Form
              </p>
              <h2 className="text-[clamp(4rem,11.5vw,10.5rem)] font-medium leading-[0.86] tracking-[-0.055em] text-black">
                Creative
                <br />
                <span className="font-editorial italic font-normal tracking-[-0.02em]">
                  design
                </span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-black/20 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0"
            >
              <h3 className="text-[clamp(1.75rem,2.8vw,2.4rem)] font-semibold tracking-[-0.03em] text-black">
                Creative design
              </h3>
              <p className="mt-4 text-[18px] leading-[1.58] text-black/80 md:text-[21px]">
                We don&apos;t do cookie-cutter solutions. Our user-centered design
                encourages productivity and boosts revenue.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {["UX Architecture", "Visual Craft", "Motion Direction", "Prototyping"].map(
                  (chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-black/25 px-4 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.1em] text-black"
                    >
                      {chip}
                    </span>
                  )
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* 2. PURE #000000 VOID BAND — SMART DEVELOPMENT */}
      <div className="bg-black px-6 py-28 text-white md:px-12 md:py-40">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75 }}
              className="lg:col-span-6"
            >
              <p className="mb-5 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#e0fd60]">
                (02) — Engineering Precision
              </p>
              <h3 className="text-[clamp(2.8rem,6.4vw,5.8rem)] font-medium leading-[0.95] tracking-[-0.045em]">
                Smart{" "}
                <span className="font-editorial italic font-normal text-[#e0fd60]">
                  Development
                </span>
              </h3>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, delay: 0.12 }}
              className="flex flex-col justify-end lg:col-span-6"
            >
              <p className="max-w-xl text-[clamp(1.25rem,2vw,1.65rem)] font-normal leading-[1.52] tracking-[-0.015em] text-white/75">
                Combining unique design and rich technology, we build digital
                products exactly as they were designed, without shortcuts or
                simplifications.
              </p>

              <div className="mt-10 flex items-center gap-4 border-t border-white/15 pt-6 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/55">
                <span className="h-2 w-2 rounded-full bg-[#e0fd60]" />
                <span>Zero design drift · Pixel-accurate shipping</span>
              </div>
            </motion.div>
          </div>

          {/* Giant hollow marquee divider leading into Areas */}
          <div className="mt-24 overflow-hidden border-y border-white/12 py-6 md:mt-32">
            <div className="animate-marquee-fast flex items-center gap-12 whitespace-nowrap">
              {Array.from({ length: 6 }).map((_, i) => (
                <span
                  key={i}
                  className="text-[clamp(2.2rem,5vw,4.6rem)] font-medium tracking-[-0.04em]"
                >
                  <span className="text-white">Areas</span>
                  <span className="mx-6 text-[#e0fd60]">•</span>
                  <span className="text-stroke-white font-editorial italic font-normal">
                    Webtech Digital Studio
                  </span>
                  <span className="mx-6 text-[#e0fd60]">•</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. CRISP #FFFFFF PAPER BAND — BRAND IDENTITIES & ART DIRECTION */}
      <div
        id="areas"
        className="rounded-t-[2.8rem] bg-white px-6 py-24 text-black md:rounded-t-[4rem] md:px-12 md:py-36"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-16 flex flex-col justify-between gap-4 border-b border-black/12 pb-8 md:mb-24 md:flex-row md:items-end">
            <h3 className="font-mono-tech text-[12px] uppercase tracking-[0.22em] text-black/50">
              Areas of expertise
            </h3>
            <p className="max-w-sm text-sm text-black/60">
              Established processes. Tight-knit collaboration between designers,
              engineers, and strategists.
            </p>
          </div>

          <div className="divide-y divide-black/12">
            {STUDIO_AREAS.map((area, idx) => (
              <motion.article
                key={area.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                onClick={onOpenProjectDrawer}
                onMouseEnter={() => setCursor({ label: "EXPLORE", variant: "lime" })}
                onMouseLeave={resetCursor}
                className="group grid cursor-pointer grid-cols-1 items-center gap-10 py-14 first:pt-0 last:pb-0 lg:grid-cols-12 lg:gap-16 lg:py-20"
              >
                <div className={`lg:col-span-6 ${idx === 1 ? "lg:order-2" : ""}`}>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="font-mono-tech text-xs text-black/45">
                      {area.number} / 02
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-transparent text-black transition-all duration-300 group-hover:rotate-45 group-hover:border-[#e0fd60] group-hover:bg-[#e0fd60]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <h4 className="text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.04em] text-black">
                    {area.title}
                  </h4>
                  <p className="mt-6 max-w-lg text-[17px] leading-[1.65] text-black/70 md:text-[19px]">
                    {area.description}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-2">
                    {area.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-[#f3f3f1] px-4 py-1.5 text-xs font-medium text-black transition-colors group-hover:bg-[#e0fd60]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={`lg:col-span-6 ${idx === 1 ? "lg:order-1" : ""}`}>
                  <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[2rem] bg-zinc-100 md:rounded-[2.8rem]">
                    <img
                      src={area.image}
                      alt={area.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
