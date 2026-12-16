import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, X } from "lucide-react";

interface ProjectDrawerProps {
  open: boolean;
  initialInterest?: string;
  onClose: () => void;
}

const INTEREST_OPTIONS = [
  "UI/UX Design",
  "Mobile development",
  "Frontend development",
  "Quality Assurance",
  "Backend development",
  "Brand Identity",
];

const BUDGET_OPTIONS = ["$10–25k", "$25–50k", "$50–100k", "$100k+"];

export function ProjectDrawer({
  open,
  initialInterest,
  onClose,
}: ProjectDrawerProps) {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "UI/UX Design",
  ]);
  const [budget, setBudget] = useState("$25–50k");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialInterest && INTEREST_OPTIONS.includes(initialInterest)) {
      setSelectedInterests([initialInterest]);
    }
  }, [initialInterest]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const toggleInterest = (item: string) => {
    setSelectedInterests((prev) =>
      prev.includes(item)
        ? prev.length > 1
          ? prev.filter((i) => i !== item)
          : prev
        : [...prev, item]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setBrief("");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleResetAndClose}
          className="fixed inset-0 z-50 flex items-center justify-end bg-black/80 backdrop-blur-md"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-white/10 bg-[#080808] text-white shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#080808]/95 px-6 py-5 backdrop-blur-md md:px-10">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#e0fd60]">
                Webtech Digital Studio
              </span>
              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label="Close project brief"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#e0fd60] hover:bg-[#e0fd60] hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 px-6 py-8 md:px-10 md:py-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e0fd60] text-black">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-6 text-3xl font-medium tracking-tight">
                    Thank you,{" "}
                    <span className="font-editorial italic font-normal text-[#e0fd60]">
                      {name}
                    </span>
                    !
                  </h3>
                  <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/65">
                    We&apos;ve received your brief for{" "}
                    <strong className="font-medium text-white">
                      {selectedInterests.join(", ")}
                    </strong>{" "}
                    ({budget}). A senior producer will reach out to{" "}
                    <span className="underline text-[#e0fd60]">{email}</span>{" "}
                    within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="mt-8 rounded-full bg-[#e0fd60] px-8 py-3.5 text-sm font-semibold text-black"
                  >
                    Back to studio
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div>
                    <h3 className="text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.04] tracking-[-0.035em]">
                      Hey! Tell us all the{" "}
                      <span className="font-editorial italic font-normal text-[#e0fd60]">
                        things
                      </span>
                    </h3>
                    <p className="mt-2 text-sm text-white/55">
                      Share your goals and timeline. We usually respond inside
                      one business day.
                    </p>
                  </div>

                  {/* Interest chips */}
                  <div>
                    <label className="mb-3 block font-mono-tech text-[11px] uppercase tracking-[0.18em] text-white/45">
                      I&apos;m interested in...
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {INTEREST_OPTIONS.map((item) => {
                        const active = selectedInterests.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleInterest(item)}
                            className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                              active
                                ? "border-[#e0fd60] bg-[#e0fd60] text-black"
                                : "border-white/20 bg-transparent text-white/80 hover:border-white/50"
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Inputs */}
                  <div className="space-y-5">
                    <div>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name *"
                        className="w-full border-b border-white/20 bg-transparent py-3 text-[16px] text-white placeholder-white/40 outline-none transition-colors focus:border-[#e0fd60]"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email address *"
                        className="w-full border-b border-white/20 bg-transparent py-3 text-[16px] text-white placeholder-white/40 outline-none transition-colors focus:border-[#e0fd60]"
                      />
                    </div>
                    <div>
                      <textarea
                        rows={3}
                        value={brief}
                        onChange={(e) => setBrief(e.target.value)}
                        placeholder="Tell us about your project, product goals, or timeline..."
                        className="w-full resize-none border-b border-white/20 bg-transparent py-3 text-[16px] text-white placeholder-white/40 outline-none transition-colors focus:border-[#e0fd60]"
                      />
                    </div>
                  </div>

                  {/* Budget selector */}
                  <div>
                    <label className="mb-3 block font-mono-tech text-[11px] uppercase tracking-[0.18em] text-white/45">
                      Project budget (USD)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {BUDGET_OPTIONS.map((option) => {
                        const active = budget === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setBudget(option)}
                            className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                              active
                                ? "border-[#e0fd60] bg-[#e0fd60] text-black"
                                : "border-white/20 bg-transparent text-white/80 hover:border-white/50"
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-[#e0fd60] px-8 py-4 text-[15px] font-semibold text-black transition-transform hover:scale-[1.01]"
                  >
                    Send project brief
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
