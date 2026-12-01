import * as UI from "@cobalt/ui";

/** Waitlist landing with shader hero, email capture, and platform badges. */
export default function Waitlist() {
  return (
    <div className="tpl-page" data-ui-theme="dark">
      <UI.SiteHeader
        brand={<UI.CobaltLogo variant="lockup" height={22} />}
        links={[
          { label: "Product", href: "#" },
          { label: "Ecosystem", href: "#" },
        ]}
        actions={<UI.Button size="sm" variant="ghost">Sign in</UI.Button>}
      />

      <UI.HeroSection
        variant="shader"
        eyebrow="Closed preview"
        title="Make a cobalt ID. You’re on the list."
        description="We’re letting a few people in at a time. Leave your email and we’ll send a calm update when it’s your turn."
        actions={
          <UI.Stack gap={4} style={{ maxWidth: 420, width: "100%" }}>
            <UI.NewsletterForm
              placeholder="you@studio.com"
              submitLabel="Join waitlist"
              hint="No spam. Just early access and release notes."
              onSubscribe={async () => {}}
            />
            <UI.PlatformAvailability
              platforms={[
                { platform: "windows", available: true },
                { platform: "mac", available: true },
                { platform: "linux", available: false, label: "Linux soon" },
              ]}
            />
          </UI.Stack>
        }
      >
        <UI.GrainGradientBackground
          preset="hero"
          mask="fade-bottom"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        />
      </UI.HeroSection>

      <UI.CTASection
        variant="banner"
        title="Already have an invite?"
        description="Sign in with your cobalt ID to redeem it."
        actions={<UI.Button variant="primary">Sign in</UI.Button>}
      />

      <UI.FooterMega
        brand={<UI.CobaltLogo height={20} />}
        description="Premium, restrained, confident — software that happens to be for games."
        groups={[
          {
            title: "Product",
            links: [
              { label: "Launcher", href: "#" },
              { label: "ID", href: "#" },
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
