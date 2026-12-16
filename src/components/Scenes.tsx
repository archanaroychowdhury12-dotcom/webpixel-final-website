import type { CSSProperties, ReactNode } from "react";
import {
  ArrowLeft, ArrowUpRight, Bell, Heart, Home, Moon, Play,
  Search, ShoppingBag, SlidersHorizontal, Star, User, Wallet,
} from "lucide-react";
import "./scenes.css";
import { ThreeCanvas } from "./ThreeScenes";

const IMG = {
  wine: "https://images.pexels.com/photos/7890617/pexels-photo-7890617.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=500",
  yellow: "https://images.pexels.com/photos/2081435/pexels-photo-2081435.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=500",
  fashion: "https://images.pexels.com/photos/2761043/pexels-photo-2761043.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=500",
  green: "https://images.pexels.com/photos/2761032/pexels-photo-2761032.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=500",
};

const bubbles = [
  [7, 22, 8], [16, 10, 4], [22, 74, 3.5], [31, 16, 2.5], [72, 11, 7],
  [84, 27, 4.5], [91, 65, 3.5], [78, 80, 6], [64, 88, 2.5], [42, 90, 3],
];

function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`status-bar ${dark ? "on-dark" : ""}`}>
      <span>9:41</span>
      <span className="status-icons"><i className="signal" /><i className="wifi" /><i className="battery" /></span>
    </div>
  );
}

function Phone({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`device-phone ${className}`}>
      <span className="phone-side" />
      <span className="phone-button b-a" /><span className="phone-button b-b" /><span className="phone-button b-c" />
      <div className="phone-notch"><i /></div>
      <div className="phone-screen">{children}<span className="screen-glare" /><span className="home-bar" /></div>
    </div>
  );
}

function VinoScreen({ filters = false }: { filters?: boolean }) {
  if (filters) return (
    <div className="app-screen vino-filters">
      <StatusBar />
      <div className="app-nav"><ArrowLeft /><b>Filters</b><span className="nav-avatar" /></div>
      <div className="filter-card mint"><Star /><b>Rating</b><span>4.5 and higher</span><i className="toggle on" /></div>
      <div className="filter-row"><span>In stock only</span><i className="toggle" /></div>
      <div className="filter-row"><span>Chosen by sommelier</span><i className="toggle on" /></div>
      <label>Sweetness</label><div className="range"><i style={{ width: "68%" }} /><b style={{ left: "68%" }} /></div>
      <label>Acidity</label><div className="range violet"><i style={{ width: "42%" }} /><b style={{ left: "42%" }} /></div>
      <div className="chip-row"><span>Red</span><span className="active">White</span><span>Rosé</span></div>
      <div className="show-button">Show 128 products</div>
    </div>
  );
  return (
    <div className="app-screen vino-screen">
      <StatusBar />
      <div className="app-nav"><ArrowLeft /><span className="phone-actions"><Search /><ShoppingBag /><i>2</i></span></div>
      <div className="wine-card">
        <img src={IMG.wine} alt="" />
        <span className="points">+20</span>
        <div className="play-dot"><Play fill="currentColor" /></div>
        <strong>Tasting<br />video</strong><small>James Laube · Sommelier</small>
      </div>
      <div className="phone-rating"><div><small>Audience rating</small><b>4.9</b><span>★★★★★</span></div><button>Rate</button></div>
      <div className="taste-row"><span>Structure</span><b>9/10</b></div>
      <div className="range blue"><i style={{ width: "82%" }} /><b style={{ left: "82%" }} /></div>
      <div className="phone-bottom-card"><small>Interesting about the taste</small><b>Read article</b><ArrowUpRight /></div>
    </div>
  );
}

function SleepScreen() {
  return (
    <div className="app-screen sleep-screen">
      <StatusBar dark />
      <div className="sleep-head"><Moon /><span>Your sleep</span><Bell /></div>
      <p>Now playing</p>
      <div className="sleep-card"><span className="moon-disc" /><b>Deep<br />forest</b><small>Sleep story · 24 min</small><div className="play-dot"><Play fill="currentColor" /></div></div>
      <div className="sleep-progress"><i /><span>07:12</span><span>24:00</span></div>
      <div className="sleep-actions"><span>−15</span><span className="main"><Play fill="currentColor" /></span><span>+15</span></div>
      <div className="tab-bar dark"><Home /><Moon /><User /></div>
    </div>
  );
}

function ShopScreen() {
  return (
    <div className="app-screen shop-screen">
      <StatusBar />
      <div className="app-nav"><ArrowLeft /><b>New in</b><SlidersHorizontal /></div>
      <div className="shop-grid">
        {[[IMG.yellow, "-22%", "$80.23"], [IMG.green, "Best price", "$64.10"], [IMG.fashion, "", "$92.00"], [IMG.yellow, "", "$71.50"]].map(([src, tag, price], i) => (
          <div className="product" key={i}><img src={src} alt="" /><Heart />{tag && <em>{tag}</em>}<b>{price}</b><small>★ 4.3</small></div>
        ))}
      </div>
      <div className="tab-bar"><Home /><Search /><Heart /><ShoppingBag /></div>
    </div>
  );
}

function VinoScene() {
  return (
    <div className="media-scene purple-scene" aria-hidden="true">
      <div className="purple-plane plane-a" /><div className="purple-plane plane-b" /><div className="purple-shade" />
      {bubbles.map(([x, y, s], i) => <span key={i} className="glass-bubble" style={{ left: `${x}%`, top: `${y}%`, width: `${s}rem`, height: `${s}rem`, animationDelay: `${i * -0.7}s` }} />)}
      <div className="hero-phone-shadow" />
      <Phone className="hero-phone"><VinoScreen /></Phone>
    </div>
  );
}

function DarkPhoneScene({ sleep = false }: { sleep?: boolean }) {
  return (
    <div className="media-scene dark-phone-scene" aria-hidden="true">
      <svg className="chrome-ribbons" viewBox="0 0 1200 700" preserveAspectRatio="none">
        <defs><linearGradient id="chrome" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#111" /><stop offset=".35" stopColor="#d8d2c8" /><stop offset=".55" stopColor="#2a2522" /><stop offset=".8" stopColor="#8d7f78" /><stop offset="1" stopColor="#050505" /></linearGradient></defs>
        <path d="M-80 620 C180 420 120 180 420 -40 L520 -40 C300 160 360 400 80 700 Z" fill="url(#chrome)" />
        <path d="M250 760 C500 520 900 650 1280 430 L1280 560 C920 760 560 650 360 780 Z" fill="url(#chrome)" opacity=".8" />
        <path d="M760 -60 C900 180 760 330 1080 500" fill="none" stroke="url(#chrome)" strokeWidth="90" />
      </svg>
      <Phone className="dark-phone">{sleep ? <SleepScreen /> : <VinoScreen filters />}</Phone>
    </div>
  );
}

export function PurplePhoneScene() {
  return <div className="media-scene montage montage-2"><div className="montage-layer"><VinoScene /></div><div className="montage-layer"><DarkPhoneScene /></div></div>;
}

export function HeroVideoScene() {
  return (
    <div className="media-scene montage montage-3">
      <div className="montage-layer"><VinoScene /></div>
      <div className="montage-layer"><DarkPhoneScene sleep /></div>
      <div className="montage-layer"><LaptopScene /></div>
    </div>
  );
}

function LaptopScene() {
  return (
    <div className="media-scene laptop-scene" aria-hidden="true">
      <div className="laptop">
        <div className="laptop-screen"><span>Make<br />it sing!</span><i /></div>
        <div className="laptop-base"><div className="keyboard">{Array.from({ length: 54 }).map((_, i) => <i key={i} />)}</div><span className="trackpad" /></div>
      </div>
    </div>
  );
}

export function LimeLiquidScene() {
  return <div className="media-scene lime-liquid" aria-hidden="true"><ThreeCanvas type="liquid" /></div>;
}

export function TorusScene() {
  return <div className="media-scene torus-scene" aria-hidden="true"><ThreeCanvas type="torus" /></div>;
}

export function SphereClusterScene({ tone = "mono" }: { tone?: "mono" | "lime" }) {
  return <div className={`media-scene cluster-scene cluster-${tone}`} aria-hidden="true"><ThreeCanvas type={tone === "lime" ? "cluster-lime" : "cluster-mono"} /></div>;
}

export function BrandBlobs() {
  return <div className="brand-bg" aria-hidden="true"><ThreeCanvas type="brand" /></div>;
}

export function HeartScene() {
  return <div className="media-scene heart-scene" aria-hidden="true"><ThreeCanvas type="heart" /></div>;
}

export function BlueShopScene() {
  return (
    <div className="media-scene montage montage-2">
      <div className="montage-layer">
        <div className="media-scene blue-scene" aria-hidden="true">
          <div className="blue-card card-back">web<br />tech<i /></div><div className="blue-platform" />
          <Phone className="flat-phone"><ShopScreen /></Phone>
          <div className="kiosk"><span><i /><i /><i /><i /></span></div><div className="blue-card card-front">pay</div>
        </div>
      </div>
      <div className="montage-layer">
        <div className="media-scene ui-panels" aria-hidden="true">
          <div className="ui-panel wallet-panel"><Wallet /><small>Total balance</small><b>1935.6</b><div><span>TOP UP</span><span>•••</span><span>◷</span></div><p>My accounts <ArrowUpRight /></p><p>Cards <ArrowUpRight /></p></div>
          <div className="ui-panel fashion-panel">{[IMG.yellow, IMG.green, IMG.fashion].map((src, i) => <div className="product" key={i}><img src={src} alt="" /><Heart /><b>${[80.23, 64.1, 92][i]}</b><small>★ 4.3</small></div>)}</div>
          <div className="ui-panel coins-panel"><span>¢</span><span>¢</span><span>¢</span><Wallet /></div>
        </div>
      </div>
    </div>
  );
}

export function DrawingScene() {
  return (
    <div className="media-scene montage montage-2">
      <div className="montage-layer"><div className="media-scene drawing-scene" aria-hidden="true"><div className="black-plinth" /><div className="tablet"><span className="tablet-camera" /><strong>Awesome<br />Drawing tools</strong><div className="tool-bar"><span>✎</span><span>◇</span><span>○</span><span>⌁</span><span>T</span></div></div></div></div>
      <div className="montage-layer"><div className="media-scene canvas-scene" aria-hidden="true"><div className="canvas-window"><div className="canvas-top"><i /><i /><i /><span>Untitled animation</span><b>Export</b></div><div className="canvas-tools">✎ ◇ ○ ⌁ T</div><svg viewBox="0 0 800 450"><path d="M120 360 C240 80 360 420 480 170 S650 90 720 300" fill="none" stroke="#e91e63" strokeWidth="14" strokeLinecap="round" /><circle cx="560" cy="150" r="72" fill="#e0fd60" /><path d="M180 120 L300 300 L80 320Z" fill="#5b7cff" /></svg><div className="timeline">{Array.from({ length: 12 }).map((_, i) => <i key={i} className={i === 6 ? "active" : ""} />)}</div></div></div></div>
    </div>
  );
}

function RecordScene() {
  return (
    <div className="media-scene record-scene" aria-hidden="true">
      <Phone className="record-phone">
        <div className="app-screen record-screen">
          <StatusBar dark />
          <span className="rec"><i /> REC 08:36</span>
          <h3>1.<br />Record<br />your video<br />template</h3>
          <div className="record-card"><div><b>Personalize</b><i /><i style={{ width: "68%" }} /><i style={{ width: "82%" }} /></div></div>
        </div>
      </Phone>
    </div>
  );
}

export function PersonalScene() {
  const pills = ["AI agents", "Automate", "Apps", "Web", "Scale", "Webtech", "Growth", "Mobile", "Build"];
  return <div className="media-scene montage montage-2"><div className="montage-layer"><div className="media-scene personal-scene" aria-hidden="true"><div className="personal-window"><div className="personal-top"><span>◎ Webtech</span><nav>AI Automation&nbsp;&nbsp; Apps&nbsp;&nbsp; Websites&nbsp;&nbsp; Growth</nav><b>BOOK A DEMO</b></div><div className="personal-copy"><b>2.</b><p><mark>Automate workflows</mark><br />&amp; scale<br />business growth</p></div><div className="pill-field">{pills.map((p, i) => <span key={p} style={{ "--i": i } as CSSProperties}>{p}</span>)}<div className="personal-panel"><div className="panel-head">● ● ●</div><p>Hey <b>Webtech</b>, your AI workflow is live</p><i /><i /><i /><span>Launch</span></div></div></div></div></div><div className="montage-layer"><RecordScene /></div></div>;
}

export function PostcardScene({ type }: { type: string }) {
  const threeType = (`post-${type}`) as "post-mobile" | "post-frontend" | "post-qa" | "post-backend";
  return <div className={`post-scene post-${type}`} aria-hidden="true"><ThreeCanvas type={threeType} /></div>;
}

export function AchievementScene({ type }: { type: string }) {
  if (type === "lime") return <SphereClusterScene tone="lime" />;
  return <div className={`media-scene ${type}-scene`} aria-hidden="true"><ThreeCanvas type={type === "crystal" ? "crystal" : "tubes"} /></div>;
}

export function FooterWaves() {
  return <div className="footer-waves" aria-hidden="true"><ThreeCanvas type="footer" /><span className="film-noise" /></div>;
}

export function Avatar() {
  return (
    <svg className="avatar-svg" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id="skin" cx="42%" cy="30%"><stop offset="0" stopColor="#f0cdb2" /><stop offset=".7" stopColor="#d9aa87" /><stop offset="1" stopColor="#b98261" /></radialGradient>
        <linearGradient id="beardGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#63402a" /><stop offset="1" stopColor="#2b180d" /></linearGradient>
      </defs>
      <circle cx="60" cy="60" r="60" fill="#191919" />
      <ellipse cx="34" cy="64" rx="7" ry="11" fill="#d9aa87" /><ellipse cx="86" cy="64" rx="7" ry="11" fill="#d9aa87" />
      <path d="M35 58 C35 28 46 18 60 18 C76 18 86 31 85 60 C85 88 75 104 60 104 C45 104 35 86 35 58Z" fill="url(#skin)" />
      <path d="M36 66 C40 92 48 106 60 106 C74 106 82 90 84 66 C76 76 70 72 60 73 C49 72 43 77 36 66Z" fill="url(#beardGrad)" />
      <path d="M43 50 Q50 46 55 49 M66 49 Q73 46 79 50" stroke="#4a2d1b" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <ellipse cx="49" cy="59" rx="4.5" ry="5.5" fill="#24150d" /><ellipse cx="72" cy="59" rx="4.5" ry="5.5" fill="#24150d" />
      <circle cx="50.5" cy="57" r="1.3" fill="#fff" /><circle cx="73.5" cy="57" r="1.3" fill="#fff" />
      <path d="M60 60 L57 72 Q60 75 64 72" stroke="#b98261" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="60" cy="84" rx="7" ry="3.5" fill="#c98f6d" />
      <path d="M48 78 Q60 73 72 78" stroke="#3a2112" strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  );
}
