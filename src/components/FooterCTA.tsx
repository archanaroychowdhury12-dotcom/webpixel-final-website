import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { SOCIAL_LINKS, OFFICES } from "../data/studioData";
import { Magnetic, useCursor } from "./MagneticCursor";

interface FooterCTAProps {
  onOpenProjectDrawer: () => void;
}

export function FooterCTA({ onOpenProjectDrawer }: FooterCTAProps) {
  const [copied, setCopied] = useState(false);
  const { setCursor, resetCursor } = useCursor();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hello@webtech.studio");
    } catch {
      // ignore clipboard fallback
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <footer
      id="contact"
      className="relative z-30 overflow-hidden rounded-t-[2.8rem] bg-black pt-16 pb-12 text-white md:rounded-t-[4rem] md:pt-24 md:pb-16"
    >
      {/* Signature Cuberto infinite Social Media marquee header */}
      <div className="overflow-hidden border-b border-white/12 pb-12 md:pb-16">
        <div className="animate-marquee-fast flex items-center whitespace-nowrap">
          {Array.from({ length: 6 }).map((_, idx) => (
            <span
              key={idx}
              className="mx-8 text-[clamp(2.8rem,6.6vw,6.2rem)] font-medium leading-none tracking-[-0.045em]"
            >
              <span className="text-white">Social Media and contacts</span>
              <span className="mx-8 inline-block h-4 w-4 rounded-full bg-[#e0fd60] align-middle" />
              <span className="font-editorial italic font-normal text-stroke-white">
                Follow us
              </span>
              <span className="mx-8 inline-block h-4 w-4 rounded-full bg-[#e0fd60] align-middle" />
            </span>
          ))}
        </div>
      </div>

      {/* Social Media rows with signature #E0FD60 ACID LIME full-width wipe sweep */}
      <div className="divide-y divide-white/12 border-b border-white/12">
        {SOCIAL_LINKS.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={() => setCursor({ label: "OPEN", variant: "lime" })}
            onMouseLeave={resetCursor}
            className="group relative flex items-center justify-between overflow-hidden px-6 py-6 transition-colors md:px-12 md:py-9"
          >
            <span className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-[#e0fd60] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" />
            <span className="relative z-10 text-[clamp(1.8rem,3.6vw,3.1rem)] font-medium tracking-[-0.03em] text-white transition-all duration-300 group-hover:translate-x-5 group-hover:text-black">
              {social.name}
            </span>
            <div className="relative z-10 flex items-center gap-5 transition-all duration-300 group-hover:-translate-x-5 group-hover:text-black">
              <span className="hidden font-mono-tech text-xs text-white/45 group-hover:text-black/75 sm:inline">
                {social.handle}
              </span>
              <ArrowUpRight className="h-6 w-6 text-white/70 transition-transform duration-300 group-hover:rotate-45 group-hover:text-black" />
            </div>
          </a>
        ))}
      </div>

      {/* Main CTA + Offices */}
      <div className="mx-auto max-w-[1440px] px-6 pt-20 md:px-12 md:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-start justify-between gap-12 lg:flex-row lg:items-end"
        >
          <button
            type="button"
            onClick={onOpenProjectDrawer}
            onMouseEnter={() => setCursor({ label: "START", variant: "lime" })}
            onMouseLeave={resetCursor}
            className="group text-left"
          >
            <span className="block text-[clamp(3.2rem,8.4vw,7.8rem)] font-medium leading-[0.94] tracking-[-0.05em] text-white">
              Have an idea?
            </span>
            <span className="mt-2 inline-flex flex-wrap items-center gap-5 font-editorial italic text-[clamp(3.2rem,8.4vw,7.8rem)] font-normal leading-[0.94] tracking-[-0.02em] text-[#e0fd60]">
              Tell us about it
              <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#e0fd60] text-black transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110 md:h-24 md:w-24">
                <ArrowUpRight className="h-7 w-7 md:h-11 md:w-11" />
              </span>
            </span>
          </button>

          <div className="flex flex-wrap items-center gap-4">
            <Magnetic strength={0.22} cursorLabel="COPY" cursorVariant="lime">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group inline-flex items-center gap-3 rounded-full border border-white/25 px-7 py-4 text-[15px] font-medium text-white transition-colors hover:border-[#e0fd60] hover:bg-[#e0fd60] hover:text-black md:text-[17px]"
              >
                <span>hello@webtech.studio</span>
                {copied ? (
                  <Check className="h-4 w-4 text-[#e0fd60] group-hover:text-black" />
                ) : (
                  <Copy className="h-4 w-4 opacity-60" />
                )}
              </button>
            </Magnetic>
            {copied && (
              <span className="font-mono-tech text-xs text-[#e0fd60]">
                Copied!
              </span>
            )}
          </div>
        </motion.div>

        {/* Exact Two Offices from hello.cuberto.com */}
        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-white/12 pt-12 md:mt-24 md:grid-cols-12 md:gap-8">
          {OFFICES.map((office) => (
            <div key={office.label} className="space-y-1.5 md:col-span-4">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#e0fd60]">
                {office.label}
              </p>
              <p className="text-[19px] font-medium text-white">{office.line1}</p>
              <p className="text-[17px] text-white/60">{office.line2}</p>
              <p className="pt-2 font-mono-tech text-xs text-white/35">
                {office.phone} · {office.timezone}
              </p>
            </div>
          ))}

          <div className="flex flex-col justify-between gap-4 md:col-span-4 md:items-end md:text-right">
            <div>
              <p className="text-[22px] font-bold tracking-[-0.045em] text-white">
                webtech<span className="font-editorial italic font-normal text-[#e0fd60]">.</span>
              </p>
              <p className="mt-1 text-xs text-white/50">
                Webtech Digital Studio
              </p>
            </div>
            <p className="font-mono-tech text-[11px] text-white/35">
              © {new Date().getFullYear()} Webtech Digital Studio.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
