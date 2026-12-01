import {
  forwardRef,
  useState,
  type FormEvent,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { ChevronDown, Monitor, X } from "lucide-react";
import { cx } from "../lib/utils";
import { Button, CopyButton } from "./actions";
import { Input } from "./inputs";

export type MarketingTone = "neutral" | "accent" | "success" | "warning" | "danger";

/* ---------- Announcement banner ---------- */

export interface AnnouncementBannerProps extends HTMLAttributes<HTMLDivElement> {
  tone?: MarketingTone;
  action?: ReactNode;
  onDismiss?: () => void;
}

/** Dismissible marketing strip for launches and news. */
export const AnnouncementBanner = forwardRef<HTMLDivElement, AnnouncementBannerProps>(
  function AnnouncementBanner(
    { tone = "accent", action, onDismiss, className, children, ...props },
    ref,
  ) {
    return (
      <div
        ref={ref}
        role="status"
        className={cx("ui-announcement-banner", `is-${tone}`, className)}
        {...props}
      >
        <span className="ui-announcement-banner-text">{children}</span>
        {action && <div className="ui-announcement-banner-action">{action}</div>}
        {onDismiss && (
          <button
            type="button"
            className="ui-close"
            aria-label="Dismiss"
            onClick={onDismiss}
          >
            <X size={14} />
          </button>
        )}
      </div>
    );
  },
);

/* ---------- Mega menu ---------- */

export interface MegaMenuLink {
  label: ReactNode;
  href: string;
  description?: ReactNode;
  icon?: ReactNode;
}

export interface MegaMenuGroup {
  title?: ReactNode;
  links: MegaMenuLink[];
}

export interface MegaMenuProps extends HTMLAttributes<HTMLElement> {
  label: ReactNode;
  groups: MegaMenuGroup[];
  /** Open on hover (default) or click */
  trigger?: "hover" | "click";
}

/** Simple CSS mega-menu dropdown with link groups and descriptions. */
export const MegaMenu = forwardRef<HTMLElement, MegaMenuProps>(function MegaMenu(
  { label, groups, trigger = "hover", className, ...props },
  ref,
) {
  const [open, setOpen] = useState(false);
  const isClick = trigger === "click";

  return (
    <nav
      ref={ref}
      className={cx(
        "ui-mega-menu",
        isClick ? "is-click" : "is-hover",
        open && "is-open",
        className,
      )}
      {...props}
    >
      <button
        type="button"
        className="ui-mega-menu-trigger"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => isClick && setOpen((v) => !v)}
        onBlur={(e) => {
          if (isClick && !e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) {
            setOpen(false);
          }
        }}
      >
        {label}
        <ChevronDown size={14} aria-hidden="true" className="ui-mega-menu-chevron" />
      </button>
      <div className="ui-mega-menu-panel" role="menu">
        {groups.map((g, i) => (
          <div key={i} className="ui-mega-menu-group">
            {g.title && <p className="ui-mega-menu-group-title">{g.title}</p>}
            <ul>
              {g.links.map((link, li) => (
                <li key={li}>
                  <a href={link.href} className="ui-mega-menu-link" role="menuitem">
                    {link.icon && (
                      <span className="ui-mega-menu-icon">{link.icon}</span>
                    )}
                    <span className="ui-mega-menu-link-text">
                      <span className="ui-mega-menu-link-label">{link.label}</span>
                      {link.description && (
                        <span className="ui-mega-menu-link-desc">{link.description}</span>
                      )}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
});

/* ---------- Newsletter ---------- */

export interface NewsletterFormProps extends Omit<HTMLAttributes<HTMLFormElement>, "onSubmit"> {
  onSubscribe?: (email: string) => void | Promise<void>;
  placeholder?: string;
  submitLabel?: ReactNode;
  hint?: ReactNode;
}

/** Email capture form for marketing footers and CTAs. */
export const NewsletterForm = forwardRef<HTMLFormElement, NewsletterFormProps>(
  function NewsletterForm(
    {
      onSubscribe,
      placeholder = "you@company.com",
      submitLabel = "Subscribe",
      hint,
      className,
      ...props
    },
    ref,
  ) {
    const [pending, setPending] = useState(false);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const form = e.currentTarget;
      const data = new FormData(form);
      const email = String(data.get("email") ?? "").trim();
      if (!email || !onSubscribe) return;
      setPending(true);
      try {
        await onSubscribe(email);
        form.reset();
      } finally {
        setPending(false);
      }
    };

    return (
      <form
        ref={ref}
        className={cx("ui-newsletter-form", className)}
        onSubmit={handleSubmit}
        {...props}
      >
        <div className="ui-newsletter-row">
          <Input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={placeholder}
            aria-label="Email address"
            className="ui-newsletter-input"
          />
          <Button type="submit" variant="primary" loading={pending}>
            {submitLabel}
          </Button>
        </div>
        {hint && <p className="ui-hint">{hint}</p>}
      </form>
    );
  },
);

/* ---------- Platforms ---------- */

export type PlatformId = "windows" | "mac" | "linux";

const PLATFORM_LABEL: Record<PlatformId, string> = {
  windows: "Windows",
  mac: "macOS",
  linux: "Linux",
};

export interface PlatformBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  platform: PlatformId;
  /** Override visible label */
  label?: ReactNode;
}

/** Compact OS badge. */
export const PlatformBadge = forwardRef<HTMLSpanElement, PlatformBadgeProps>(
  function PlatformBadge({ platform, label, className, ...props }, ref) {
    return (
      <span
        ref={ref}
        className={cx("ui-platform-badge", `is-${platform}`, className)}
        {...props}
      >
        {label ?? PLATFORM_LABEL[platform]}
      </span>
    );
  },
);

export interface PlatformAvailabilityProps extends HTMLAttributes<HTMLUListElement> {
  platforms: Array<{
    platform: PlatformId;
    available?: boolean;
    label?: ReactNode;
    href?: string;
  }>;
}

/** Row of platform availability badges / links. */
export function PlatformAvailability({
  platforms,
  className,
  ...props
}: PlatformAvailabilityProps) {
  return (
    <ul className={cx("ui-platform-availability", className)} {...props}>
      {platforms.map((p) => {
        const badge = (
          <PlatformBadge
            platform={p.platform}
            label={p.label}
            className={cx(p.available === false && "is-unavailable")}
          />
        );
        return (
          <li key={p.platform}>
            {p.href && p.available !== false ? <a href={p.href}>{badge}</a> : badge}
          </li>
        );
      })}
    </ul>
  );
}

/* ---------- Product showcase ---------- */

export interface ProductShowcaseProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title?: ReactNode;
  /** Fake window controls */
  chrome?: boolean;
  /** Aspect ratio hint, e.g. "16 / 10" */
  ratio?: string;
}

/** Window chrome around a product screenshot or demo. */
export const ProductShowcase = forwardRef<HTMLDivElement, ProductShowcaseProps>(
  function ProductShowcase(
    { title, chrome = true, ratio, className, style, children, ...props },
    ref,
  ) {
    return (
      <div
        ref={ref}
        className={cx("ui-product-showcase", className)}
        style={ratio ? { ...style, aspectRatio: ratio } : style}
        {...props}
      >
        {chrome && (
          <div className="ui-product-showcase-chrome">
            <span className="ui-product-showcase-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            {title && <span className="ui-product-showcase-title">{title}</span>}
            <Monitor size={12} className="ui-product-showcase-glyph" aria-hidden="true" />
          </div>
        )}
        <div className="ui-product-showcase-body">{children}</div>
      </div>
    );
  },
);

/* ---------- Terminal demo ---------- */

export interface TerminalLine {
  text: ReactNode;
  /** prompt / output / comment / error */
  tone?: "prompt" | "output" | "comment" | "error" | "success";
  prefix?: ReactNode;
}

export interface TerminalDemoProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title?: ReactNode;
  lines: TerminalLine[];
  /** Show blinking caret after the last prompt line */
  cursor?: boolean;
}

/** Fake terminal window for developer-facing heroes. */
export const TerminalDemo = forwardRef<HTMLDivElement, TerminalDemoProps>(
  function TerminalDemo(
    { title = "Terminal", lines, cursor = true, className, ...props },
    ref,
  ) {
    return (
      <div ref={ref} className={cx("ui-terminal-demo", className)} {...props}>
        <div className="ui-terminal-demo-chrome">
          <span className="ui-product-showcase-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="ui-terminal-demo-title">{title}</span>
        </div>
        <pre className="ui-terminal-demo-body">
          {lines.map((line, i) => (
            <code
              key={i}
              className={cx("ui-terminal-line", line.tone && `is-${line.tone}`)}
            >
              {line.prefix !== undefined ? (
                <span className="ui-terminal-prefix">{line.prefix}</span>
              ) : line.tone === "prompt" ? (
                <span className="ui-terminal-prefix">$ </span>
              ) : null}
              {line.text}
              {cursor && i === lines.length - 1 && line.tone === "prompt" && (
                <span className="ui-terminal-caret" aria-hidden="true" />
              )}
            </code>
          ))}
        </pre>
      </div>
    );
  },
);

/* ---------- Changelog ---------- */

export interface ChangelogEntryProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  version: ReactNode;
  date?: ReactNode;
  title?: ReactNode;
  tags?: ReactNode[];
}

/** Single changelog / release note entry. */
export const ChangelogEntry = forwardRef<HTMLElement, ChangelogEntryProps>(
  function ChangelogEntry(
    { version, date, title, tags, className, children, ...props },
    ref,
  ) {
    return (
      <article ref={ref} className={cx("ui-changelog-entry", className)} {...props}>
        <header className="ui-changelog-head">
          <span className="ui-changelog-version">{version}</span>
          {date && <time className="ui-changelog-date">{date}</time>}
          {tags && tags.length > 0 && (
            <div className="ui-changelog-tags">
              {tags.map((t, i) => (
                <span key={i} className="ui-changelog-tag">
                  {t}
                </span>
              ))}
            </div>
          )}
        </header>
        {title && <h3 className="ui-changelog-title">{title}</h3>}
        {children && <div className="ui-changelog-body">{children}</div>}
      </article>
    );
  },
);

/* ---------- Version selector ---------- */

export interface VersionOption {
  value: string;
  label: ReactNode;
  meta?: ReactNode;
}

export interface VersionSelectorProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  versions: VersionOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  label?: string;
}

/** Compact version picker for docs and download pages. */
export function VersionSelector({
  versions,
  value,
  defaultValue,
  onValueChange,
  label = "Version",
  className,
  ...props
}: VersionSelectorProps) {
  const [inner, setInner] = useState(defaultValue ?? versions[0]?.value ?? "");
  const current = value ?? inner;

  return (
    <div className={cx("ui-version-selector", className)} {...props}>
      <label className="ui-version-selector-label">
        <span className="ui-sr-only">{label}</span>
        <select
          className="ui-version-selector-select"
          value={current}
          aria-label={label}
          onChange={(e) => {
            const next = e.target.value;
            if (value === undefined) setInner(next);
            onValueChange?.(next);
          }}
        >
          {versions.map((v) => (
            <option key={v.value} value={v.value}>
              {typeof v.label === "string" || typeof v.label === "number"
                ? v.label
                : v.value}
              {typeof v.meta === "string" ? ` — ${v.meta}` : ""}
            </option>
          ))}
        </select>
        <ChevronDown size={14} className="ui-version-selector-chevron" aria-hidden="true" />
      </label>
    </div>
  );
}

/* ---------- Status timeline ---------- */

export interface StatusTimelineItem {
  title: ReactNode;
  description?: ReactNode;
  time?: ReactNode;
  status?: "complete" | "current" | "upcoming" | "failed";
}

export interface StatusTimelineProps extends HTMLAttributes<HTMLOListElement> {
  items: StatusTimelineItem[];
}

/** Vertical status / incident / rollout timeline. */
export function StatusTimeline({ items, className, ...props }: StatusTimelineProps) {
  return (
    <ol className={cx("ui-status-timeline", className)} {...props}>
      {items.map((item, i) => (
        <li
          key={i}
          className={cx("ui-status-timeline-item", item.status && `is-${item.status}`)}
        >
          <span className="ui-status-timeline-dot" aria-hidden="true" />
          <div className="ui-status-timeline-body">
            <div className="ui-status-timeline-row">
              <span className="ui-status-timeline-title">{item.title}</span>
              {item.time && (
                <time className="ui-status-timeline-time">{item.time}</time>
              )}
            </div>
            {item.description && (
              <p className="ui-status-timeline-desc">{item.description}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ---------- API table ---------- */

export interface ApiTableRow {
  name: ReactNode;
  type?: ReactNode;
  defaultValue?: ReactNode;
  description?: ReactNode;
  required?: boolean;
}

export interface ApiTableProps extends HTMLAttributes<HTMLTableElement> {
  rows: ApiTableRow[];
  /** Column headers; defaults to Name / Type / Default / Description */
  columns?: {
    name?: ReactNode;
    type?: ReactNode;
    defaultValue?: ReactNode;
    description?: ReactNode;
  };
}

/** Simple props / API reference table for docs. */
export function ApiTable({
  rows,
  columns,
  className,
  ...props
}: ApiTableProps) {
  const cols = {
    name: columns?.name ?? "Name",
    type: columns?.type ?? "Type",
    defaultValue: columns?.defaultValue ?? "Default",
    description: columns?.description ?? "Description",
  };
  return (
    <div className="ui-api-table-wrap">
      <table className={cx("ui-api-table", className)} {...props}>
        <thead>
          <tr>
            <th scope="col">{cols.name}</th>
            <th scope="col">{cols.type}</th>
            <th scope="col">{cols.defaultValue}</th>
            <th scope="col">{cols.description}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              <td>
                <code className="ui-api-name">{row.name}</code>
                {row.required && <span className="ui-api-required">Required</span>}
              </td>
              <td>
                {row.type !== undefined ? (
                  <code className="ui-api-type">{row.type}</code>
                ) : (
                  "—"
                )}
              </td>
              <td>
                {row.defaultValue !== undefined ? (
                  <code className="ui-api-default">{row.defaultValue}</code>
                ) : (
                  "—"
                )}
              </td>
              <td className="ui-api-desc">{row.description ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- Doc sidebar ---------- */

export interface DocSidebarLink {
  label: ReactNode;
  href?: string;
  active?: boolean;
  children?: DocSidebarLink[];
}

export interface DocSidebarGroup {
  title?: ReactNode;
  links: DocSidebarLink[];
}

export interface DocSidebarProps extends HTMLAttributes<HTMLElement> {
  groups: DocSidebarGroup[];
  /** Render prop for custom link elements (e.g. router Link) */
  renderLink?: (link: DocSidebarLink, className: string) => ReactNode;
}

function DocSidebarItems({
  links,
  renderLink,
}: {
  links: DocSidebarLink[];
  renderLink?: DocSidebarProps["renderLink"];
}) {
  return (
    <ul className="ui-doc-sidebar-list">
      {links.map((link, i) => {
        const classes = cx("ui-doc-sidebar-link", link.active && "is-active");
        return (
          <li key={i}>
            {renderLink ? (
              renderLink(link, classes)
            ) : link.href ? (
              <a href={link.href} className={classes} aria-current={link.active ? "page" : undefined}>
                {link.label}
              </a>
            ) : (
              <span className={classes}>{link.label}</span>
            )}
            {link.children && link.children.length > 0 && (
              <DocSidebarItems links={link.children} renderLink={renderLink} />
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Nested documentation sidebar navigation. */
export const DocSidebar = forwardRef<HTMLElement, DocSidebarProps>(
  function DocSidebar({ groups, renderLink, className, ...props }, ref) {
    return (
      <nav ref={ref} className={cx("ui-doc-sidebar", className)} {...props}>
        {groups.map((g, i) => (
          <div key={i} className="ui-doc-sidebar-group">
            {g.title && <p className="ui-doc-sidebar-title">{g.title}</p>}
            <DocSidebarItems links={g.links} renderLink={renderLink} />
          </div>
        ))}
      </nav>
    );
  },
);

/* ---------- Install command ---------- */

export interface InstallCommandProps extends HTMLAttributes<HTMLDivElement> {
  command: string;
  label?: ReactNode;
}

/** One-line install command with copy. */
export function InstallCommand({
  command,
  label = "Install",
  className,
  ...props
}: InstallCommandProps) {
  return (
    <div className={cx("ui-install-command", className)} {...props}>
      {label && <span className="ui-install-command-label">{label}</span>}
      <code className="ui-install-command-code ui-mono">{command}</code>
      <CopyButton value={command} label="Copy" variant="ghost" />
    </div>
  );
}
