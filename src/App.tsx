import { useEffect, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, X } from "lucide-react";
import { siHtml5, siJavascript, siKotlin, siNodedotjs, siOpenjdk, siReact, siRedis, siSwift } from "simple-icons";
import {
  AchievementScene, Avatar, BlueShopScene, BrandBlobs, DrawingScene, FooterWaves, HeroVideoScene,
  HeartScene, LimeLiquidScene, PersonalScene, PostcardScene, PurplePhoneScene,
  SphereClusterScene, TorusScene,
} from "./components/Scenes";
import { pushThreeScrollVelocity } from "./components/ThreeScenes";
import { ABOUT_PILLARS, PORTFOLIO_WEBSITES, PROCESS_CARDS, type PortfolioWebsite } from "./data/studioData";

gsap.registerPlugin(ScrollTrigger);

const EMAIL = "hello@webtech.studio";
const PHONE = "+1 202 555 0194";
const SOCIALS = ["LinkedIn", "Behance", "Dribbble", "Instagram", "YouTube", "Twitter", "GitHub"];

function Logo({ clone = false, onNavigate }: { clone?: boolean; onNavigate?: () => void }) {
  return (
    <a
      className={`logo ${clone ? "logo-clone" : ""}`}
      href="#top"
      aria-label="Webtech Digital Studio home"
      onClick={(e) => {
        if (!onNavigate) return;
        e.preventDefault();
        onNavigate();
      }}
    >
      {"webtech".split("").map((l, i) => <span key={i}>{l}</span>)}
    </a>
  );
}

function Cta({ children, className = "", onClick, href }: { children: string; className?: string; onClick?: () => void; href?: string }) {
  const inner = <><span className="cta-border" /><span className="cta-ripple"><span /></span><span className="cta-title"><span data-text={children}>{children}</span></span></>;
  return href
    ? <a className={`cta ${className}`} href={href}>{inner}</a>
    : <button type="button" className={`cta ${className}`} onClick={onClick}>{inner}</button>;
}

function Mask({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`mask-line ${className}`}><span>{children}</span></span>;
}

function Divider() {
  const ref = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const [w, setW] = useState(1200);
  useEffect(() => {
    const update = () => ref.current && setW(ref.current.offsetWidth);
    update(); window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  const move = (e: MouseEvent) => {
    if (!ref.current || !path.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = 100 + Math.max(-72, Math.min(72, (e.clientY - r.top) * 2.2));
    gsap.killTweensOf(path.current);
    path.current.setAttribute("d", `M0,100 Q${x},${y} ${w},100`);
  };
  const leave = () => {
    if (!path.current) return;
    const obj = { y: Number(path.current.getAttribute("d")?.match(/Q[\d.]+,([\d.-]+)/)?.[1] || 100) };
    const x = Number(path.current.getAttribute("d")?.match(/Q([\d.]+),/)?.[1] || w / 2);
    gsap.to(obj, { y: 100, duration: 1.4, ease: "elastic.out(1,0.18)", onUpdate: () => path.current?.setAttribute("d", `M0,100 Q${x},${obj.y} ${w},100`) });
  };
  return <div className="divider-wrap"><div ref={ref} className="elastic-divider" onMouseMove={move} onMouseLeave={leave}><svg width={w} height="200" aria-hidden="true"><path ref={path} d={`M0,100 Q${w / 2},100 ${w},100`} /></svg></div></div>;
}

function Reel({ children, className = "", speed = 50, reverse = false }: { children: ReactNode; className?: string; speed?: number; reverse?: boolean }) {
  return <div className={`reel ${className}`}><div className="reel-track" data-reel={speed} data-reverse={reverse || undefined}><div className="reel-set">{children}</div><div className="reel-set" aria-hidden="true">{children}</div></div></div>;
}

let coinId = 0;
function Coin({ small = false, text = "PRODUCT · DESIGN · IDENTITY · ", core = "star" }: { small?: boolean; text?: string; core?: string }) {
  const id = useRef(`coin-${coinId++}`).current;
  return (
    <span className={`coin ${small ? "coin-sm" : ""}`} aria-hidden="true">
      <span className="coin-disc">
        <svg viewBox="0 0 100 100"><defs><path id={id} d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs><text><textPath href={`#${id}`}>{text}</textPath></text></svg>
      </span>
      {core === "stars" && <span className="coin-stars">★★★★★</span>}
      {core === "rings" && <span className="coin-rings"><i /><i /><i /></span>}
      {core === "arrow" && <span className="coin-arrow"><svg viewBox="0 0 40 40"><path d="M32 8 L10 30 M10 14 V30 H26" /></svg></span>}
      {core === "orb" && <span className="coin-orb" />}
      {(core === "star") && <span className="coin-core">✦</span>}
    </span>
  );
}

function ArrowNE() {
  return <svg className="arrow-ne" viewBox="0 0 40 40" aria-hidden="true"><path d="M7 33 L33 7 M13 7 H33 V27" /></svg>;
}

function RotatingMark({ type = "star" }: { type?: string }) {
  if (type === "code") return (
    <span className="overview-icon globe-icon" aria-hidden="true">
      <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" /><ellipse cx="50" cy="50" rx="18" ry="46" /><ellipse cx="50" cy="50" rx="34" ry="46" /><path d="M4 50 H96 M12 26 H88 M12 74 H88" /></svg>
    </span>
  );
  if (type === "rings") return (
    <span className="overview-icon rings-icon" aria-hidden="true">
      <svg viewBox="0 0 100 100"><path d="M68 18 A30 30 0 1 0 68 82" /><path d="M32 82 A30 30 0 1 1 32 18" /><path d="M18 50 H82" /></svg>
    </span>
  );
  const spikes = Array.from({ length: 36 }, (_, i) => {
    const a = (i / 36) * Math.PI * 2;
    const r = i % 2 ? 17 : 49;
    return `${50 + Math.cos(a) * r},${50 + Math.sin(a) * r}`;
  }).join(" ");
  return <span className="overview-icon star-icon" aria-hidden="true"><svg viewBox="0 0 100 100"><polygon points={spikes} /></svg></span>;
}

function InfoGrid({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return <div className="overview-grid"><div className="grid-left">{icon}</div><div className="grid-right">{children}</div></div>;
}

function Info({ caption, children }: { caption: string; children: ReactNode }) {
  return <div className="overview-info"><div className="overview-caption caption-offset rise"><h3>{caption}</h3></div>{children}</div>;
}

function Tags({ items }: { items: string[] }) {
  return <div className="overview-tags">{items.map((t) => <span className="overview-tag" key={t}>{t}</span>)}</div>;
}

function OffsetFigure({ children, tone }: { children: ReactNode; tone: "dark" | "light" }) {
  return (
    <div className="offset-wrap">
      <div className="offset-figure">
        <div className={`offset-bg bg-${tone}`} />
        <div className="offset-media">{children}</div>
      </div>
    </div>
  );
}

const CASES = [
  { name: "AI Automation & CRM Pipeline", service: "AI Automation & Workflows", scene: <PersonalScene /> },
  { name: "Mobile & Phone App Suite (iOS / Android)", service: "Mobile & Phone App Development", scene: <PurplePhoneScene /> },
  { name: "High-Converting Commerce & Web Platform", service: "Website & Web App Development", scene: <BlueShopScene /> },
  { name: "Custom Digital Work & Interactive Studio", service: "All-in-One Digital Work", scene: <DrawingScene /> },
];

const CARDS = [
  {
    type: "qa",
    title: ["AI", "Automation"],
    service: "AI Automation & Workflows",
    tags: ["AI Agents", "Workflows"],
    text: "Custom AI agents, automated customer support, CRM & lead pipelines, and smart workflow systems that cut manual work and scale operations 24/7.",
  },
  {
    type: "mobile",
    title: ["App & Phone", "Development"],
    service: "Mobile & Phone App Development",
    tags: ["iOS", "Android"],
    text: "Bespoke mobile & phone applications built for Apple iOS and Google Android using Swift, Kotlin, and React Native—fast, intuitive, and store-ready.",
  },
  {
    type: "frontend",
    title: ["Websites &", "Digital Work"],
    service: "Website & Web App Development",
    tags: ["Websites", "Digital Work"],
    text: "High-converting websites, SaaS platforms, e-commerce stores, UI/UX, and every type of digital work crafted with React, Next.js, and modern motion.",
  },
  {
    type: "backend",
    title: ["Business", "Growth"],
    service: "Business Growth & Scaling",
    tags: ["Growth", "Architecture"],
    text: "Full-funnel conversion strategy, technical SEO, analytics, backend APIs, and scalable infrastructure built to turn traffic into compounding revenue.",
    inverse: true,
  },
];

function Postcard({ card, onSelect }: { card: typeof CARDS[number]; onSelect: (service: string) => void }) {
  const [open, setOpen] = useState(false);
  const timer = useRef<number>(0);
  const face = (back = false) => (
    <>
      {!back && <div className="postcard-bg"><PostcardScene type={card.type} /></div>}
      <div className="postcard-title">{card.title[0]}<br />{card.title[1]}</div>
      <div className="postcard-tags">{card.tags.map((t) => <span key={t}>{t}</span>)}</div>
      <div className="postcard-arrow"><ArrowRight /></div>
      {back && (
        <>
          <div className="postcard-text"><p>{card.text}</p></div>
          <button
            type="button"
            className="postcard-action"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(card.service);
            }}
          >
            Start project <ArrowUpRight size={16} />
          </button>
        </>
      )}
    </>
  );
  return (
    <article
      className={`postcard-item ${open ? "is-open" : ""} ${card.inverse ? "inverse" : ""}`}
      onMouseEnter={() => { if (matchMedia("(pointer:fine)").matches) { clearTimeout(timer.current); setOpen(true); } }}
      onMouseLeave={() => { if (matchMedia("(pointer:fine)").matches) timer.current = window.setTimeout(() => setOpen(false), 1000); }}
      onClick={() => { if (!matchMedia("(pointer:fine)").matches) setOpen(!open); }}
      tabIndex={0} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}
    >
      <div className="postcard-back">{face(true)}</div>
      <div className="postcard-front">{face()}</div>
    </article>
  );
}

const TECH_ICONS: Record<string, { path: string; title: string }> = {
  Swift: siSwift, Kotlin: siKotlin, React: siReact, Java: siOpenjdk,
  JS: siJavascript, "Node.js": siNodedotjs, HTML: siHtml5, Redis: siRedis,
};
function TechLogo({ name }: { name: string }) {
  if (!TECH_ICONS[name]) return <span className="tech-pill">{name}</span>;
  if (name === "Java") return <span className="tech-logo tech-java"><svg viewBox="0 0 48 56"><path d="M31 3c5 7-7 9-2 17M20 6c5 6-6 8-2 15M8 25h30l-3 19H12L8 25Zm30 3c7-1 8 10-1 11M7 50h34" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></svg><span>Java</span></span>;
  if (name === "Redis") return <span className="tech-logo tech-redis"><svg viewBox="0 0 56 48"><g fill="#fff"><path d="M28 2 54 13 28 24 2 13Z"/><path d="M2 20 28 31 54 20 54 27 28 38 2 27Z" opacity=".82"/><path d="M2 34 28 45 54 34 54 41 28 52 2 41Z" opacity=".62" transform="translate(0 -5)"/></g></svg><span>redis</span></span>;
  const icon = TECH_ICONS[name];
  const iconOnly = name === "React" || name === "JS" || name === "HTML";
  const label = name === "Node.js" ? "" : name === "Redis" ? "redis" : name;
  return (
    <span className={`tech-logo tech-${name.toLowerCase().replace(".", "")}`} aria-label={name}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon.path} /></svg>
      {!iconOnly && label && <span>{label}</span>}
      {name === "Node.js" && <span className="node-word">node<i>JS</i></span>}
    </span>
  );
}

export function App() {
  const [loaded, setLoaded] = useState(false);
  const [menu, setMenu] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [selectedService, setSelectedService] = useState("AI Automation & Workflows");
  const [sent, setSent] = useState(false);
  const [glitch, setGlitch] = useState(false);
  const [workFilter, setWorkFilter] = useState<"All" | PortfolioWebsite["category"]>("All");
  const [activeCase, setActiveCase] = useState<PortfolioWebsite | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const openDrawer = (service?: string) => {
    if (service) setSelectedService(service);
    setSent(false);
    setDrawer(true);
  };

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;
    let boost = 0;
    lenis.on("scroll", (e: Lenis) => {
      boost = Math.max(-900, Math.min(900, e.velocity * 22));
      pushThreeScrollVelocity(e.velocity);
      ScrollTrigger.update();
    });
    /* GSAP ticker provides seconds; Lenis expects milliseconds */
    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    lenis.stop();

    const mainEl = document.querySelector("main");
    let resizeTimer = 0;
    const ro = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      }, 200);
    });
    if (mainEl) ro.observe(mainEl);

    const ctx = gsap.context(() => {
      /* Loader → hero */
      const counter = { v: 0 };
      const intro = gsap.timeline({ paused: true });
      intro.fromTo(".hero-word", { y: "110%" }, { y: 0, duration: 1.4, stagger: .2, ease: "expo.out" }, 0)
        .fromTo(".cta-intro", { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 1.2, ease: "expo.out" }, .15)
        .fromTo(".hero-figure-media", { y: "30%", opacity: 0 }, { y: 0, opacity: 1, duration: 1.5, ease: "expo.out" }, .45)
        .fromTo(".intro-detail", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, stagger: .15, ease: "expo.out" }, .45)
        .fromTo(".logo span", { scale: 0 }, { scale: 1, duration: .35, stagger: .04 }, 0)
        .fromTo(".menu-word,.menu-toggle", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .08, clearProps: "opacity" }, 0);
      const load = gsap.timeline();
      load.fromTo(".loader-word>span,.loader-percent>span", { y: "105%" }, { y: 0, duration: .75, stagger: .08, ease: "expo.out" }, .02)
        .to(counter, { v: 100, duration: .75, ease: "power2.inOut", onUpdate: () => { const el = document.querySelector(".loader-percent>span"); if (el) el.textContent = `${Math.floor(counter.v)}%`; } }, .05)
        .to(".loader-word.-v1", { x: "4%", duration: .65, ease: "expo.out" }, .25)
        .to(".loader-word.-v2", { x: "18%", duration: .65, ease: "expo.out" }, .25)
        .to(".loader-word>span,.loader-percent>span", { y: "-105%", duration: .6, stagger: .04, ease: "expo.inOut" }, .8)
        .to(".loader-fill", { opacity: 0, duration: .35 }, 1.05)
        .set(".loader", { pointerEvents: "none" }, 1.05)
        .add(() => {
          intro.play();
          setLoaded(true);
          ScrollTrigger.refresh();
        }, 1.08)
        .set(".loader", { display: "none" }, 1.45);

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.timeline({ scrollTrigger: { trigger: ".intro", start: "top top", end: "50% top", scrub: true } })
          .fromTo(".hero-figure", { y: "0%", maxWidth: "48.1rem" }, { y: "40%", maxWidth: "100%", duration: 1, ease: "power1.out" }, 0)
          .to(".intro-details", { opacity: 0, duration: .15, ease: "none" }, 0);
      });

      gsap.utils.toArray<HTMLElement>("[data-lines]").forEach((h) => {
        gsap.fromTo(h.querySelectorAll(".mask-line>span"), { y: "112%" }, {
          y: 0, duration: 1.0, stagger: .09, ease: "expo.out",
          scrollTrigger: { trigger: h, start: "top 92%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>(".rise").forEach((el) => {
        gsap.fromTo(el, { y: 45, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>(".elastic-divider").forEach((el) => {
        gsap.fromTo(el, { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 95%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>(".overview-tags").forEach((el) => {
        gsap.fromTo(el.children, { scale: .6, opacity: 0 }, { scale: 1, opacity: 1, duration: .8, stagger: .06, ease: "back.out(2)", scrollTrigger: { trigger: el, start: "top 92%", once: true } });
      });

      /* Overview figure: stretch, then shrink and follow cursor smoothly without forced reflow */
      mm.add("(min-width: 768px) and (pointer:fine)", () => {
        let mx = innerWidth / 2, my = innerHeight / 2;
        const followers: Array<() => void> = [];
        const onMouse = (e: globalThis.MouseEvent) => {
          mx = e.clientX;
          my = e.clientY;
          followers.forEach((fn) => fn());
        };
        window.addEventListener("mousemove", onMouse, { passive: true });
        gsap.utils.toArray<HTMLElement>(".has-offset").forEach((section) => {
          const wrap = section.querySelector<HTMLElement>(".offset-wrap")!;
          const figure = section.querySelector<HTMLElement>(".offset-figure")!;
          const bg = section.querySelector<HTMLElement>(".offset-bg")!;
          gsap.fromTo(bg, { width: () => figure.offsetHeight }, { width: () => figure.offsetWidth, duration: 2.0, ease: "expo.out", clearProps: "width", scrollTrigger: { trigger: figure, start: "top 88%", once: true } });
          const qFigX = gsap.quickTo(figure, "x", { duration: .8, ease: "power3.out" });
          const qFigY = gsap.quickTo(figure, "y", { duration: .8, ease: "power3.out" });
          let active = false;
          const follow = () => {
            if (!active) return;
            const r = wrap.getBoundingClientRect();
            qFigX(mx - r.left - figure.offsetWidth / 2);
            qFigY(my - r.top - figure.offsetHeight / 2 - 90);
          };
          followers.push(follow);
          ScrollTrigger.create({
            trigger: wrap, start: "top 18%", endTrigger: section, end: "bottom top", pin: true, pinSpacing: false,
            onUpdate: () => follow(),
            onToggle: (self) => {
              active = self.isActive;
              figure.classList.toggle("is-offsetted", active);
              if (active) follow();
              else {
                qFigX(0);
                qFigY(0);
              }
            },
          });
        });
        return () => window.removeEventListener("mousemove", onMouse);
      });

      gsap.fromTo(".brand-bg", { yPercent: -3, scale: 1.04 }, { yPercent: 3, scale: 1.0, ease: "none", scrollTrigger: { trigger: ".brand-section", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.to(".greeting-shadows", { xPercent: -38, ease: "none", scrollTrigger: { trigger: ".greeting", start: "top bottom", end: "bottom top", scrub: 1.5 } });
      gsap.utils.toArray<HTMLElement>(".showcase-item").forEach((item) => {
        gsap.fromTo(item.querySelector(".showcase-bg"), { yPercent: -10 }, { yPercent: 10, ease: "none", scrollTrigger: { trigger: item, start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>(".achievement-item").forEach((item) => {
        const bg = item.querySelector(".achievement-bg");
        const tl = gsap.timeline({ scrollTrigger: { trigger: item, start: "top 90%", once: true } });
        if (innerWidth >= 768) tl.fromTo(bg, { width: () => item.offsetHeight }, { width: () => item.offsetWidth, duration: 2.0, ease: "expo.out", clearProps: "width" }, 0);
        tl.fromTo(item.querySelectorAll(".achievement-title,.achievement-text"), { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.0, stagger: .12, ease: "expo.out" }, .25);
      });
      gsap.utils.toArray<HTMLElement>(".social-row").forEach((row) => {
        gsap.fromTo(row, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.5, ease: "expo.out", scrollTrigger: { trigger: row, start: "top 94%", once: true } });
      });

      /* Scroll-reactive infinite reels with cached widths (no per-frame reflow) */
      const reels = gsap.utils.toArray<HTMLElement>("[data-reel]").map((track) => ({
        track,
        half: track.scrollWidth / 2,
        x: 0,
        speed: Number(track.dataset.reel || 50),
        dir: track.dataset.reverse ? 1 : -1,
      }));
      const reelRo = new ResizeObserver(() => {
        reels.forEach((r) => { r.half = r.track.scrollWidth / 2; });
      });
      reels.forEach((r) => reelRo.observe(r.track));
      let last = performance.now();
      const tick = () => {
        const now = performance.now(); const dt = Math.min(.05, (now - last) / 1000); last = now;
        boost *= .94;
        reels.forEach((r) => {
          if (!r.half) return;
          r.x += r.dir * (r.speed + Math.abs(boost) * .35) * dt + boost * dt * .18;
          r.x = ((r.x % r.half) + r.half) % r.half;
          r.track.style.transform = `translate3d(${-r.x}px,0,0)`;
        });
      };
      gsap.ticker.add(tick);
      return () => {
        reelRo.disconnect();
        gsap.ticker.remove(tick);
      };
    });

    /* Small exclusion cursor */
    const cursor = document.querySelector<HTMLElement>(".cursor")!;
    const qx = gsap.quickTo(cursor, "x", { duration: .25, ease: "power3" });
    const qy = gsap.quickTo(cursor, "y", { duration: .25, ease: "power3" });
    const move = (e: globalThis.MouseEvent) => { qx(e.clientX); qy(e.clientY); cursor.classList.add("visible"); };
    const over = (e: globalThis.MouseEvent) => {
      const t = e.target as HTMLElement;
      cursor.classList.toggle("cursor-menu", Boolean(t.closest(".menu-toggle")));
      cursor.classList.toggle("cursor-pointer", Boolean(t.closest("a,button,.postcard-item,[tabindex]")) && !t.closest(".menu-toggle"));
    };
    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      clearTimeout(resizeTimer);
      ro.disconnect();
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!loaded || menu || drawer || activeCase) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [loaded, menu, drawer, activeCase]);

  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 60);
    return () => window.clearTimeout(id);
  }, [workFilter]);

  const filteredWebsites = workFilter === "All"
    ? PORTFOLIO_WEBSITES
    : PORTFOLIO_WEBSITES.filter((item) => item.category === workFilter);

  const go = (id: string) => {
    setMenu(false);
    setTimeout(() => {
      lenisRef.current?.start();
      lenisRef.current?.scrollTo(id, { duration: 1.35, force: true });
    }, 60);
  };
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); };

  return (
    <div id="top" className={menu ? "menu-is-open" : ""}>
      <div className="cursor" aria-hidden="true" />

      <div className="loader" aria-label="Loading Webtech Digital Studio">
        <div className="loader-fill" />
        <div className="loader-box">
          <div className="loader-word -v1"><span>We</span></div>
          <div className="loader-word -v2"><span>power</span></div>
          <div className="loader-word -v3"><span>digital</span></div>
          <div className="loader-word -v4"><span>growth<i className="blink">_</i></span></div>
          <div className="loader-percent"><span>0%</span></div>
        </div>
      </div>

      <header>
        <div className={`menu-backdrop ${menu ? "show" : ""}`} onClick={() => setMenu(false)} />
        <Logo onNavigate={() => go("#top")} /><Logo clone onNavigate={() => go("#top")} />
        <nav className="top-nav" aria-label="Primary navigation">
          {[
            ["About Us", "#about"],
            ["Projects", "#projects"],
            ["Websites", "#work"],
            ["Services", "#services"],
            ["Process", "#process"],
          ].map(([label, id]) => (
            <button key={label} type="button" onClick={() => go(id)}>{label}</button>
          ))}
        </nav>
        <div className="menu-word">menu</div>
        <button className={`menu-toggle ${menu ? "active" : ""}`} onClick={() => setMenu(!menu)} aria-label="Toggle menu" aria-expanded={menu}><span /><span /></button>
        <nav className={`menu-panel ${menu ? "show" : ""}`} data-lenis-prevent aria-hidden={!menu}>
          <div className="menu-top">
            <div className="menu-grid">
              <div className="menu-social-col">
                <div className="menu-caption">Social media</div>
                {SOCIALS.map((s) => <div className="menu-social" key={s}><a className="roll-link" href="#contact" onClick={(e) => { e.preventDefault(); go("#contact"); }}><span data-text={s}>{s}</span></a></div>)}
              </div>
              <div>
                <div className="menu-caption">Menu</div>
                {[
                  ["About Us", "#about"],
                  ["Projects Showcase", "#projects"],
                  ["Websites Built", "#work"],
                  ["AI & Services", "#services"],
                  ["Our Process", "#process"],
                  ["Contact", "#contact"],
                ].map(([label, id]) => (
                  <div className="menu-nav" key={label}><button className="roll-link" onClick={() => go(id)}><span data-text={label}>{label}</span></button></div>
                ))}
              </div>
            </div>
          </div>
          <div className="menu-bottom">
            <div className="menu-caption small">Get in touch</div>
            <div className="menu-links"><a href={`mailto:${EMAIL}`}>{EMAIL}</a><button onClick={() => { setMenu(false); openDrawer("AI Automation & Workflows"); }}>Start a project</button></div>
          </div>
        </nav>
      </header>

      <button className="intouch" onClick={() => openDrawer()} aria-label="Get in touch with Webtech Digital Studio">
        <span className="intouch-outline">
          <svg viewBox="0 0 100 100"><defs><path id="touchpath" d="M50,50 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" /></defs><text><textPath href="#touchpath">webtech · contact · grow · </textPath></text></svg>
        </span>
        <span className="intouch-avatar"><Avatar /></span>
      </button>

      <main>
        <section className="intro">
          <div className="intro-body">
            <div className="container-sm">
              <h1>
                <span className="intro-line"><em><span className="hero-word">We</span></em><Cta className="cta-intro cta-lime" onClick={() => openDrawer("AI Automation & Workflows")}>build</Cta></span>
                <span className="intro-line"><em><span className="hero-word">AI, apps &amp;</span></em></span>
                <span className="intro-line"><em><span className="hero-word"><i className="blink">_</i>growth</span></em></span>
              </h1>
            </div>
            <div className="intro-details"><span className="intro-detail">Webtech Digital Studio · AI · Apps · Web</span><span className="intro-detail">(Scroll)</span></div>
          </div>
          <div className="intro-bottom"><div className="hero-figure"><div className="hero-figure-media"><HeroVideoScene /></div></div></div>
        </section>

        <section className="focused">
          <div className="container-sm">
            <p className="focused-text rise">Webtech Digital Studio engineers AI automation, custom phone &amp; mobile apps, high-converting websites, and all types of digital work built for measurable business growth.</p>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="container-sm">
            <span className="section-eyebrow"><i /> About Us</span>
            <div className="about-top">
              <h2 className="about-heading" data-lines>
                <Mask>Digital <em>craft</em></Mask>
                <Mask>for real growth</Mask>
              </h2>
              <div>
                <p className="about-lead rise">Webtech Digital Studio is a full-cycle AI automation, phone app, and web engineering team. We design, automate, and scale digital products built for measurable ROI.</p>
                <div className="about-actions">
                  <Cta className="cta-sm" onClick={() => go("#work")}>See websites built</Cta>
                  <Cta className="cta-sm" onClick={() => openDrawer("All-in-One Digital Work")}>Work with us</Cta>
                </div>
              </div>
            </div>
            <div className="about-grid">
              {ABOUT_PILLARS.map((pillar) => (
                <article className="about-card" key={pillar.num}>
                  <div>
                    <div className="about-card-head">
                      <span>{pillar.num}</span>
                      <span>{pillar.tag}</span>
                    </div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.desc}</p>
                  </div>
                  <div className="about-card-stat">
                    <span>{pillar.stat}</span>
                    <ArrowUpRight size={18} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="overview creative" id="creative">
          <div className="overview-content content-creative">
            <Reel className="creative-reel" speed={55} reverse>
              {Array.from({ length: 2 }).map((_, i) => (
                <div className="creative-reel-item" key={i}>
                  <div className="creative-reel-figure"><LimeLiquidScene /></div>
                  <div className="huge-title">Digital<br /><em>work</em></div>
                </div>
              ))}
            </Reel>
            <div className="container-sm">
              <Divider />
              <InfoGrid icon={<RotatingMark />}>
                <Info caption="All digital work"><div className="overview-text rise"><p>From AI automation and custom software to UI/UX design and interactive platforms, we execute any type of digital work engineered to boost productivity and business growth.</p></div></Info>
                <Info caption="Core capabilities"><Tags items={["AI Automation", "Mobile & Phone Apps", "Websites & SaaS", "UI/UX Design", "Digital Marketing", "Business Growth"]} /></Info>
              </InfoGrid>
            </div>
          </div>
        </section>

        <section className="overview inverse has-offset">
          <div className="overview-content container-sm">
            <h2 className="overview-header" data-lines><Mask><em>AI &amp; App</em></Mask><Mask>Systems<span className="blink">_</span></Mask></h2>
            <OffsetFigure tone="dark"><TorusScene /></OffsetFigure>
            <div className="overview-after">
              <Divider />
              <InfoGrid icon={<RotatingMark type="code" />}>
                <Info caption="AI Automation & Apps"><div className="overview-text rise"><p>Combining intelligent AI automation with native iOS &amp; Android phone apps and fast web architecture, we remove manual bottlenecks and turn ideas into scalable products.</p></div></Info>
                <Info caption="Solutions"><Tags items={["AI Agents", "Workflow Automation", "Phone Apps", "Custom Websites", "E-commerce", "CRM Pipelines", "FinTech", "SaaS"]} /></Info>
              </InfoGrid>
            </div>
          </div>
        </section>

        <section className="overview brand-section">
          <BrandBlobs />
          <div className="overview-content container-sm">
            <h2 className="overview-header" data-lines><Mask>Brand &amp;</Mask><Mask><em>growth</em></Mask></h2>
            <Divider />
            <InfoGrid icon={<RotatingMark type="rings" />}>
              <Info caption="Business Growth"><div className="overview-text rise"><p>Great digital products do more than look sharp—they convert. Webtech Digital Studio pairs memorable brand identity with conversion funnels, SEO, and growth systems that drive revenue.</p></div></Info>
            </InfoGrid>
            <div className="brand-spacer" />
          </div>
        </section>

        <section className="overview has-offset">
          <div className="overview-content container-sm">
            <h2 className="overview-header" data-lines><Mask><em>Full</em></Mask><Mask>execution</Mask></h2>
            <OffsetFigure tone="light"><SphereClusterScene /></OffsetFigure>
            <div className="overview-after">
              <Divider />
              <div className="overview-caption rise"><h3>End-to-end digital work</h3></div>
              <div className="overview-grid equal">
                <div className="grid-left"><div className="overview-text rise"><p>Whether you need an AI-powered workflow, a flagship mobile phone app, a high-speed website, or complete digital transformation, our specialists work as one unified growth team.</p></div><RotatingMark /></div>
                <div className="grid-right"><Tags items={["AI Automation", "iOS & Android Apps", "Website Development", "UI & UX Design", "Brand Identity", "SEO & Funnels", "API Integrations", "Growth Analytics"]} /></div>
              </div>
            </div>
          </div>
        </section>

        <section className="greeting">
          <div className="greeting-shadows"><span /><span /><span /><span /></div>
          <div className="greeting-content container-sm">
            <h2 data-lines>{["Webtech", "builds AI,", "apps, web", "& digital", "growth"].map((l) => <Mask key={l}>{l}</Mask>)}</h2>
            <p className="greeting-text rise">Webtech Digital Studio turns complex workflows into automated AI pipelines, flagship phone apps, and high-converting websites built for real business growth.</p>
          </div>
        </section>

        <section className="showcase" id="projects">
          <div className="showcase-content">
            <div className="container-sm">
              <h2 className="showcase-header" data-lines>
                <Mask><em>Co<Coin small text="AI · APPS · WEB · GROWTH · " core="stars" />lest</em></Mask>
                <Mask><span className="header-capsule"><HeartScene /></span> projects</Mask>
              </h2>
            </div>
            <div className="showcase-items">
              {CASES.map((c, i) => (
                <a className="showcase-item" href="#contact" key={c.name} aria-label={c.name} onClick={(e) => { e.preventDefault(); openDrawer(c.service); }}>
                  <div className="showcase-bg">{c.scene}</div>
                  <Reel className="case-reel" speed={65} reverse={i % 2 === 1}>
                    {Array.from({ length: 2 }).map((_, j) => <span className="case-reel-item" key={j}>{c.name} <Coin core="arrow" /></span>)}
                  </Reel>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="container-sm">
            <span className="section-eyebrow light"><i /> Projects &amp; Websites</span>
            <div className="work-head">
              <h2 className="work-title" data-lines>
                <Mask>Selected <em>websites</em></Mask>
                <Mask>&amp; digital work</Mask>
              </h2>
              <p className="work-sub rise">Explore the live websites, SaaS platforms, AI automation portals, and phone app suites engineered by Webtech Digital Studio.</p>
            </div>
            <div className="work-filters" role="tablist" aria-label="Filter projects by discipline">
              {(["All", "Websites", "AI Automation", "Mobile Apps", "Digital Work"] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={workFilter === cat}
                  className={`work-filter ${workFilter === cat ? "is-active" : ""}`}
                  onClick={() => setWorkFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="work-grid">
              {filteredWebsites.map((site) => (
                <article className="work-card" key={site.id}>
                  <div className="work-browser" style={{ background: `radial-gradient(circle at 80% 10%, ${site.accent}22, transparent 58%), ${site.surface}` }}>
                    <div className="work-browser-bar">
                      <span className="work-dots"><i /><i /><i /></span>
                      <span className="work-domain">{site.domain}</span>
                    </div>
                    <div className="work-preview">
                      <span className="work-preview-badge" style={{ background: site.accent }}>{site.category}</span>
                      <div className="work-preview-wire">
                        <div className="work-preview-block">
                          <span style={{ background: site.accent }} />
                          <span />
                          <span />
                        </div>
                        <div className="work-preview-kpi">
                          <strong style={{ color: site.accent }}>{site.metrics[0].value}</strong>
                          <small>{site.metrics[0].label}</small>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="work-body">
                    <div>
                      <div className="work-meta">
                        <span>{site.client}</span>
                        <span>{site.stack[0]} · {site.stack[1]}</span>
                      </div>
                      <h3>{site.title}</h3>
                      <p>{site.summary}</p>
                    </div>
                    <div className="work-tags">
                      {site.deliverables.slice(0, 3).map((d) => <span key={d}>{d}</span>)}
                    </div>
                    <div className="work-foot">
                      <button type="button" className="work-btn" onClick={() => setActiveCase(site)}>
                        Case details <ArrowUpRight size={17} />
                      </button>
                      <button type="button" className="work-btn-sec" onClick={() => openDrawer(site.service)}>
                        Request similar
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="brandreel" id="stack">
          <div className="brandreel-content">
            <div className="container-sm">
              <div className="brandreel-grid">
                <div className="brandreel-figure"><span className="big-code-coin">&lt;/&gt;</span></div>
                <p className="brandreel-text rise"><em>Webtech speaks</em> AI Automation, Mobile Apps, Web &amp; Growth. Everything your business needs!</p>
              </div>
              <Divider />
            </div>
            <div className="brandreels">
              <Reel speed={48}>{["AI Automation", "Phone Apps", "Swift", "Kotlin", "React", "Java"].map((n) => <span className="tech-item" key={n}><TechLogo name={n} /></span>)}</Reel>
              <Reel speed={48} reverse>{["Websites", "Business Growth", "JS", "Node.js", "HTML", "Redis"].map((n) => <span className="tech-item" key={n}><TechLogo name={n} /></span>)}</Reel>
            </div>
          </div>
        </section>

        <section className="postcards" id="services">
          <div className="postcard-items">{CARDS.map((c) => <Postcard key={c.title[0]} card={c} onSelect={(service) => openDrawer(service)} />)}</div>
        </section>

        <section className="process-section" id="process">
          <div className="container-sm">
            <span className="section-eyebrow"><i /> How We Deliver</span>
            <div className="process-head">
              <h2 className="about-heading" data-lines>
                <Mask>Build <em>system</em></Mask>
                <Mask>&amp; execution</Mask>
              </h2>
              <p className="about-lead rise">Structured weekly execution cards from AI discovery and Figma prototyping through high-speed launch and growth.</p>
            </div>
            <div className="process-grid">
              {PROCESS_CARDS.map((step) => (
                <article className="process-card" key={step.step}>
                  <div>
                    <div className="process-card-top">
                      <span className="process-step">{step.step}</span>
                      <span className="process-time">{step.timeline}</span>
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.summary}</p>
                  </div>
                  <ul className="process-list">
                    {step.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="achievement">
          <div className="achievement-content">
            <p className="achievement-intro rise">From AI strategy <span>and product design</span> <em><span>to launch</span> and business growth</em></p>
            <div className="achievement-items">
              {[
                ["lime", "$150M+", "We help startups and businesses validate ideas fast, automate workflows with AI, and scale products past $150M+ in combined impact"],
                ["crystal", "300+", "Webtech Digital Studio has delivered 300+ phone apps, websites, AI automations, and custom digital work across global industries"],
                ["tubes", "100K+", "Over 100K+ active users rely on the mobile apps, web platforms, and automated digital systems built by our team"],
              ].map(([type, title, text]) => (
                <article className={`achievement-item ach-${type}`} key={title}>
                  <div className="achievement-bg"><div className="achievement-figure"><AchievementScene type={type} /></div></div>
                  <div className="achievement-info"><div className="achievement-title">{title}</div><div className="achievement-text"><p>{text}</p></div></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="overview gray" id="philosophy">
          <div className="overview-content container-sm">
            <h2 className="overview-header" data-lines><Mask><em>Webtech</em></Mask><Mask>Philos<Coin text="AI · APPS · WEB · GROWTH · " core="orb" />phy</Mask></h2>
            <Divider />
            <InfoGrid icon={<RotatingMark />}>
              <Info caption="Webtech Digital Studio">
                <div className="overview-text rise">
                  <p>At Webtech Digital Studio, AI engineers, app developers, web architects, and growth strategists work as one unit. We don't ship templates—we build custom software, phone apps, websites, and automation systems tailored to how your business wins.</p>
                  <p>Every piece of digital work we craft is engineered around speed, conversion, and measurable business growth—turning technology into your sharpest competitive edge.</p>
                </div>
              </Info>
            </InfoGrid>
          </div>
        </section>

        <section className="outro" id="contact">
          <div className="outro-content">
            <div className="container-sm">
              <h2 className="outro-header" data-lines><Mask><em>Foll</em><Coin core="rings" />w</Mask><Mask>Us</Mask></h2>
              <div className="overview-caption rise"><h3>Social Media and contacts</h3></div>
            </div>
            <div className="socials">
              {["Instagram", "LinkedIn", "Dribbble", "GitHub", "YouTube", "Behance", "Twitter"].map((s) => (
                <a className="social-row" href={`mailto:${EMAIL}?subject=${s}`} key={s}>
                  <span className="container-sm social-info"><span>{s}</span><ArrowNE /></span>
                  <span className="social-hover"><Reel speed={90}>{Array.from({ length: 4 }).map((_, i) => <span className="social-reel-item" key={i}>{s}<ArrowNE /></span>)}</Reel></span>
                </a>
              ))}
            </div>
            <div className="container-sm locations">
              <div className="location"><span>Main studio</span><p>901 N Pitt Street<br />Alexandria VA, 22314</p><Cta className="cta-md cta-inverse" href={`mailto:${EMAIL}`}>{EMAIL}</Cta></div>
              <div className="location"><span>Global desk</span><p>Na Perstyne<br />342/1, 11000 Prague</p><Cta className="cta-md cta-inverse" href="tel:+12025550194">{PHONE}</Cta></div>
            </div>
          </div>
        </section>

        <footer className={`site-footer ${glitch ? "is-glitching" : ""}`}>
          <FooterWaves />
          <div className="footer-content">
            <div className="footer-top container-sm">
              <h2 data-lines><Mask><em>Scale</em></Mask><Mask>with us?</Mask></h2>
              <div className="footer-action" onMouseEnter={() => setGlitch(true)} onMouseLeave={() => setGlitch(false)}>
                <Cta className="cta-xl cta-lime" onClick={() => openDrawer("Business Growth & Scaling")}>Let's talk</Cta>
              </div>
            </div>
            <div className="footer-bottom container-sm">
              <div className="footer-tags"><Cta className="cta-sm cta-inverse" href={`mailto:${EMAIL}`}>{EMAIL}</Cta><Cta className="cta-sm cta-inverse" href="tel:+12025550194">{PHONE}</Cta></div>
              <a className="privacy" href="#top" onClick={(e) => { e.preventDefault(); go("#top"); }}>Back to top</a>
              <span className="footer-brand">© Webtech Digital Studio</span>
            </div>
          </div>
        </footer>
      </main>

      <div className={`case-backdrop ${activeCase ? "show" : ""}`} onClick={() => setActiveCase(null)}>
        {activeCase && (
          <div className="case-modal" data-lenis-prevent role="dialog" aria-modal="true" aria-label={activeCase.title} onClick={(e) => e.stopPropagation()}>
            <button type="button" className="case-close" onClick={() => setActiveCase(null)} aria-label="Close case study"><X /></button>
            <span className="section-eyebrow light"><i /> {activeCase.category} · {activeCase.domain}</span>
            <h2>{activeCase.title}</h2>
            <p className="work-sub">{activeCase.summary}</p>
            <div className="case-metrics">
              {activeCase.metrics.map((m) => (
                <div className="case-metric" key={m.label}>
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>
            <div className="case-cols">
              <div>
                <h4>Deliverables</h4>
                <div className="work-tags">{activeCase.deliverables.map((d) => <span key={d}>{d}</span>)}</div>
              </div>
              <div>
                <h4>Tech Stack</h4>
                <div className="work-tags">{activeCase.stack.map((t) => <span key={t}>{t}</span>)}</div>
              </div>
            </div>
            <Cta
              className="cta-lime"
              onClick={() => {
                const svc = activeCase.service;
                setActiveCase(null);
                openDrawer(svc);
              }}
            >
              Build similar project
            </Cta>
          </div>
        )}
      </div>

      <div className={`drawer-backdrop ${drawer ? "show" : ""}`} onClick={() => setDrawer(false)} />
      <aside className={`project-drawer ${drawer ? "show" : ""}`} data-lenis-prevent aria-hidden={!drawer}>
        <button className="drawer-close" onClick={() => setDrawer(false)} aria-label="Close"><X /></button>
        {sent ? (
          <div className="sent"><span><Check /></span><h2>Thank you_</h2><p>Your brief is with Webtech Digital Studio. Our AI, app &amp; growth team will get back within one business day.</p><Cta onClick={() => { setSent(false); setDrawer(false); }}>Back to site</Cta></div>
        ) : (
          <form onSubmit={submit}>
            <p className="menu-caption">Webtech Digital Studio</p>
            <h2>Build<br /><em>with AI?</em></h2>
            <label>Your name<input required placeholder="Name" /></label>
            <label>Email<input required type="email" placeholder="name@company.com" /></label>
            <label>I'm interested in
              <div className="select-wrap">
                <select value={selectedService} onChange={(e) => setSelectedService(e.target.value)}>
                  <option>AI Automation &amp; Workflows</option>
                  <option>Mobile &amp; Phone App Development</option>
                  <option>Website &amp; Web App Development</option>
                  <option>All-in-One Digital Work</option>
                  <option>Business Growth &amp; Scaling</option>
                  <option>Brand Identity &amp; UI/UX</option>
                </select>
                <ChevronDown className="select-chevron" aria-hidden="true" />
              </div>
            </label>
            <label>About the project<textarea rows={4} placeholder="Goals, AI workflows, app or website scope, timeline…" /></label>
            <button className="send-button" type="submit">Send request <ArrowUpRight /></button>
          </form>
        )}
      </aside>
    </div>
  );
}

export default App;
