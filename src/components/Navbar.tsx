import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { Magnetic, useCursor } from "./MagneticCursor";
import { SOCIAL_LINKS, OFFICES } from "../data/studioData";

interface NavbarProps {
  onOpenProjectDrawer: () => void;
}

const NAV_ITEMS = [
  { label: "Creative design", href: "#creative-design", index: "01" },
  { label: "Areas & craft", href: "#areas", index: "02" },
  { label: "Tech stack", href: "#stack", index: "03" },
  { label: "Services", href: "#services", index: "04" },
  { label: "Philosophy", href: "#philosophy", index: "05" },
  { label: "Contact", href: "#contact", index: "06" },
];

export function Navbar({ onOpenProjectDrawer }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { setCursor, resetCursor } = useCursor();

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }, 280);
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 md:py-8">
        <Magnetic strength={0.22}>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="pointer-events-auto group flex items-center gap-2.5 text-white mix-blend-difference"
            aria-label="Webtech Digital Studio Home"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-current text-[11px] font-bold tracking-tight transition-transform duration-500 group-hover:rotate-180">
              w
            </span>
            <span className="text-[20px] font-bold tracking-[-0.045em]">
              webtech<span className="font-editorial italic font-normal">.</span>
            </span>
          </a>
        </Magnetic>

        <div className="pointer-events-auto flex items-center gap-6">
          <Magnetic strength={0.24}>
            <button
              type="button"
              onClick={onOpenProjectDrawer}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-[13px] font-medium tracking-tight text-white mix-blend-difference backdrop-blur-sm transition-all hover:bg-white hover:text-black"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </Magnetic>

          <Magnetic strength={0.32} cursorLabel={menuOpen ? "CLOSE" : "MENU"}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex items-center gap-3 text-white mix-blend-difference focus:outline-none"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span className="hidden md:inline text-[14px] font-medium tracking-tight">
                {menuOpen ? "close" : "menu"}
              </span>
              <span className="relative flex h-9 w-9 flex-col items-end justify-center gap-[5px]">
                <motion.span
                  animate={{
                    rotate: menuOpen ? 45 : 0,
                    y: menuOpen ? 3.5 : 0,
                    width: menuOpen ? 24 : 26,
                  }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  className="block h-[2px] rounded-full bg-white"
                />
                <motion.span
                  animate={{
                    rotate: menuOpen ? -45 : 0,
                    y: menuOpen ? -3.5 : 0,
                    width: menuOpen ? 24 : 18,
                  }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  className="block h-[2px] rounded-full bg-white"
                />
              </span>
            </button>
          </Magnetic>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#060606]/95 px-6 pt-28 pb-10 text-white backdrop-blur-xl md:px-14 md:pt-32"
          >
            <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="flex flex-col justify-center lg:col-span-7">
                <p className="mb-6 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/40">
                  Navigation
                </p>
                <nav className="flex flex-col gap-2 md:gap-3">
                  {NAV_ITEMS.map((item, idx) => (
                    <motion.button
                      key={item.href}
                      type="button"
                      initial={{ opacity: 0, x: -32 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{
                        delay: 0.05 + idx * 0.05,
                        duration: 0.45,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={() => handleLinkClick(item.href)}
                      onMouseEnter={() => setCursor({ label: "GO" })}
                      onMouseLeave={resetCursor}
                      className="group flex items-baseline gap-5 text-left"
                    >
                      <span className="font-mono-tech text-[12px] text-white/35 transition-colors group-hover:text-[#e0fd60]">
                        {item.index}
                      </span>
                      <span className="text-[clamp(2.2rem,5.2vw,4.5rem)] font-medium leading-[1.06] tracking-[-0.03em] text-white/80 transition-all duration-300 group-hover:translate-x-3 group-hover:text-[#e0fd60]">
                        {item.label}
                      </span>
                    </motion.button>
                  ))}
                </nav>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ delay: 0.25, duration: 0.5 }}
                className="flex flex-col justify-between gap-10 border-t border-white/10 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0"
              >
                <div className="space-y-4">
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/40">
                    Start a conversation
                  </p>
                  <a
                    href="mailto:hello@webtech.studio"
                    className="block text-2xl font-medium tracking-tight text-white underline-offset-8 hover:underline md:text-3xl"
                  >
                    hello@webtech.studio
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenProjectDrawer();
                    }}
                    className="mt-4 inline-flex items-center gap-2.5 rounded-full bg-[#e0fd60] px-7 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-105"
                  >
                    Start a project
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  {OFFICES.map((office) => (
                    <div key={office.label} className="space-y-1">
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-white/40">
                        {office.label}
                      </p>
                      <p className="text-sm text-white/80">{office.line1}</p>
                      <p className="text-sm text-white/60">{office.line2}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/40">
                    Social
                  </p>
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {SOCIAL_LINKS.map((s) => (
                      <a
                        key={s.name}
                        href={s.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-white/65 transition-colors hover:text-white"
                      >
                        {s.name}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="mx-auto mt-8 flex w-full max-w-7xl items-center justify-between border-t border-white/10 pt-5 text-xs text-white/40">
              <span>© {new Date().getFullYear()} Webtech Digital Studio</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-1.5 text-white/70 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
                Close menu
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
