import { StrictMode, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { ChevronDown, Moon, Sun } from "lucide-react";
import { Badge, CodeBlock, IconButton, Kbd, SearchInput, ShaderPlayground, Toaster, Tooltip } from "@cobalt/ui";
import { categories, registry, type ComponentDoc } from "@cobalt/ui/registry";
import "@cobalt/ui/styles.css";
import "./site.css";
import "./launcher/launcher.css";
import { previews, Logo } from "./previews";
import { FoundationsPage } from "./pages/foundations";
import { ResearchPage } from "./pages/research";
import { TemplatesPage } from "./pages/templates";
import HomePage from "./launcher/HomePage";

/** Previews that need the full content width. */
const WIDE = new Set([
  "Button", "Table", "AppShell", "SiteHeader", "SiteFooter", "GameHero", "GameCard", "Alert", "Banner", "Panel",
  "StatCard", "FeatureCard", "Carousel", "MediaGallery", "AchievementCard", "DownloadItem", "TitleBar", "Tabs",
  "Stepper", "OptionCard", "Accordion", "PageHeader", "SettingsRow", "SplitView", "Container", "Marquee",
  "GrainGradientBackground", "ShaderPlayground", "ProductWindow", "DeviceMockup", "ScreenshotFrame",
  "AnnouncementBanner", "TerminalDemo", "ProductShowcase", "ApiTable", "StatusTimeline", "InstallCommand",
  "HeroSection", "FeatureSection", "StatsSection", "TestimonialSection", "PricingSection", "ComparisonSection",
  "FAQSection", "CTASection", "DownloadSection", "AnnouncementSection", "EditorialSection", "EcosystemSection",
  "DocNavSection", "FooterMega", "ChangelogEntry", "MegaMenu",
]);

type UiView = "components" | "foundations" | "shader" | "sections" | "templates" | "research";

const NAV: { id: UiView; label: string }[] = [
  { id: "components", label: "Components" },
  { id: "foundations", label: "Foundations" },
  { id: "shader", label: "Shader" },
  { id: "sections", label: "Sections" },
  { id: "templates", label: "Templates" },
  { id: "research", label: "Research" },
];

const total = registry.length;
const newCount = registry.filter((d) => d.isNew).length;

type Route =
  | { kind: "home" }
  | { kind: "ui"; view: UiView; rest: string };

function parseHash(hash: string): Route {
  // Marketing section anchors (#features, #waitlist, #top) stay on the homepage.
  // Routed views always use the #/… form.
  if (!hash || hash === "#" || !hash.startsWith("#/")) return { kind: "home" };

  const raw = hash.slice(2).replace(/\/$/, "");
  if (!raw || raw === "home") return { kind: "home" };

  // UI kit lives under #/ui/...
  let path = raw;
  if (path === "ui" || path.startsWith("ui/")) {
    path = path === "ui" ? "components" : path.slice(3);
  }

  const [head, ...parts] = path.split("/");
  if (head === "foundations") return { kind: "ui", view: "foundations", rest: "" };
  if (head === "shader") return { kind: "ui", view: "shader", rest: "" };
  if (head === "sections") return { kind: "ui", view: "sections", rest: parts.join("/") };
  if (head === "templates") return { kind: "ui", view: "templates", rest: parts[0] || "launcher" };
  if (head === "research") return { kind: "ui", view: "research", rest: "" };
  if (head === "components") return { kind: "ui", view: "components", rest: parts.join("/") };
  // Legacy component deep links: #/button → UI kit
  if (head && NAV.every((n) => n.id !== head)) {
    return { kind: "ui", view: "components", rest: raw.startsWith("ui/") ? parts.join("/") || head : raw };
  }
  return { kind: "home" };
}

function useTheme() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    try {
      const saved = localStorage.getItem("cobalt-ui-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch {
      /* storage blocked */
    }
    return "dark";
  });
  useEffect(() => {
    document.documentElement.dataset.uiTheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0e0e0d" : "#f5f5f2");
    try {
      localStorage.setItem("cobalt-ui-theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme]);
  return [theme, setTheme] as const;
}

function matches(doc: ComponentDoc, q: string) {
  if (!q) return true;
  const hay = [doc.name, doc.category, doc.description, ...doc.tags].join(" ").toLowerCase();
  return q.toLowerCase().split(/\s+/).every((w) => hay.includes(w));
}

function ComponentCard({ doc, highlighted }: { doc: ComponentDoc; highlighted: boolean }) {
  const [open, setOpen] = useState(false);
  const Preview = previews[doc.name];
  return (
    <article id={doc.slug} className={`g-card${WIDE.has(doc.name) ? " is-wide" : ""}${highlighted ? " is-highlighted" : ""}`} aria-labelledby={`${doc.slug}-title`}>
      <header className="g-card-head">
        <div>
          <h3 id={`${doc.slug}-title`} className="g-card-title">
            <a href={`#/ui/components/${doc.slug}`}>{doc.name}</a>
            {doc.isNew && <Badge tone="accent">New</Badge>}
          </h3>
          <p className="g-card-desc">{doc.description}</p>
        </div>
      </header>
      <div className="g-preview">{Preview ? <Preview /> : <span className="ui-hint">No preview</span>}</div>
      <button type="button" className="g-code-toggle" aria-expanded={open} aria-controls={`${doc.slug}-code`} onClick={() => setOpen((o) => !o)}>
        <span>Code, props &amp; accessibility</span>
        <ChevronDown size={15} aria-hidden="true" />
      </button>
      {open && (
        <div id={`${doc.slug}-code`} className="g-code">
          <CodeBlock code={doc.example} language="tsx" title="Usage" />
          {doc.props.length > 0 && (
            <dl className="g-props">
              {doc.props.map((p) => (
                <div key={p.name}>
                  <dt className="ui-mono">{p.name}</dt>
                  <dd>{p.description}</dd>
                </div>
              ))}
            </dl>
          )}
          <p className="g-a11y"><strong>Accessibility.</strong> {doc.accessibility}</p>
        </div>
      )}
    </article>
  );
}

function ComponentsView({ focusSlug, categoryFilter }: { focusSlug: string; categoryFilter?: string[] }) {
  const [query, setQuery] = useState("");
  const search = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest?.("input, textarea, select, [contenteditable]");
      if (e.key === "/" && !typing) {
        e.preventDefault();
        search.current?.focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!focusSlug) return;
    const el = document.getElementById(focusSlug);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
  }, [focusSlug]);

  const source = useMemo(
    () => (categoryFilter ? registry.filter((d) => categoryFilter.includes(d.category)) : registry),
    [categoryFilter],
  );
  const filtered = useMemo(() => source.filter((d) => matches(d, query)), [source, query]);
  const cats = categoryFilter ?? [...categories];
  const grouped = cats.map((cat) => ({ cat, docs: filtered.filter((d) => d.category === cat) })).filter((g) => g.docs.length);

  return (
    <div className="g-layout">
      <nav className="g-index" aria-label="Component index">
        <div className="g-search g-index-search">
          <SearchInput
            ref={search}
            size="sm"
            placeholder={`Search ${source.length}`}
            aria-label="Search components"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onClear={() => setQuery("")}
            shortcut="/"
          />
        </div>
        {grouped.map(({ cat, docs }) => (
          <div key={cat} className="g-index-group">
            <a className="g-index-cat" href={`#/ui/components/${cat.toLowerCase()}`}>{cat}<span>{docs.length}</span></a>
            <ul>
              {docs.map((d) => (
                <li key={d.slug}>
                  <a href={`#/ui/components/${d.slug}`} aria-current={focusSlug === d.slug ? "location" : undefined}>
                    {d.name}
                    {d.isNew && <span className="g-dot" aria-label="new" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <main id="main" className="g-main">
        {!query && !categoryFilter && (
          <section className="g-hero">
            <p className="ui-eyebrow">@cobalt/ui · design system</p>
            <h1>Cobalt web UI</h1>
            <p className="g-lead">
              {total} React components across app chrome, marketing sections and brand shaders.
              {" "}{newCount} marked new. Press <Kbd>/</Kbd> to search.
            </p>
            <CodeBlock code="npm install github:cobalt-gg/webui" language="bash" title="Install" />
          </section>
        )}
        {!query && categoryFilter && (
          <section className="g-hero">
            <p className="ui-eyebrow">Sections</p>
            <h1>Reusable page sections</h1>
            <p className="g-lead">Complete marketing sections — heroes, features, pricing, downloads, footers — composed from Cobalt primitives.</p>
          </section>
        )}
        {query && (
          <p className="g-results" role="status">
            {filtered.length} {filtered.length === 1 ? "result" : "results"} for “{query}”
          </p>
        )}
        {grouped.map(({ cat, docs }) => (
          <section key={cat} id={cat.toLowerCase()} className="g-section" aria-labelledby={`${cat}-h`}>
            <h2 id={`${cat}-h`} className="g-section-title">
              {cat}
              <span>{docs.length}</span>
            </h2>
            <div className="g-grid">
              {docs.map((d) => <ComponentCard key={d.slug} doc={d} highlighted={focusSlug === d.slug} />)}
            </div>
          </section>
        ))}
        {filtered.length === 0 && (
          <div className="g-empty">
            <p>No components match “{query}”.</p>
            <p className="ui-hint">Try a shorter word, like “menu” or “hero”.</p>
          </div>
        )}
        <footer className="g-footer">
          <Logo small />
          <span>cobalt UI · Geist &amp; JetBrains Mono (SIL OFL) · Paper Grain Gradient</span>
        </footer>
      </main>
    </div>
  );
}

function UiKitApp({ view, rest, theme, setTheme }: {
  view: UiView;
  rest: string;
  theme: "dark" | "light";
  setTheme: (t: "dark" | "light") => void;
}) {
  return (
    <>
      <a className="g-skip" href="#main">Skip to content</a>
      <header className="g-header">
        <a className="g-brand" href="#/" aria-label="cobalt home">
          <Logo />
          <span className="g-brand-tag">UI</span>
        </a>
        <nav className="g-topnav" aria-label="Design system">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#/ui/${item.id}`}
              aria-current={view === item.id ? "page" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <Tooltip content={theme === "dark" ? "Light theme" : "Dark theme"}>
          <IconButton aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} icon={theme === "dark" ? <Sun size={16} /> : <Moon size={16} />} onClick={() => setTheme(theme === "dark" ? "light" : "dark")} />
        </Tooltip>
      </header>

      {view === "components" && <ComponentsView focusSlug={rest} />}
      {view === "sections" && <ComponentsView focusSlug={rest} categoryFilter={["Sections", "Marketing"]} />}
      {view === "foundations" && (
        <main id="main" className="g-main g-main-solo">
          <FoundationsPage />
        </main>
      )}
      {view === "shader" && (
        <main id="main" className="g-main g-main-solo">
          <section className="g-hero">
            <p className="ui-eyebrow">Signature background</p>
            <h1>Grain Gradient playground</h1>
            <p className="g-lead">
              Paper Design’s Grain Gradient with Cobalt brand colors. Preview presets, tune the wave, and copy JSX.
              Animation pauses offscreen and respects reduced motion.
            </p>
          </section>
          <ShaderPlayground />
        </main>
      )}
      {view === "templates" && (
        <main id="main" className="g-main-flush">
          <TemplatesPage initial={rest || "launcher"} />
        </main>
      )}
      {view === "research" && (
        <main id="main" className="g-main g-main-solo">
          <ResearchPage />
        </main>
      )}
    </>
  );
}

function App() {
  const [theme, setTheme] = useTheme();
  const [route, setRoute] = useState(() => parseHash(location.hash));

  useEffect(() => {
    const onHash = () => setRoute(parseHash(location.hash));
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    document.title = route.kind === "home" ? "cobalt — All your games, one launcher" : "cobalt UI";
    window.scrollTo(0, 0);
  }, [route.kind]);

  return (
    <Toaster>
      {route.kind === "home" ? (
        <HomePage />
      ) : (
        <UiKitApp view={route.view} rest={route.rest} theme={theme} setTheme={setTheme} />
      )}
    </Toaster>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
