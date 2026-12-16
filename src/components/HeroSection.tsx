import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Magnetic, useCursor } from "./MagneticCursor";

const STATEMENT_WORDS = [
  "As",
  "a",
  "tight-knit",
  "team",
  "of",
  "experts,",
  "we",
  "create",
  "memorable",
  "and",
  "emotional",
  "websites,",
  "digital",
  "experiences,",
  "and",
  "native",
  "apps.",
];

const HIGHLIGHT_WORDS = new Set(["memorable", "emotional", "native", "apps."]);

function ScrollWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const isAccent = HIGHLIGHT_WORDS.has(word);

  return (
    <motion.span
      style={{ opacity }}
      className={`mr-[0.26em] inline-block transition-colors ${
        isAccent ? "font-editorial italic font-normal text-[#e0fd60]" : "text-white"
      }`}
    >
      {word}
    </motion.span>
  );
}

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const { setCursor, resetCursor } = useCursor();

  // Interactive 3D tilt following pointer on the void sphere stage
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-350, 350], [16, -16]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-500, 500], [-18, 18]), {
    stiffness: 180,
    damping: 22,
  });
  const orbX = useSpring(useTransform(mouseX, [-500, 500], [-22, 22]), {
    stiffness: 120,
    damping: 20,
  });
  const orbY = useSpring(useTransform(mouseY, [-350, 350], [-18, 18]), {
    stiffness: 120,
    damping: 20,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - (rect.left + rect.width / 2));
    mouseY.set(e.clientY - (rect.top + rect.height / 2));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const orbScale = useTransform(heroScroll, [0, 1], [1, 1.28]);
  const orbOpacity = useTransform(heroScroll, [0, 0.8], [1, 0.2]);

  const { scrollYProgress: statementScroll } = useScroll({
    target: statementRef,
    offset: ["start 0.82", "end 0.45"],
  });

  return (
    <section id="top" className="relative bg-black text-white">
      {/* FULL-SCREEN PURE #000000 VOID HERO STAGE */}
      <div
        ref={heroRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="perspective-1600 relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-6 pt-24 pb-8 md:px-12 md:pb-12"
      >
        {/* Subtle ambient acid-lime horizon glow behind orb */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[54vh] w-[54vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e0fd60]/[0.07] blur-[120px]"
        />

        {/* Center sculptural orb + giant overlaid typographic wordmark */}
        <div className="relative my-auto flex flex-1 flex-col items-center justify-center">
          <motion.div
            style={{
              rotateX,
              rotateY,
              x: orbX,
              y: orbY,
              scale: orbScale,
              opacity: orbOpacity,
            }}
            onMouseEnter={() => setCursor({ label: "HELLO", variant: "lime" })}
            onMouseLeave={resetCursor}
            className="preserve-3d relative flex h-[min(64vw,460px)] w-[min(64vw,460px)] items-center justify-center"
          >
            {/* Delicate rotating orbital ring */}
            <svg
              viewBox="0 0 400 400"
              className="animate-spin-slow pointer-events-none absolute inset-[-12%] h-[124%] w-[124%] opacity-40"
            >
              <circle
                cx="200"
                cy="200"
                r="186"
                fill="none"
                stroke="#ffffff"
                strokeWidth="0.6"
                strokeDasharray="4 10"
              />
              <circle cx="200" cy="14" r="4" fill="#e0fd60" />
            </svg>

            {/* Chrome orb blended seamlessly into pure black void */}
            <div className="relative h-full w-full overflow-hidden rounded-full">
              <img
                src="/images/hero-void-orb.jpg"
                alt="Webtech Digital Studio 3D Chrome Sphere"
                className="h-full w-full scale-[1.12] object-cover"
                style={{
                  maskImage: "radial-gradient(circle, black 58%, transparent 74%)",
                  WebkitMaskImage: "radial-gradient(circle, black 58%, transparent 74%)",
                }}
              />
            </div>

            {/* Subtle glass orbit label floating around orb */}
            <div className="pointer-events-none absolute -right-4 top-[18%] hidden rounded-full border border-white/15 bg-black/70 px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#e0fd60] backdrop-blur-md md:block">
              webtech.studio
            </div>
          </motion.div>

          {/* Monumental crisp title anchored neatly across center */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="select-none text-[clamp(3.3rem,10.5vw,9.8rem)] font-semibold leading-[0.88] tracking-[-0.055em] text-white mix-blend-difference"
            >
              Webtech
              <span className="block font-editorial italic font-normal tracking-[-0.02em] text-[#e0fd60] mix-blend-normal">
                digital studio
              </span>
            </motion.h1>
          </div>
        </div>

        {/* Exact Cuberto Hello minimal bottom metadata bar: Est. 2010 — (SCROLL) */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-end justify-between text-[13px]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col gap-1"
          >
            <span className="font-mono-tech text-[12px] tracking-[0.12em] text-white/85">
              Est. 2010
            </span>
            <span className="hidden font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/40 sm:block">
              Creative Design &amp; Smart Dev
            </span>
          </motion.div>

          <Magnetic strength={0.35} cursorLabel="SCROLL" cursorVariant="lime">
            <button
              type="button"
              onClick={() => {
                document
                  .getElementById("statement-band")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group flex items-center gap-3 font-mono-tech text-[12px] uppercase tracking-[0.18em] text-white/85 transition-colors hover:text-[#e0fd60]"
            >
              <span>(SCROLL)</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 transition-all group-hover:border-[#e0fd60] group-hover:bg-[#e0fd60] group-hover:text-black">
                <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
              </span>
            </button>
          </Magnetic>
        </div>
      </div>

      {/* STATEMENT BAND — Word-by-word scroll-linked opacity reveal */}
      <div
        id="statement-band"
        ref={statementRef}
        className="mx-auto flex min-h-[75vh] max-w-[1440px] items-center px-6 py-24 md:px-12 md:py-40"
      >
        <p className="max-w-5xl text-[clamp(2.2rem,5.4vw,5.1rem)] font-medium leading-[1.12] tracking-[-0.038em]">
          {STATEMENT_WORDS.map((word, idx) => {
            const start = idx / STATEMENT_WORDS.length;
            const end = Math.min(1, start + 0.14);
            return (
              <ScrollWord
                key={`${word}-${idx}`}
                word={word}
                progress={statementScroll}
                range={[start, end]}
              />
            );
          })}
        </p>
      </div>
    </section>
  );
}
