import { Cloud, Download, HardDrive, Users, Zap } from "lucide-react";
import * as UI from "@cobalt/ui";

/** Full marketing page composition for the cobalt Launcher. */
export default function LauncherHome() {
  return (
    <div className="tpl-page" data-ui-theme="dark">
      <UI.AnnouncementBanner
        tone="accent"
        action={<UI.Button size="sm" variant="ghost">Release notes</UI.Button>}
      >
        cobalt 1.0 is here — one launcher for every game you already own.
      </UI.AnnouncementBanner>

      <UI.SiteHeader
        brand={<UI.CobaltLogo variant="lockup" height={22} />}
        links={[
          { label: "Features", href: "#features" },
          { label: "Download", href: "#download" },
          { label: "FAQ", href: "#faq" },
        ]}
        actions={
          <UI.Button variant="primary" size="sm" leading={<Download size={14} />}>
            Download
          </UI.Button>
        }
      />

      <UI.HeroSection
        variant="split"
        eyebrow="cobalt Launcher"
        title="All your games in one place."
        description="Import Steam, Epic, GOG and local folders. Install, update, and play without bouncing between storefronts."
        actions={
          <UI.Inline gap={3}>
            <UI.Button variant="primary" size="lg" leading={<Download size={16} />}>
              Download for desktop
            </UI.Button>
            <UI.Button size="lg" variant="ghost">
              See how it works
            </UI.Button>
          </UI.Inline>
        }
        media={
          <UI.ProductWindow title="Library">
            <img
              src="/examples/library.webp"
              alt="Library view in the cobalt Launcher"
              style={{ width: "100%", display: "block" }}
            />
          </UI.ProductWindow>
        }
      />

      <UI.SectionFade side="bottom" />

      <UI.FeatureSection
        id="features"
        variant="alternating"
        eyebrow="Features"
        title="Built for the long session."
        description="Quiet surfaces, fast downloads, and friends that stay out of the way until you need them."
        items={[
          {
            icon: <Cloud size={18} />,
            title: "Cloud saves",
            description: "Your progress follows you. Sign in on another machine and keep going.",
            media: (
              <UI.ScreenshotFrame
                src="/examples/settings.webp"
                alt="Cloud saves in settings"
              />
            ),
          },
          {
            icon: <Zap size={18} />,
            title: "Fast downloads",
            description: "Parallel chunks that resume after reboot — no babysitting the queue.",
            media: (
              <UI.ScreenshotFrame
                src="/examples/library.webp"
                alt="Download progress in the library"
              />
            ),
          },
          {
            icon: <Users size={18} />,
            title: "Friends, calmly",
            description: "See who’s online across stores without a noisy overlay.",
            media: (
              <UI.ScreenshotFrame
                src="/examples/game.webp"
                alt="Friends and game page"
              />
            ),
          },
        ]}
      />

      <UI.StatsSection
        eyebrow="Quiet numbers"
        title="A library that stays manageable."
        items={[
          { label: "Stores imported", value: "12+", delta: "+2 this year", trend: "up" },
          { label: "Avg. download", value: "48 MB/s", delta: "stable", trend: "flat" },
          { label: "Offline window", value: "30 days", trend: "flat" },
        ]}
      />

      <UI.DownloadSection
        id="download"
        eyebrow="Get the app"
        title="Download cobalt"
        description="Native clients for the machines you already use."
        platforms={[
          {
            name: "Windows",
            description: "Windows 10+",
            icon: <HardDrive size={18} />,
            action: (
              <UI.Button size="sm" variant="primary" leading={<Download size={14} />}>
                Download
              </UI.Button>
            ),
          },
          {
            name: "macOS",
            description: "Apple Silicon & Intel",
            action: (
              <UI.Button size="sm" variant="primary" leading={<Download size={14} />}>
                Download
              </UI.Button>
            ),
          },
          {
            name: "Linux",
            description: "AppImage & .deb soon",
            available: false,
            action: <UI.Button size="sm" disabled>Waitlist</UI.Button>,
          },
        ]}
      />

      <UI.FAQSection
        id="faq"
        eyebrow="FAQ"
        title="A few calm answers."
        items={[
          {
            value: "stores",
            title: "Does it replace Steam?",
            content: "No. Your games stay where you bought them. cobalt imports and launches them.",
          },
          {
            value: "offline",
            title: "Does cobalt work offline?",
            content: "Games you’ve launched once stay available offline for 30 days.",
          },
          {
            value: "saves",
            title: "Where are my saves?",
            content: "On this device and in the cloud. They sync when you’re online.",
          },
        ]}
      />

      <UI.CTASection
        variant="centered"
        eyebrow="Ready"
        title="Ready when you are."
        description="Download the launcher and import your library in a few minutes."
        actions={
          <UI.Button variant="primary" size="lg" leading={<Download size={16} />}>
            Download cobalt
          </UI.Button>
        }
      />

      <UI.FooterMega
        brand={<UI.CobaltLogo variant="lockup" height={22} />}
        description="One launcher for every game."
        groups={[
          {
            title: "Product",
            links: [
              { label: "Download", href: "#download" },
              { label: "Changelog", href: "#" },
              { label: "Status", href: "#" },
            ],
          },
          {
            title: "Developers",
            links: [
              { label: "Docs", href: "#" },
              { label: "GameTools", href: "#" },
              { label: "API", href: "#" },
            ],
          },
          {
            title: "Company",
            links: [
              { label: "About", href: "#" },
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
