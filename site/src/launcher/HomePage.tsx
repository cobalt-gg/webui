import { useEffect, useState, type ReactNode } from "react";
import {
  Apple,
  ArrowRight,
  Check,
  Cloud,
  Gamepad2,
  Library,
  Monitor,
  Play,
  Settings,
  Sparkles,
  Users,
  X,
  Zap,
} from "lucide-react";
import {
  Accordion,
  Button,
  CobaltLogo,
  GrainGradientBackground,
  IconButton,
  Inline,
  NewsletterForm,
  PlatformAvailability,
  ProductWindow,
} from "@cobalt/ui";

const SHOTS = [
  {
    id: "library",
    label: "Library",
    icon: <Library size={14} />,
    src: "/examples/library.webp",
    alt: "cobalt Launcher library with games from every store",
  },
  {
    id: "game",
    label: "Game page",
    icon: <Play size={14} />,
    src: "/examples/game.webp",
    alt: "Game page with play controls and media",
  },
  {
    id: "settings",
    label: "Settings",
    icon: <Settings size={14} />,
    src: "/examples/settings.webp",
    alt: "Appearance and settings in cobalt",
  },
] as const;

const FEATURES = [
  {
    id: "library",
    title: "One library",
    copy: "Steam, Epic, GOG, Xbox and more — installed once, shown once. Collections and filters keep it tidy.",
    icon: <Library size={18} />,
    shot: "library",
  },
  {
    id: "clips",
    title: "Clip that",
    copy: "A quiet buffer of gameplay. Hit the hotkey and save up to 4K at 144 fps without leaving the match.",
    icon: <Zap size={18} />,
    shot: "game",
  },
  {
    id: "friends",
    title: "Friends, any store",
    copy: "See who’s online and what they’re playing. Messages stay end-to-end encrypted.",
    icon: <Users size={18} />,
    shot: "settings",
  },
  {
    id: "mods",
    title: "Mods in place",
    copy: "Install and manage mods next to the rest of your library. No digging through random folders.",
    icon: <Sparkles size={18} />,
    shot: "library",
  },
] as const;

const STORES = [
  "Steam",
  "Epic",
  "GOG",
  "Xbox",
  "Battle.net",
  "Ubisoft",
  "EA app",
  "itch.io",
  "Amazon",
  "Humble",
  "Riot",
  "Rockstar",
];

function ScrollReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`cl-reveal ${className}`}>{children}</div>;
}

export default function HomePage() {
  const [shot, setShot] = useState<(typeof SHOTS)[number]["id"]>("library");
  const [feature, setFeature] = useState<(typeof FEATURES)[number]["id"]>("library");
  const [navSolid, setNavSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [joined, setJoined] = useState(false);
  const [lightbox, setLightbox] = useState(false);

  const activeShot = SHOTS.find((s) => s.id === shot) ?? SHOTS[0];
  const featureShot = SHOTS.find((s) => s.id === (FEATURES.find((f) => f.id === feature)?.shot ?? "library")) ?? SHOTS[0];

  useEffect(() => {
    const onScroll = () => setNavSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  useEffect(() => {
    const nodes = document.querySelectorAll(".cl-reveal");
    if (typeof IntersectionObserver === "undefined") {
      nodes.forEach((n) => n.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("is-in");
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <div className="cl-page">
      <a className="cl-skip" href="#main">Skip to content</a>

      <header className={`cl-nav${navSolid ? " is-solid" : ""}`}>
        <a className="cl-nav-brand" href="#top" aria-label="cobalt home">
          <CobaltLogo variant="lockup" height={22} />
        </a>
        <nav className="cl-nav-links" aria-label="Primary">
          <a href="#inside">Product</a>
          <a href="#features">Features</a>
          <a href="#download">Download</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="cl-nav-actions">
          <a className="cl-nav-quiet" href="#/ui">UI kit</a>
          <Button size="sm" variant="primary" onClick={() => document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" })}>
            Join waitlist
          </Button>
          <button
            type="button"
            className={`cl-nav-burger${menuOpen ? " is-open" : ""}`}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="cl-mobile-menu" role="dialog" aria-label="Menu">
          <a href="#inside" onClick={() => setMenuOpen(false)}>Product</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#download" onClick={() => setMenuOpen(false)}>Download</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
          <a href="#/ui" onClick={() => setMenuOpen(false)}>UI kit</a>
        </div>
      )}

      <main id="main">
        {/* HERO */}
        <section className="cl-hero" id="top">
          <GrainGradientBackground
            preset="hero"
            className="cl-hero-wave"
            mask="fade-bottom"
            opacity={0.95}
          />
          <div className="cl-hero-veil" aria-hidden="true" />

          <div className="cl-hero-copy cl-reveal is-in">
            <CobaltLogo variant="lockup" height={36} className="cl-hero-brand" />
            <h1 className="cl-hero-title">All your games,<br />one launcher.</h1>
            <p className="cl-hero-lead">
              Steam, Epic, GOG and more in a single library — with mods, clips and friends.
            </p>
            <div className="cl-hero-cta">
              <Button
                variant="primary"
                size="lg"
                trailing={<ArrowRight size={16} />}
                onClick={() => document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" })}
              >
                Join closed preview
              </Button>
              <Button
                variant="ghost"
                size="lg"
                onClick={() => document.getElementById("inside")?.scrollIntoView({ behavior: "smooth" })}
              >
                Look inside
              </Button>
            </div>
            <PlatformAvailability
              className="cl-hero-platforms"
              platforms={[
                { platform: "windows", available: true },
                { platform: "mac", available: true },
                { platform: "linux", available: true },
              ]}
            />
          </div>

          <div className="cl-hero-stage cl-reveal is-in">
            <div className="cl-shot-tabs" role="tablist" aria-label="Screenshots">
              {SHOTS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={shot === s.id}
                  className={shot === s.id ? "is-active" : undefined}
                  onClick={() => setShot(s.id)}
                >
                  {s.icon}
                  {s.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="cl-hero-shot"
              onClick={() => setLightbox(true)}
              aria-label={`Enlarge ${activeShot.label} screenshot`}
            >
              <ProductWindow title={`cobalt — ${activeShot.label}`} platform="macos">
                <img key={activeShot.id} src={activeShot.src} alt={activeShot.alt} className="cl-shot-img" />
              </ProductWindow>
            </button>
            <p className="cl-hero-caption">Real screenshots of cobalt on Windows. Click to enlarge.</p>
          </div>
        </section>

        {/* STORES MARQUEE */}
        <section className="cl-stores" aria-label="Supported stores">
          <div className="cl-stores-track">
            {[...STORES, ...STORES].map((name, i) => (
              <span key={`${name}-${i}`} className="cl-store-chip">{name}</span>
            ))}
          </div>
        </section>

        {/* INSIDE */}
        <section className="cl-section" id="inside">
          <ScrollReveal className="cl-section-head cl-center">
            <p className="cl-eyebrow">Take a look inside</p>
            <h2 className="cl-h2">Built like software. Made for play.</h2>
            <p className="cl-lead">
              cobalt isn’t open to everyone yet — explore every screen here first, then join the waitlist.
            </p>
          </ScrollReveal>

          <ScrollReveal className="cl-inside-grid">
            {SHOTS.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`cl-inside-card${shot === s.id ? " is-active" : ""}`}
                onClick={() => {
                  setShot(s.id);
                  document.getElementById("top")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <img src={s.src} alt="" />
                <span>{s.label}</span>
              </button>
            ))}
          </ScrollReveal>
        </section>

        {/* FEATURES INTERACTIVE */}
        <section className="cl-section cl-features" id="features">
          <div className="cl-features-layout">
            <ScrollReveal className="cl-features-copy">
              <p className="cl-eyebrow">Features</p>
              <h2 className="cl-h2">One app instead of six.</h2>
              <p className="cl-lead">Pick a feature. Watch the product respond.</p>
              <div className="cl-feature-list" role="tablist" aria-label="Features">
                {FEATURES.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={feature === f.id}
                    className={`cl-feature-item${feature === f.id ? " is-active" : ""}`}
                    onClick={() => setFeature(f.id)}
                  >
                    <span className="cl-feature-icon">{f.icon}</span>
                    <span>
                      <strong>{f.title}</strong>
                      <span className="cl-feature-desc">{f.copy}</span>
                    </span>
                  </button>
                ))}
              </div>
            </ScrollReveal>
            <ScrollReveal className="cl-features-preview">
              <ProductWindow title={`cobalt — ${featureShot.label}`}>
                <img key={featureShot.id + feature} src={featureShot.src} alt={featureShot.alt} className="cl-shot-img" />
              </ProductWindow>
            </ScrollReveal>
          </div>
        </section>

        {/* COUCH / PLATFORMS */}
        <section className="cl-section cl-split" id="download">
          <ScrollReveal>
            <p className="cl-eyebrow">Platforms</p>
            <h2 className="cl-h2">Windows, macOS and Linux.</h2>
            <p className="cl-lead">
              Almost everything works everywhere. A few stores only exist on Windows or macOS — cobalt still finds what you have.
            </p>
            <div className="cl-download-row">
              <Button variant="primary" size="lg" leading={<Monitor size={16} />}>Windows</Button>
              <Button size="lg" leading={<Apple size={16} />}>macOS</Button>
              <Button size="lg" leading={<Gamepad2 size={16} />}>Linux</Button>
            </div>
            <p className="cl-fine">Closed preview builds ship when your spot opens.</p>
          </ScrollReveal>
          <ScrollReveal className="cl-couch">
            <div className="cl-couch-panel">
              <Cloud size={20} className="cl-couch-icon" />
              <h3>Couch Mode</h3>
              <p>Big text, controller-first navigation, and system controls without grabbing a mouse.</p>
              <ul>
                <li><Check size={14} /> Any controller</li>
                <li><Check size={14} /> Wi‑Fi, Bluetooth, volume</li>
                <li><Check size={14} /> Readable from the sofa</li>
              </ul>
            </div>
          </ScrollReveal>
        </section>

        {/* WAITLIST */}
        <section className="cl-waitlist" id="waitlist">
          <GrainGradientBackground preset="horizon" className="cl-waitlist-wave" mask="fade-top" opacity={0.7} />
          <ScrollReveal className="cl-waitlist-inner">
            <p className="cl-eyebrow">Closed preview</p>
            <h2 className="cl-h2">Get on the list.</h2>
            <p className="cl-lead">
              Make a cobalt ID and you’re on the waitlist. We’ll email you when your spot opens.
            </p>
            {joined ? (
              <p className="cl-joined" role="status">You’re on the list. Watch your inbox.</p>
            ) : (
              <NewsletterForm
                className="cl-waitlist-form"
                placeholder="you@email.com"
                submitLabel="Join waitlist"
                onSubscribe={async () => {
                  setJoined(true);
                }}
              />
            )}
          </ScrollReveal>
        </section>

        {/* FAQ */}
        <section className="cl-section" id="faq">
          <ScrollReveal className="cl-section-head">
            <p className="cl-eyebrow">FAQ</p>
            <h2 className="cl-h2">Questions</h2>
          </ScrollReveal>
          <ScrollReveal className="cl-faq">
            <Accordion
              items={[
                {
                  value: "preview",
                  title: "What is closed preview?",
                  content: "cobalt works, but there’s still some stuff to fix and add. We’re only letting a few people in at a time so we can actually listen.",
                },
                {
                  value: "get-in",
                  title: "How do I get in?",
                  content: "Join the waitlist above. Sign in with your cobalt ID and you’re on the list — we’ll email you once your spot opens.",
                },
                {
                  value: "replace",
                  title: "Does cobalt replace Steam or Epic?",
                  content: "Nope. Your games stay on the stores you bought them from. cobalt reads what you have and opens the actual store app when it needs to.",
                },
                {
                  value: "free",
                  title: "Is it free?",
                  content: "Anything cobalt does on your own computer is free and always will be. Paid plans will only cover extras that need our servers.",
                },
              ]}
            />
          </ScrollReveal>
        </section>
      </main>

      <footer className="cl-footer">
        <div className="cl-footer-top">
          <CobaltLogo variant="lockup" height={20} />
          <Inline gap={4} wrap>
            <a href="#features">Features</a>
            <a href="#download">Download</a>
            <a href="#faq">FAQ</a>
            <a href="#/ui">UI kit</a>
            <a href="mailto:support@cobaltlauncher.com">Support</a>
          </Inline>
        </div>
        <p className="cl-footer-fine">© cobalt · Always lowercase · Windows, macOS, Linux</p>
      </footer>

      {lightbox && (
        <div className="cl-lightbox" role="dialog" aria-modal="true" aria-label={activeShot.alt}>
          <button type="button" className="cl-lightbox-backdrop" aria-label="Close" onClick={() => setLightbox(false)} />
          <div className="cl-lightbox-frame">
            <IconButton aria-label="Close" className="cl-lightbox-close" icon={<X size={16} />} onClick={() => setLightbox(false)} />
            <img src={activeShot.src} alt={activeShot.alt} />
          </div>
        </div>
      )}
    </div>
  );
}
