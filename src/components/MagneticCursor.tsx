import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface CursorContextValue {
  label: string;
  variant: "default" | "label" | "inverse" | "lime";
  setCursor: (state: {
    label?: string;
    variant?: "default" | "label" | "inverse" | "lime";
  }) => void;
  resetCursor: () => void;
}

const CursorContext = createContext<CursorContextValue>({
  label: "",
  variant: "default",
  setCursor: () => {},
  resetCursor: () => {},
});

export function useCursor() {
  return useContext(CursorContext);
}

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const [label, setLabel] = useState("");
  const [variant, setVariant] = useState<"default" | "label" | "inverse" | "lime">("default");
  const [isVisible, setIsVisible] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 24, stiffness: 380, mass: 0.35 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    setIsFinePointer(media.matches);
    if (!media.matches) return;

    document.body.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const onLeave = () => setIsVisible(false);
    const onEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [isVisible, mouseX, mouseY]);

  const setCursor = ({
    label: nextLabel = "",
    variant: nextVariant = "default",
  }: {
    label?: string;
    variant?: "default" | "label" | "inverse" | "lime";
  }) => {
    setLabel(nextLabel);
    setVariant(nextLabel ? (nextVariant === "lime" ? "lime" : "label") : nextVariant);
  };

  const resetCursor = () => {
    setLabel("");
    setVariant("default");
  };

  const isExpanded = variant === "label" || variant === "lime";
  const size = isExpanded ? 92 : variant === "inverse" ? 42 : 12;

  return (
    <CursorContext.Provider value={{ label, variant, setCursor, resetCursor }}>
      {children}
      {isFinePointer && (
        <motion.div
          aria-hidden="true"
          className={`pointer-events-none fixed left-0 top-0 z-[9999] flex items-center justify-center rounded-full ${
            variant === "lime" ? "" : "mix-blend-difference"
          }`}
          style={{
            x,
            y,
            translateX: "-50%",
            translateY: "-50%",
          }}
          animate={{
            width: size,
            height: size,
            opacity: isVisible ? 1 : 0,
            backgroundColor: variant === "lime" ? "#e0fd60" : "#ffffff",
          }}
          transition={{ type: "spring", damping: 24, stiffness: 340, mass: 0.35 }}
        >
          {isExpanded && label && (
            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              className="font-mono-tech text-[10px] font-bold tracking-[0.16em] text-black uppercase select-none"
            >
              {label}
            </motion.span>
          )}
        </motion.div>
      )}
    </CursorContext.Provider>
  );
}

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  cursorLabel?: string;
  cursorVariant?: "default" | "label" | "inverse" | "lime";
  onClick?: () => void;
}

export function Magnetic({
  children,
  className = "",
  strength = 0.28,
  cursorLabel,
  cursorVariant,
  onClick,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { setCursor, resetCursor } = useCursor();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.38 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.38 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * strength);
    y.set((e.clientY - centerY) * strength);
  };

  const handleMouseEnter = () => {
    if (cursorLabel) {
      setCursor({ label: cursorLabel, variant: cursorVariant ?? "lime" });
    } else {
      setCursor({ variant: cursorVariant ?? "inverse" });
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    resetCursor();
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.div>
  );
}
