import * as UI from "@cobalt/ui";

const RESEARCH_CSS = `
.rp-page { max-width: 800px; margin: 0 auto; padding: var(--ui-space-7) var(--ui-space-5) var(--ui-space-9); font-family: var(--ui-font-sans); color: var(--ui-text); }
.rp-page h1 { margin: 0 0 var(--ui-space-2); font-size: var(--ui-font-3xl); letter-spacing: var(--ui-tracking-tight); font-weight: var(--ui-weight-semibold); }
.rp-lead { margin: 0 0 var(--ui-space-6); color: var(--ui-text-secondary); line-height: 1.55; }
.rp-section { margin-bottom: var(--ui-space-7); }
.rp-section h2 { margin: 0 0 var(--ui-space-3); font-size: var(--ui-font-xl); font-weight: var(--ui-weight-semibold); }
.rp-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: var(--ui-space-4); }
.rp-list li { padding: var(--ui-space-4); border: 1px solid var(--ui-border-subtle); border-radius: var(--ui-radius-md); background: var(--ui-surface); }
.rp-list a { color: var(--ui-accent-text); font-weight: var(--ui-weight-medium); text-decoration: none; }
.rp-list a:hover { text-decoration: underline; }
.rp-list p { margin: var(--ui-space-2) 0 0; color: var(--ui-text-secondary); font-size: var(--ui-font-sm); line-height: 1.5; }
.rp-take { margin: var(--ui-space-2) 0 0; font-size: var(--ui-font-sm); color: var(--ui-text-muted); }
.rp-table { width: 100%; border-collapse: collapse; font-size: var(--ui-font-sm); }
.rp-table th, .rp-table td { text-align: left; padding: var(--ui-space-3); border-bottom: 1px solid var(--ui-border-subtle); vertical-align: top; }
.rp-table th { color: var(--ui-text-muted); font-weight: var(--ui-weight-medium); width: 28%; }
.rp-avoid { margin: 0; padding: var(--ui-space-4); border-radius: var(--ui-radius-md); background: var(--ui-danger-soft); color: var(--ui-text-secondary); font-size: var(--ui-font-sm); line-height: 1.5; }
`;

const REFS: { name: string; href: string; takeaway: string }[] = [
  {
    name: "Linear",
    href: "https://linear.app/",
    takeaway: "Left-aligned heroes, blur nav, product demos in frames — not floating card grids.",
  },
  {
    name: "Paper Shaders — Grain Gradient",
    href: "https://shaders.paper.design/grain-gradient",
    takeaway: "Signature Cobalt atmosphere: wave shape, fine grain, masked and selective.",
  },
  {
    name: "HERE Design",
    href: "https://design.here/",
    takeaway: "Typography as the primary visual; editorial hero; sparse supporting art.",
  },
  {
    name: "Vercel",
    href: "https://vercel.com/",
    takeaway: "Developer grids, monospace accents, terminal demos, install command blocks.",
  },
  {
    name: "Stripe",
    href: "https://stripe.com/",
    takeaway: "Alternating feature sections with real screenshots; explain by showing.",
  },
  {
    name: "Resend",
    href: "https://resend.com/",
    takeaway: "Near-black graphite, soft borders, typography-first — no neon.",
  },
  {
    name: "Raycast / Zed",
    href: "https://raycast.com/",
    takeaway: "Desktop-app marketing: keyboard cues, command palette, download sections.",
  },
  {
    name: "Apple",
    href: "https://www.apple.com/",
    takeaway: "One idea per viewport; full-bleed product plane; don’t pack stats into the hero.",
  },
];

/** Research summary page linking primary references from docs/DESIGN_RESEARCH.md. */
export function ResearchPage() {
  return (
    <div className="rp-page" data-ui-theme="dark">
      <style>{RESEARCH_CSS}</style>
      <p className="ui-eyebrow">Research</p>
      <h1>Design research</h1>
      <p className="rp-lead">
        Cobalt should feel like a <strong style={{ fontWeight: 500, color: "var(--ui-text)" }}>modern software
        company that happens to operate in gaming</strong> — premium, restrained, confident. Dark graphite
        surfaces, intentional Cobalt accent, Grain Gradient wave as the signature atmosphere. Full notes live in{" "}
        <a className="pv-link" href="/docs/DESIGN_RESEARCH.md">
          docs/DESIGN_RESEARCH.md
        </a>
        .
      </p>

      <section className="rp-section" aria-labelledby="rp-refs">
        <h2 id="rp-refs">Primary references</h2>
        <ul className="rp-list">
          {REFS.map((r) => (
            <li key={r.href}>
              <a href={r.href} target="_blank" rel="noreferrer">
                {r.name}
              </a>
              <p className="rp-take">Cobalt takeaway: {r.takeaway}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rp-section" aria-labelledby="rp-decisions">
        <h2 id="rp-decisions">Cross-cutting decisions</h2>
        <table className="rp-table">
          <tbody>
            <tr>
              <th scope="row">Typography</th>
              <td>Geist 400/500/600 + JetBrains Mono; display via clamp; tight tracking on large type</td>
            </tr>
            <tr>
              <th scope="row">Color</th>
              <td>Warm graphite hierarchy; cobalt only for meaning; status only when semantic</td>
            </tr>
            <tr>
              <th scope="row">Surfaces</th>
              <td>Dark-first; hairline borders; minimal radii on marketing</td>
            </tr>
            <tr>
              <th scope="row">Background</th>
              <td>Grain Gradient wave, masked, selective — not wallpaper everywhere</td>
            </tr>
            <tr>
              <th scope="row">Layout</th>
              <td>Strong grid, left-aligned marketing, generous negative space</td>
            </tr>
            <tr>
              <th scope="row">Animation</th>
              <td>Short UI motion; slow shader drift; honor prefers-reduced-motion</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="rp-section" aria-labelledby="rp-avoid">
        <h2 id="rp-avoid">Avoid</h2>
        <p className="rp-avoid">
          Neon gaming tropes, glassmorphism soup, pill clusters, generic AI landing layouts, purple glow,
          bento overload, and centered-everything heroes.
        </p>
      </section>

      <UI.Inline gap={3}>
        <UI.Button variant="outline" size="sm" onClick={() => window.open("https://github.com/cobalt-gg/brand.cobalt", "_blank")}>
          brand.cobalt
        </UI.Button>
        <UI.Button variant="ghost" size="sm" onClick={() => window.open("https://shaders.paper.design/grain-gradient", "_blank")}>
          Paper Shaders
        </UI.Button>
      </UI.Inline>
    </div>
  );
}
