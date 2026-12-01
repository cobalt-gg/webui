import * as UI from "@cobalt/ui";

/** Ecosystem overview for Launcher, ID, Stream, GameTools, and Admin. */
export default function Ecosystem() {
  return (
    <div className="tpl-page" data-ui-theme="dark">
      <UI.SiteHeader
        brand={<UI.CobaltLogo variant="lockup" height={22} />}
        links={[
          { label: "Ecosystem", href: "#", active: true },
          { label: "Docs", href: "#" },
          { label: "Download", href: "#" },
        ]}
      />

      <UI.HeroSection
        variant="editorial"
        eyebrow="Ecosystem"
        title="One mark. Five products."
        description="cobalt is a family — launcher, identity, streaming, tools, and admin — sharing the same calm graphite language."
        media={
          <UI.Inline gap={4} wrap>
            <UI.ProductBrand product="Launcher" height={22} />
            <UI.ProductBrand product="ID" height={22} />
            <UI.ProductBrand product="Stream" height={22} />
          </UI.Inline>
        }
      />

      <UI.EcosystemSection
        eyebrow="Products"
        title="The cobalt family"
        description="Each product does one job well. Together they cover play, identity, and creation."
        products={[
          {
            name: <UI.ProductBrand product="Launcher" height={20} />,
            description: "Library, downloads, friends — every store you already own.",
            href: "#",
            meta: "Desktop",
          },
          {
            name: <UI.ProductBrand product="ID" height={20} />,
            description: "One account across cobalt. Sign-in, recovery, devices.",
            href: "#",
            meta: "Accounts",
          },
          {
            name: <UI.ProductBrand product="Stream" height={20} />,
            description: "Broadcast and remote play without another overlay stack.",
            href: "#",
            meta: "Live",
          },
          {
            name: <UI.ProductBrand product="GameTools" height={20} />,
            description: "SDKs, build pipelines, and utilities for studios.",
            href: "#",
            meta: "Developers",
          },
          {
            name: <UI.ProductBrand product="Admin" height={20} />,
            description: "Org controls, entitlements, and quiet operator surfaces.",
            href: "#",
            meta: "Teams",
          },
        ]}
      />

      <UI.CTASection
        title="Start with the launcher."
        description="Most people meet cobalt through play. Download, import, and explore the rest when you need it."
        actions={<UI.Button variant="primary">Download Launcher</UI.Button>}
      />

      <UI.FooterMega
        brand={<UI.CobaltLogo height={20} />}
        description="One mark for every game, every account, every stream."
        groups={[
          {
            title: "Products",
            links: [
              { label: "Launcher", href: "#" },
              { label: "ID", href: "#" },
              { label: "Stream", href: "#" },
              { label: "GameTools", href: "#" },
              { label: "Admin", href: "#" },
            ],
          },
          {
            title: "Company",
            links: [
              { label: "Brand", href: "#" },
              { label: "Support", href: "#" },
            ],
          },
        ]}
        bottom={<span className="ui-hint">© 2026 cobalt</span>}
      />
    </div>
  );
}
