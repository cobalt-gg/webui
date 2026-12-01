import * as UI from "@cobalt/ui";

/** Documentation shell with sidebar, API table, install command, and code. */
export default function DocsShell() {
  return (
    <div className="tpl-page" data-ui-theme="dark">
      <UI.SiteHeader
        brand={<UI.CobaltLogo variant="lockup" height={20} product="docs" />}
        links={[
          { label: "Guides", href: "#", active: true },
          { label: "API", href: "#" },
          { label: "Changelog", href: "#" },
        ]}
        actions={<UI.VersionSelector versions={[{ value: "1.0", label: "v1.0" }, { value: "0.9", label: "v0.9" }]} />}
      />

      <UI.DocNavSection
        sidebar={
          <UI.DocSidebar
            groups={[
              {
                title: "Guides",
                links: [
                  { label: "Getting started", href: "#", active: true },
                  { label: "Theming", href: "#" },
                  { label: "Accessibility", href: "#" },
                ],
              },
              {
                title: "Components",
                links: [
                  { label: "Button", href: "#" },
                  { label: "HeroSection", href: "#" },
                  { label: "GrainGradientBackground", href: "#" },
                ],
              },
            ]}
          />
        }
      >
        <UI.Stack gap={5}>
          <UI.PageHeader
            headingLevel={2}
            eyebrow="Guides"
            title="Getting started"
            description="Install @cobalt/ui and render your first component."
          />

          <UI.InstallCommand command="npm install github:cobalt-gg/webui" />

          <UI.CodeBlock
            title="Usage"
            language="tsx"
            code={`import { Button, CobaltLogo } from "@cobalt/ui";
import "@cobalt/ui/styles.css";

export function App() {
  return (
    <>
      <CobaltLogo height={24} />
      <Button variant="primary">Download</Button>
    </>
  );
}`}
            lineNumbers
          />

          <div>
            <UI.Heading level={3} size="md">
              CobaltLogo props
            </UI.Heading>
            <UI.ApiTable
              rows={[
                {
                  name: "variant",
                  type: '"mark" | "lockup" | "stacked"',
                  defaultValue: '"lockup"',
                  description: "Logo composition.",
                },
                {
                  name: "tone",
                  type: "CobaltLogoTone",
                  defaultValue: '"current"',
                  description: "Fill color from brand tokens.",
                },
                {
                  name: "height",
                  type: "number",
                  defaultValue: "24",
                  description: "Mark height in pixels; width follows aspect.",
                },
                {
                  name: "product",
                  type: "string",
                  description: "Optional product word beside cobalt.",
                },
              ]}
            />
          </div>
        </UI.Stack>
      </UI.DocNavSection>
    </div>
  );
}
