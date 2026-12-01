import { useState } from "react";
import * as UI from "@cobalt/ui";

const VERSIONS = [
  { value: "1.0.0", label: "1.0.0", meta: "latest" },
  { value: "0.9.2", label: "0.9.2" },
  { value: "0.9.0", label: "0.9.0" },
] as const;

const ENTRIES: Record<
  string,
  { version: string; date: string; title: string; tags: string[]; body: string }[]
> = {
  "1.0.0": [
    {
      version: "1.0.0",
      date: "1 Dec 2026",
      title: "All your games in one place",
      tags: ["Launcher", "Stable"],
      body: "First stable release. Cloud saves for every game, faster parallel downloads, and a quieter friends panel.",
    },
  ],
  "0.9.2": [
    {
      version: "0.9.2",
      date: "18 Nov 2026",
      title: "Clip buffer polish",
      tags: ["Launcher"],
      body: "More reliable clip capture at 144 fps and fewer false-positive hotkey triggers.",
    },
  ],
  "0.9.0": [
    {
      version: "0.9.0",
      date: "2 Nov 2026",
      title: "Couch mode",
      tags: ["Launcher", "Preview"],
      body: "Controller-first navigation for the living room, plus import improvements for Epic and GOG.",
    },
  ],
};

/** Release notes page with announcement strip, version picker, and changelog list. */
export default function ReleaseNotes() {
  const [version, setVersion] = useState<string>("1.0.0");
  const entries = ENTRIES[version] ?? ENTRIES["1.0.0"];

  return (
    <div className="tpl-page" data-ui-theme="dark">
      <UI.SiteHeader
        brand={<UI.CobaltLogo variant="lockup" height={22} />}
        links={[
          { label: "Product", href: "#" },
          { label: "Release notes", href: "#", active: true },
          { label: "Docs", href: "#" },
        ]}
        actions={<UI.Button size="sm" variant="primary">Download</UI.Button>}
      />

      <UI.AnnouncementSection label="Latest" href="#" action={<span aria-hidden="true">→</span>}>
        cobalt 1.0 — cloud saves for every game
      </UI.AnnouncementSection>

      <UI.HeroSection
        variant="release"
        eyebrow="Release notes"
        title="What’s new in cobalt"
        description="Stable builds, preview notes, and the quiet fixes in between."
        meta={
          <UI.VersionSelector
            versions={[...VERSIONS]}
            value={version}
            onValueChange={setVersion}
            label="Release version"
          />
        }
      />

      <UI.Container size="md">
        <UI.Stack gap={4} style={{ paddingBlock: "var(--ui-space-7)" }}>
          {entries.map((entry) => (
            <UI.ChangelogEntry
              key={entry.version + entry.title}
              version={entry.version}
              date={entry.date}
              title={entry.title}
              tags={entry.tags}
            >
              <p className="ui-hint" style={{ margin: 0 }}>
                {entry.body}
              </p>
            </UI.ChangelogEntry>
          ))}
        </UI.Stack>
      </UI.Container>

      <UI.FooterMega
        brand={<UI.CobaltLogo height={20} />}
        description="One launcher for every game."
        groups={[
          {
            title: "Product",
            links: [
              { label: "Download", href: "#" },
              { label: "Status", href: "#" },
            ],
          },
          {
            title: "Developers",
            links: [
              { label: "Docs", href: "#" },
              { label: "Changelog API", href: "#" },
            ],
          },
        ]}
        bottom={<span className="ui-hint">© 2026 cobalt</span>}
      />
    </div>
  );
}
