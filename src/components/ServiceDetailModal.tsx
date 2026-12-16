import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Clock, X } from "lucide-react";
import type { ServicePostcard } from "../data/studioData";

interface ServiceDetailModalProps {
  service: ServicePostcard | null;
  onClose: () => void;
  onStartProject: (serviceName: string) => void;
}

export function ServiceDetailModal({
  service,
  onClose,
  onStartProject,
}: ServiceDetailModalProps) {
  return (
    <AnimatePresence>
      {service && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-end bg-black/75 backdrop-blur-md"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-2xl flex-col overflow-y-auto bg-white text-[#0c0c0c] shadow-2xl"
          >
            {/* Header sticky bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#0c0c0c]/10 bg-white/90 px-6 py-5 backdrop-blur-md md:px-10">
              <div className="flex items-center gap-3">
                <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#0c0c0c]/45">
                  Service {service.index}
                </span>
                <span className="h-1 w-1 rounded-full bg-[#0c0c0c]/30" />
                <span className="text-xs font-medium text-[#0c0c0c]">
                  {service.shortTitle}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close service details"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0c0c0c]/15 text-[#0c0c0c] transition-colors hover:bg-[#0c0c0c] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 px-6 py-8 md:px-10 md:py-10">
              {/* Visual cover */}
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[1.8rem] bg-zinc-100">
                <img
                  src={service.image}
                  alt={service.shortTitle}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-8">
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#f4f4f2] px-3.5 py-1 text-xs font-medium text-[#0c0c0c]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="mt-5 text-[clamp(2.2rem,4vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.035em]">
                  {service.titleLines[0]}{" "}
                  <span className="font-editorial italic font-normal">
                    {service.titleLines[1]}
                  </span>
                </h3>

                <p className="mt-4 text-[16px] leading-[1.65] text-[#0c0c0c]/70">
                  {service.description}
                </p>

                {/* Metrics row */}
                <div className="mt-8 grid grid-cols-3 gap-4 rounded-[1.5rem] border border-[#0c0c0c]/10 bg-[#f8f8f6] p-5">
                  {service.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="text-xl font-semibold tracking-tight text-[#0c0c0c] md:text-2xl">
                        {metric.value}
                      </div>
                      <div className="mt-1 text-[11px] leading-snug text-[#0c0c0c]/55">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Timeline */}
                <div className="mt-6 flex items-center gap-2.5 text-sm text-[#0c0c0c]/70">
                  <Clock className="h-4 w-4 text-[#0c0c0c]" />
                  <span>
                    Typical delivery timeline:{" "}
                    <strong className="font-semibold text-[#0c0c0c]">
                      {service.timeline}
                    </strong>
                  </span>
                </div>

                {/* Deliverables */}
                <div className="mt-9 border-t border-[#0c0c0c]/10 pt-8">
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#0c0c0c]/45">
                    Key Deliverables
                  </p>
                  <ul className="mt-4 space-y-3">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[15px] text-[#0c0c0c]/80"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0c0c0c]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Core Stack */}
                <div className="mt-9 border-t border-[#0c0c0c]/10 pt-8">
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#0c0c0c]/45">
                    Technologies We Use
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#0c0c0c]/15 px-4 py-1.5 text-xs font-medium text-[#0c0c0c]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom sticky CTA */}
            <div className="sticky bottom-0 border-t border-[#0c0c0c]/10 bg-white p-6 md:px-10">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartProject(service.shortTitle);
                }}
                className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#e0fd60] px-8 py-4 text-sm font-semibold text-black transition-transform hover:scale-[1.01]"
              >
                Discuss {service.shortTitle}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
