import { useState, type ComponentType } from "react";
import LauncherHome from "../templates/LauncherHome";
import DocsShell from "../templates/DocsShell";
import Waitlist from "../templates/Waitlist";
import Ecosystem from "../templates/Ecosystem";
import ReleaseNotes from "../templates/ReleaseNotes";

const TEMPLATES: { id: string; name: string; description: string; Page: ComponentType }[] = [
  { id: "launcher", name: "Launcher home", description: "Marketing homepage with shader hero, features, download and FAQ.", Page: LauncherHome },
  { id: "docs", name: "Docs shell", description: "Documentation layout with sidebar, install command and API table.", Page: DocsShell },
  { id: "waitlist", name: "Waitlist", description: "Shader-focused early access page with newsletter form.", Page: Waitlist },
  { id: "ecosystem", name: "Ecosystem", description: "Product family overview for Launcher, ID, Stream and more.", Page: Ecosystem },
  { id: "release", name: "Release notes", description: "Changelog entries with version selector.", Page: ReleaseNotes },
];

export function TemplatesPage({ initial = "launcher" }: { initial?: string }) {
  const [id, setId] = useState(initial);
  const current = TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
  const Page = current.Page;

  return (
    <div className="g-templates">
      <div className="g-templates-bar">
        <div>
          <p className="ui-eyebrow">Templates</p>
          <h1 className="g-templates-title">{current.name}</h1>
          <p className="ui-hint">{current.description}</p>
        </div>
        <div className="g-templates-tabs" role="tablist" aria-label="Website templates">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={t.id === current.id}
              className={t.id === current.id ? "is-active" : undefined}
              onClick={() => {
                setId(t.id);
                history.replaceState(null, "", `#/templates/${t.id}`);
              }}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>
      <div className="g-templates-frame">
        <Page />
      </div>
    </div>
  );
}

export const TEMPLATE_IDS = TEMPLATES.map((t) => t.id);
