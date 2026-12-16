import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, RotateCw } from "lucide-react";
import { SERVICE_POSTCARDS, type ServicePostcard } from "../data/studioData";
import { useCursor } from "./MagneticCursor";

interface ServicePostcardsProps {
  onSelectService: (service: ServicePostcard) => void;
}

function FlipPostcard({
  service,
  index,
  onSelect,
}: {
  service: ServicePostcard;
  index: number;
  onSelect: (service: ServicePostcard) => void;
}) {
  const [flipped, setFlipped] = useState(false);
  const { setCursor, resetCursor } = useCursor();

  const isLimeBack = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="perspective-1600 w-full"
    >
      <div
        className="preserve-3d relative h-[480px] w-full cursor-pointer transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[520px] md:h-[560px]"
        style={{
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
        onClick={() => setFlipped((prev) => !prev)}
        onMouseEnter={() =>
          setCursor({ label: flipped ? "FRONT" : "FLIP", variant: "lime" })
        }
        onMouseLeave={resetCursor}
      >
        {/* FRONT FACE — Editorial photograph postcard matching hello.cuberto.com */}
        <div className="backface-hidden absolute inset-0 overflow-hidden rounded-[2.2rem] border border-white/15 bg-[#111] md:rounded-[3rem]">
          <img
            src={service.image}
            alt={service.shortTitle}
            className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/20" />

          {/* Top front metadata */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-7 md:p-10">
            <span className="rounded-full border border-white/25 bg-black/45 px-4 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white backdrop-blur-md">
              {service.index} / 04
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/45 px-4 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#e0fd60] backdrop-blur-md">
              <RotateCw className="h-3 w-3" />
              Click to flip
            </span>
          </div>

          {/* Bottom front typography */}
          <div className="absolute inset-x-0 bottom-0 p-7 md:p-10">
            <h3 className="text-[clamp(2.4rem,4.6vw,4.1rem)] font-medium leading-[0.94] tracking-[-0.04em] text-white">
              {service.titleLines[0]}
              <br />
              <span className="font-editorial italic font-normal text-[#e0fd60]">
                {service.titleLines[1]}
              </span>
            </h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {service.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-black"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* BACK FACE — Bold Acid Lime #E0FD60 or Pure White Typography Side */}
        <div
          className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[2.2rem] border p-7 md:rounded-[3rem] md:p-10 ${
            isLimeBack
              ? "border-[#e0fd60] bg-[#e0fd60] text-black"
              : "border-white/15 bg-white text-black"
          }`}
        >
          <div className="flex items-start justify-between">
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-black/55">
                Postcard {service.index}
              </span>
              <h3 className="mt-3 text-[clamp(2.1rem,3.8vw,3.3rem)] font-medium leading-[0.98] tracking-[-0.04em] text-black">
                {service.titleLines[0]}
                <br />
                <span className="font-editorial italic font-normal">
                  {service.titleLines[1]}
                </span>
              </h3>
            </div>

            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/20 text-black">
              <RotateCw className="h-4 w-4" />
            </span>
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold ${
                    isLimeBack
                      ? "border border-black/25 text-black"
                      : "bg-black text-white"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-[16px] leading-[1.6] text-black/80 md:text-[18px]">
              {service.description}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/15 pt-5">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-black/60">
                {service.timeline}
              </span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(service);
                }}
                onMouseEnter={() => setCursor({ label: "VIEW", variant: "lime" })}
                onMouseLeave={() => setCursor({ label: "FRONT", variant: "lime" })}
                className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-transform hover:scale-105"
              >
                Inspect details
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ServicePostcards({ onSelectService }: ServicePostcardsProps) {
  return (
    <section
      id="services"
      className="relative z-20 bg-black px-6 py-24 text-white md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75 }}
          className="mb-14 flex flex-col justify-between gap-6 border-b border-white/12 pb-10 md:mb-20 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#e0fd60]">
              (04) — Interactive Postcards
            </p>
            <h2 className="mt-3 text-[clamp(2.6rem,5.8vw,5.2rem)] font-medium leading-[0.98] tracking-[-0.04em]">
              What we{" "}
              <span className="font-editorial italic font-normal text-[#e0fd60]">
                build
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-white/55">
            Click any postcard to flip between visual art direction and full
            technical specifications—then open details to explore deliverables.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {SERVICE_POSTCARDS.map((service, idx) => (
            <FlipPostcard
              key={service.id}
              service={service}
              index={idx}
              onSelect={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
