import type { CSSProperties, ReactNode } from "react";
import * as UI from "@cobalt/ui";

function Swatch({
  name,
  varName,
  note,
}: {
  name: string;
  varName: string;
  note?: string;
}) {
  return (
    <div className="fd-swatch">
      <div
        className="fd-swatch-chip"
        style={{ background: `var(${varName})` }}
        title={varName}
      />
      <div className="fd-swatch-meta">
        <strong>{name}</strong>
        <code className="ui-mono">{varName}</code>
        {note && <span className="ui-hint">{note}</span>}
      </div>
    </div>
  );
}

function ScaleRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="fd-scale-row">
      <span className="fd-scale-label ui-mono">{label}</span>
      <div className="fd-scale-sample">{children}</div>
    </div>
  );
}

const FOUNDATIONS_CSS = `
.fd-page { max-width: 960px; margin: 0 auto; padding: var(--ui-space-7) var(--ui-space-5) var(--ui-space-9); font-family: var(--ui-font-sans); color: var(--ui-text); }
.fd-page h1 { margin: 0 0 var(--ui-space-2); font-size: var(--ui-font-3xl); letter-spacing: var(--ui-tracking-tight); font-weight: var(--ui-weight-semibold); }
.fd-page .fd-lead { margin: 0 0 var(--ui-space-7); color: var(--ui-text-secondary); max-width: 42rem; line-height: 1.55; }
.fd-section { margin-bottom: var(--ui-space-8); }
.fd-section h2 { margin: 0 0 var(--ui-space-2); font-size: var(--ui-font-xl); font-weight: var(--ui-weight-semibold); letter-spacing: var(--ui-tracking-snug); }
.fd-section > .ui-hint { margin: 0 0 var(--ui-space-4); }
.fd-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: var(--ui-space-3); }
.fd-swatch { display: flex; gap: var(--ui-space-3); align-items: center; padding: var(--ui-space-3); border: 1px solid var(--ui-border-subtle); border-radius: var(--ui-radius-md); background: var(--ui-surface); }
.fd-swatch-chip { width: 40px; height: 40px; border-radius: var(--ui-radius-sm); border: 1px solid var(--ui-border); flex-shrink: 0; }
.fd-swatch-meta { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.fd-swatch-meta strong { font-size: var(--ui-font-sm); font-weight: var(--ui-weight-medium); }
.fd-swatch-meta code { font-size: var(--ui-font-2xs); color: var(--ui-text-muted); overflow: hidden; text-overflow: ellipsis; }
.fd-scale { display: flex; flex-direction: column; gap: var(--ui-space-3); }
.fd-scale-row { display: grid; grid-template-columns: 88px 1fr; gap: var(--ui-space-3); align-items: center; }
.fd-scale-label { font-size: var(--ui-font-2xs); color: var(--ui-text-faint); }
.fd-space-bar { height: 12px; background: var(--ui-accent-soft); border: 1px dashed var(--ui-accent-border); border-radius: 2px; }
.fd-radius-box { width: 48px; height: 48px; background: var(--ui-control); border: 1px solid var(--ui-border); }
.fd-motion { display: grid; gap: var(--ui-space-2); padding: var(--ui-space-4); border: 1px solid var(--ui-border-subtle); border-radius: var(--ui-radius-md); background: var(--ui-surface); font-size: var(--ui-font-sm); color: var(--ui-text-secondary); line-height: 1.5; }
.fd-motion code { color: var(--ui-accent-text); }
`;

/** Foundations reference: tokens for color, type, space, radius, and motion. */
export function FoundationsPage() {
  return (
    <div className="fd-page" data-ui-theme="dark">
      <style>{FOUNDATIONS_CSS}</style>
      <p className="ui-eyebrow">Foundations</p>
      <h1>Tokens at a glance</h1>
      <p className="fd-lead">
        Dark graphite first. Cobalt is the only saturated chrome hue. Values below read live CSS
        variables from <code className="ui-mono">@cobalt/ui/tokens.css</code>.
      </p>

      <section className="fd-section" aria-labelledby="fd-color">
        <h2 id="fd-color">Color</h2>
        <p className="ui-hint">Graphite surfaces, text hierarchy, cobalt accent, semantic status.</p>
        <div className="fd-grid">
          <Swatch name="Background" varName="--ui-bg" note="graphite #0e0e0d" />
          <Swatch name="Surface" varName="--ui-surface" />
          <Swatch name="Elevated" varName="--ui-surface-elevated" />
          <Swatch name="Control" varName="--ui-control" />
          <Swatch name="Text" varName="--ui-text" />
          <Swatch name="Secondary" varName="--ui-text-secondary" />
          <Swatch name="Muted" varName="--ui-text-muted" />
          <Swatch name="Accent" varName="--ui-accent" note="cobalt #3b4275" />
          <Swatch name="Accent text" varName="--ui-accent-text" note="#8b93c9" />
          <Swatch name="Success" varName="--ui-success" />
          <Swatch name="Warning" varName="--ui-warning" />
          <Swatch name="Danger" varName="--ui-danger" />
        </div>
      </section>

      <section className="fd-section" aria-labelledby="fd-type">
        <h2 id="fd-type">Type scale</h2>
        <p className="ui-hint">Geist for UI; JetBrains Mono for code. Tight tracking on large sizes.</p>
        <div className="fd-scale">
          {(
            [
              ["--ui-font-display", "Display", { fontSize: "var(--ui-font-display)", letterSpacing: "var(--ui-tracking-display)", fontWeight: 600, lineHeight: "var(--ui-leading-tight)" }],
              ["--ui-font-4xl", "4xl / 56", { fontSize: "var(--ui-font-4xl)", letterSpacing: "var(--ui-tracking-tight)", fontWeight: 600 }],
              ["--ui-font-3xl", "3xl / 40", { fontSize: "var(--ui-font-3xl)", letterSpacing: "var(--ui-tracking-tight)", fontWeight: 600 }],
              ["--ui-font-2xl", "2xl / 32", { fontSize: "var(--ui-font-2xl)", fontWeight: 600 }],
              ["--ui-font-xl", "xl / 25", { fontSize: "var(--ui-font-xl)", fontWeight: 500 }],
              ["--ui-font-lg", "lg / 20", { fontSize: "var(--ui-font-lg)" }],
              ["--ui-font-md", "md / 15", { fontSize: "var(--ui-font-md)" }],
              ["--ui-font-sm", "sm / 13", { fontSize: "var(--ui-font-sm)", color: "var(--ui-text-secondary)" }],
              ["--ui-font-xs", "xs / 12", { fontSize: "var(--ui-font-xs)", color: "var(--ui-text-muted)" }],
            ] as const
          ).map(([token, label, style]) => (
            <ScaleRow key={token} label={label}>
              <span style={style as CSSProperties}>cobalt {token.replace("--ui-font-", "")}</span>
            </ScaleRow>
          ))}
          <ScaleRow label="mono">
            <span className="ui-mono" style={{ fontSize: "var(--ui-font-sm)" }}>
              JetBrains Mono — npm i @cobalt/ui
            </span>
          </ScaleRow>
        </div>
      </section>

      <section className="fd-section" aria-labelledby="fd-space">
        <h2 id="fd-space">Spacing</h2>
        <p className="ui-hint">4px grid from space-1 through space-10.</p>
        <div className="fd-scale">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
            <ScaleRow key={n} label={`space-${n}`}>
              <div className="fd-space-bar" style={{ width: `var(--ui-space-${n})` }} />
            </ScaleRow>
          ))}
        </div>
      </section>

      <section className="fd-section" aria-labelledby="fd-radius">
        <h2 id="fd-radius">Radii</h2>
        <p className="ui-hint">Marketing prefers xs/sm; controls keep md. Avoid pill overload.</p>
        <UI.Inline gap={4} wrap>
          {(
            [
              ["xs", "--ui-radius-xs"],
              ["sm", "--ui-radius-sm"],
              ["md", "--ui-radius-md"],
              ["lg", "--ui-radius-lg"],
              ["xl", "--ui-radius-xl"],
              ["marketing", "--ui-radius-marketing"],
            ] as const
          ).map(([label, token]) => (
            <div key={token} style={{ textAlign: "center" }}>
              <div className="fd-radius-box" style={{ borderRadius: `var(${token})` }} />
              <div className="ui-mono" style={{ fontSize: 11, marginTop: 6, color: "var(--ui-text-muted)" }}>
                {label}
              </div>
            </div>
          ))}
        </UI.Inline>
      </section>

      <section className="fd-section" aria-labelledby="fd-motion">
        <h2 id="fd-motion">Motion</h2>
        <div className="fd-motion">
          <p style={{ margin: 0 }}>
            Short, flat easings — no bounce. Instant <code>80ms</code>, fast <code>140ms</code>, normal{" "}
            <code>200ms</code>, slow <code>320ms</code>.
          </p>
          <p style={{ margin: 0 }}>
            Curves: <code>--ui-ease</code> and <code>--ui-ease-out</code>. Shader drift is slow and
            continuous only where intentional; honor <code>prefers-reduced-motion</code> (GrainGradient
            falls back to a static frame).
          </p>
        </div>
      </section>
    </div>
  );
}
