import {
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { Check, X } from "lucide-react";
import { cx } from "../lib/utils";
import { Accordion, type AccordionItem } from "./data";

/* ---------- Shared helpers ---------- */

function SectionInner({
  className,
  children,
  narrow,
}: {
  className?: string;
  children: ReactNode;
  narrow?: boolean;
}) {
  return (
    <div className={cx("ui-section-inner", narrow && "is-narrow", className)}>
      {children}
    </div>
  );
}

function SectionCopy({
  eyebrow,
  title,
  description,
  actions,
  meta,
  titleAs: Tag = "h2",
  className,
}: {
  eyebrow?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  meta?: ReactNode;
  titleAs?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <div className={cx("ui-section-copy", className)}>
      {eyebrow && <p className="ui-eyebrow">{eyebrow}</p>}
      {title !== undefined && title !== null && title !== "" && (
        <Tag className="ui-section-title">{title}</Tag>
      )}
      {description && <p className="ui-section-desc">{description}</p>}
      {meta && <div className="ui-section-meta">{meta}</div>}
      {actions && <div className="ui-section-actions">{actions}</div>}
    </div>
  );
}

/* ---------- Hero ---------- */

export interface HeroSectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  variant?: "product" | "split" | "shader" | "editorial" | "bleed" | "terminal" | "release";
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  media?: ReactNode;
  meta?: ReactNode;
}

/** Marketing hero with layout variants for product, brand, and release pages. */
export const HeroSection = forwardRef<HTMLElement, HeroSectionProps>(
  function HeroSection(
    {
      variant = "product",
      eyebrow,
      title,
      description,
      actions,
      media,
      meta,
      className,
      children,
      ...props
    },
    ref,
  ) {
    const copy = (
      <SectionCopy
        eyebrow={eyebrow}
        title={title}
        description={description}
        actions={actions}
        meta={meta}
        titleAs="h1"
        className="ui-hero-copy"
      />
    );

    return (
      <section
        ref={ref}
        className={cx("ui-hero", `is-${variant}`, className)}
        {...props}
      >
        {variant === "shader" && (
          <div className="ui-hero-shader" aria-hidden={children ? undefined : true}>
            {children}
          </div>
        )}
        {variant === "bleed" ? (
          <div className="ui-hero-bleed">
            {media && <div className="ui-hero-media">{media}</div>}
            <SectionInner className="ui-hero-bleed-inner">{copy}</SectionInner>
          </div>
        ) : variant === "split" || variant === "terminal" ? (
          <SectionInner className="ui-hero-split">
            {copy}
            {(media || (variant === "terminal" && children)) && (
              <div className="ui-hero-media">{media ?? children}</div>
            )}
          </SectionInner>
        ) : variant === "editorial" ? (
          <SectionInner narrow className="ui-hero-editorial">
            {copy}
            {media && <div className="ui-hero-media">{media}</div>}
            {children}
          </SectionInner>
        ) : variant === "release" ? (
          <SectionInner className="ui-hero-release">
            <div className="ui-hero-release-main">
              {copy}
              {children}
            </div>
            {media && <div className="ui-hero-media">{media}</div>}
          </SectionInner>
        ) : variant === "shader" ? (
          <SectionInner className="ui-hero-shader-content">{copy}</SectionInner>
        ) : (
          <SectionInner className="ui-hero-product">
            {copy}
            {media && <div className="ui-hero-media">{media}</div>}
            {children}
          </SectionInner>
        )}
      </section>
    );
  },
);

/* ---------- Feature ---------- */

export interface FeatureItem {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  media?: ReactNode;
}

export interface FeatureSectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  variant?: "grid" | "alternating" | "list" | "spotlight";
  eyebrow?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  items: FeatureItem[];
}

/** Feature showcase: grid, alternating rows, compact list, or spotlight. */
export const FeatureSection = forwardRef<HTMLElement, FeatureSectionProps>(
  function FeatureSection(
    {
      variant = "grid",
      eyebrow,
      title,
      description,
      items,
      className,
      ...props
    },
    ref,
  ) {
    return (
      <section
        ref={ref}
        className={cx("ui-feature-section", `is-${variant}`, className)}
        {...props}
      >
        <SectionInner>
          {(eyebrow || title || description) && (
            <SectionCopy
              eyebrow={eyebrow}
              title={title}
              description={description}
              className="ui-feature-section-intro"
            />
          )}
          <div className="ui-feature-section-items">
            {items.map((item, i) => (
              <article
                key={i}
                className={cx(
                  "ui-feature-item",
                  variant === "alternating" && i % 2 === 1 && "is-reverse",
                  variant === "spotlight" && i === 0 && "is-spotlight",
                )}
              >
                {item.media && <div className="ui-feature-item-media">{item.media}</div>}
                <div className="ui-feature-item-body">
                  {item.icon && <div className="ui-feature-item-icon">{item.icon}</div>}
                  <h3 className="ui-feature-item-title">{item.title}</h3>
                  {item.description && (
                    <p className="ui-feature-item-desc">{item.description}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </SectionInner>
      </section>
    );
  },
);

/* ---------- Stats ---------- */

export interface StatItem {
  value: ReactNode;
  label: ReactNode;
  delta?: ReactNode;
  /** Positive / negative visual for the delta */
  trend?: "up" | "down" | "flat";
}

export interface StatsSectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  eyebrow?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  items: StatItem[];
}

/** Large numbers with labels and optional deltas. */
export const StatsSection = forwardRef<HTMLElement, StatsSectionProps>(
  function StatsSection(
    { eyebrow, title, description, items, className, ...props },
    ref,
  ) {
    return (
      <section ref={ref} className={cx("ui-stats-section", className)} {...props}>
        <SectionInner>
          {(eyebrow || title || description) && (
            <SectionCopy
              eyebrow={eyebrow}
              title={title}
              description={description}
              className="ui-stats-section-intro"
            />
          )}
          <dl className="ui-stats-section-grid">
            {items.map((item, i) => (
              <div key={i} className="ui-stat">
                <dt className="ui-stat-label">{item.label}</dt>
                <dd className="ui-stat-value">{item.value}</dd>
                {item.delta !== undefined && (
                  <dd
                    className={cx(
                      "ui-stat-delta",
                      item.trend && `is-${item.trend}`,
                    )}
                  >
                    {item.delta}
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </SectionInner>
      </section>
    );
  },
);

/* ---------- Testimonial ---------- */

export interface TestimonialSectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  quote: ReactNode;
  author: ReactNode;
  /** Author title / company (not the ARIA role attribute) */
  authorRole?: ReactNode;
  avatar?: ReactNode;
  logo?: ReactNode;
}

/** Quote with attribution; optional avatar or logo. */
export const TestimonialSection = forwardRef<HTMLElement, TestimonialSectionProps>(
  function TestimonialSection(
    { quote, author, authorRole, avatar, logo, className, ...props },
    ref,
  ) {
    return (
      <section ref={ref} className={cx("ui-testimonial-section", className)} {...props}>
        <SectionInner narrow>
          <blockquote className="ui-testimonial">
            {logo && <div className="ui-testimonial-logo">{logo}</div>}
            <p className="ui-testimonial-quote">{quote}</p>
            <footer className="ui-testimonial-author">
              {avatar}
              <div>
                <cite className="ui-testimonial-name">{author}</cite>
                {authorRole && <span className="ui-testimonial-role">{authorRole}</span>}
              </div>
            </footer>
          </blockquote>
        </SectionInner>
      </section>
    );
  },
);

/* ---------- Pricing ---------- */

export interface PricingPlan {
  name: ReactNode;
  price: ReactNode;
  period?: ReactNode;
  description?: ReactNode;
  features: ReactNode[];
  action?: ReactNode;
  highlighted?: boolean;
  badge?: ReactNode;
}

export interface PricingSectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  eyebrow?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  plans: PricingPlan[];
}

/** Pricing cards with an optional highlighted plan. */
export const PricingSection = forwardRef<HTMLElement, PricingSectionProps>(
  function PricingSection(
    { eyebrow, title, description, plans, className, ...props },
    ref,
  ) {
    return (
      <section ref={ref} className={cx("ui-pricing-section", className)} {...props}>
        <SectionInner>
          {(eyebrow || title || description) && (
            <SectionCopy
              eyebrow={eyebrow}
              title={title}
              description={description}
              className="ui-pricing-section-intro"
            />
          )}
          <div className="ui-pricing-grid">
            {plans.map((plan, i) => (
              <article
                key={i}
                className={cx("ui-pricing-card", plan.highlighted && "is-highlighted")}
              >
                <header className="ui-pricing-head">
                  <div className="ui-pricing-name-row">
                    <h3 className="ui-pricing-name">{plan.name}</h3>
                    {plan.badge && <span className="ui-pricing-badge">{plan.badge}</span>}
                  </div>
                  {plan.description && (
                    <p className="ui-pricing-desc">{plan.description}</p>
                  )}
                  <div className="ui-pricing-price">
                    <span className="ui-pricing-amount">{plan.price}</span>
                    {plan.period && (
                      <span className="ui-pricing-period">{plan.period}</span>
                    )}
                  </div>
                </header>
                <ul className="ui-pricing-features">
                  {plan.features.map((f, fi) => (
                    <li key={fi}>
                      <Check size={14} aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                {plan.action && <div className="ui-pricing-action">{plan.action}</div>}
              </article>
            ))}
          </div>
        </SectionInner>
      </section>
    );
  },
);

/* ---------- Comparison ---------- */

export interface ComparisonRow {
  feature: ReactNode;
  /** Cell values aligned to columns; boolean renders check/x */
  values: Array<ReactNode | boolean>;
}

export interface ComparisonSectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  eyebrow?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  columns: ReactNode[];
  rows: ComparisonRow[];
}

/** Feature comparison table across plans or products. */
export const ComparisonSection = forwardRef<HTMLElement, ComparisonSectionProps>(
  function ComparisonSection(
    { eyebrow, title, description, columns, rows, className, ...props },
    ref,
  ) {
    return (
      <section ref={ref} className={cx("ui-comparison-section", className)} {...props}>
        <SectionInner>
          {(eyebrow || title || description) && (
            <SectionCopy
              eyebrow={eyebrow}
              title={title}
              description={description}
              className="ui-comparison-section-intro"
            />
          )}
          <div className="ui-comparison-scroll">
            <table className="ui-comparison-table">
              <thead>
                <tr>
                  <th scope="col" className="ui-comparison-feature-col">
                    Feature
                  </th>
                  {columns.map((col, i) => (
                    <th key={i} scope="col">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i}>
                    <th scope="row">{row.feature}</th>
                    {row.values.map((val, vi) => (
                      <td key={vi}>
                        {typeof val === "boolean" ? (
                          val ? (
                            <Check
                              size={16}
                              className="ui-comparison-yes"
                              aria-label="Included"
                            />
                          ) : (
                            <X
                              size={16}
                              className="ui-comparison-no"
                              aria-label="Not included"
                            />
                          )
                        ) : (
                          val
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionInner>
      </section>
    );
  },
);

/* ---------- FAQ ---------- */

export interface FAQSectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  eyebrow?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  items: AccordionItem[];
  /** Allow several answers open at once */
  multiple?: boolean;
}

/** Accordion FAQ block. */
export const FAQSection = forwardRef<HTMLElement, FAQSectionProps>(
  function FAQSection(
    { eyebrow, title, description, items, multiple, className, ...props },
    ref,
  ) {
    return (
      <section ref={ref} className={cx("ui-faq-section", className)} {...props}>
        <SectionInner narrow>
          {(eyebrow || title || description) && (
            <SectionCopy
              eyebrow={eyebrow}
              title={title}
              description={description}
              className="ui-faq-section-intro"
            />
          )}
          <Accordion items={items} multiple={multiple} className="ui-faq-accordion" />
        </SectionInner>
      </section>
    );
  },
);

/* ---------- CTA ---------- */

export interface CTASectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  variant?: "centered" | "split" | "banner";
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  media?: ReactNode;
}

/** Closing call-to-action; centered, split, or banner. */
export const CTASection = forwardRef<HTMLElement, CTASectionProps>(
  function CTASection(
    {
      variant = "centered",
      eyebrow,
      title,
      description,
      actions,
      media,
      className,
      ...props
    },
    ref,
  ) {
    return (
      <section
        ref={ref}
        className={cx("ui-cta-section", `is-${variant}`, className)}
        {...props}
      >
        <SectionInner className="ui-cta-inner">
          <SectionCopy
            eyebrow={eyebrow}
            title={title}
            description={description}
            actions={actions}
            className="ui-cta-copy"
          />
          {media && variant === "split" && (
            <div className="ui-cta-media">{media}</div>
          )}
        </SectionInner>
      </section>
    );
  },
);

/* ---------- Download ---------- */

export interface DownloadPlatform {
  name: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  action: ReactNode;
  available?: boolean;
}

export interface DownloadSectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  eyebrow?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  platforms: DownloadPlatform[];
}

/** Platform download buttons for desktop clients. */
export const DownloadSection = forwardRef<HTMLElement, DownloadSectionProps>(
  function DownloadSection(
    { eyebrow, title, description, platforms, className, ...props },
    ref,
  ) {
    return (
      <section ref={ref} className={cx("ui-download-section", className)} {...props}>
        <SectionInner>
          {(eyebrow || title || description) && (
            <SectionCopy
              eyebrow={eyebrow}
              title={title}
              description={description}
              className="ui-download-section-intro"
            />
          )}
          <ul className="ui-download-platforms">
            {platforms.map((p, i) => (
              <li
                key={i}
                className={cx(
                  "ui-download-platform",
                  p.available === false && "is-unavailable",
                )}
              >
                {p.icon && <span className="ui-download-icon">{p.icon}</span>}
                <div className="ui-download-text">
                  <span className="ui-download-name">{p.name}</span>
                  {p.description && (
                    <span className="ui-download-desc">{p.description}</span>
                  )}
                </div>
                <div className="ui-download-action">{p.action}</div>
              </li>
            ))}
          </ul>
        </SectionInner>
      </section>
    );
  },
);

/* ---------- Announcement ---------- */

export interface AnnouncementSectionProps extends HTMLAttributes<HTMLElement> {
  label?: ReactNode;
  href?: string;
  action?: ReactNode;
}

/** Slim release/news strip above or below the fold. */
export const AnnouncementSection = forwardRef<HTMLElement, AnnouncementSectionProps>(
  function AnnouncementSection(
    { label, href, action, className, children, ...props },
    ref,
  ) {
    const body = (
      <>
        {label && <span className="ui-announcement-label">{label}</span>}
        <span className="ui-announcement-text">{children}</span>
        {action}
      </>
    );
    return (
      <aside ref={ref} className={cx("ui-announcement-section", className)} {...props}>
        <SectionInner className="ui-announcement-inner">
          {href ? (
            <a href={href} className="ui-announcement-link">
              {body}
            </a>
          ) : (
            <div className="ui-announcement-link">{body}</div>
          )}
        </SectionInner>
      </aside>
    );
  },
);

/* ---------- Editorial ---------- */

export interface EditorialSectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  eyebrow?: ReactNode;
  title?: ReactNode;
  rail?: ReactNode;
  children: ReactNode;
}

/** Long-form layout: sticky left rail + reading body. */
export const EditorialSection = forwardRef<HTMLElement, EditorialSectionProps>(
  function EditorialSection(
    { eyebrow, title, rail, className, children, ...props },
    ref,
  ) {
    return (
      <section ref={ref} className={cx("ui-editorial-section", className)} {...props}>
        <SectionInner className="ui-editorial-grid">
          <aside className="ui-editorial-rail">
            {eyebrow && <p className="ui-eyebrow">{eyebrow}</p>}
            {title && <h2 className="ui-editorial-rail-title">{title}</h2>}
            {rail}
          </aside>
          <div className="ui-editorial-body">{children}</div>
        </SectionInner>
      </section>
    );
  },
);

/* ---------- Ecosystem ---------- */

export interface EcosystemProduct {
  name: ReactNode;
  description?: ReactNode;
  href?: string;
  icon?: ReactNode;
  meta?: ReactNode;
}

export interface EcosystemSectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  eyebrow?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  products: EcosystemProduct[];
}

/** Product cards for Launcher, ID, Stream, GameTools, and peers. */
export const EcosystemSection = forwardRef<HTMLElement, EcosystemSectionProps>(
  function EcosystemSection(
    { eyebrow, title, description, products, className, ...props },
    ref,
  ) {
    return (
      <section ref={ref} className={cx("ui-ecosystem-section", className)} {...props}>
        <SectionInner>
          {(eyebrow || title || description) && (
            <SectionCopy
              eyebrow={eyebrow}
              title={title}
              description={description}
              className="ui-ecosystem-section-intro"
            />
          )}
          <div className="ui-ecosystem-grid">
            {products.map((p, i) => {
              const inner = (
                <>
                  {p.icon && <div className="ui-ecosystem-icon">{p.icon}</div>}
                  <h3 className="ui-ecosystem-name">{p.name}</h3>
                  {p.description && (
                    <p className="ui-ecosystem-desc">{p.description}</p>
                  )}
                  {p.meta && <div className="ui-ecosystem-meta">{p.meta}</div>}
                </>
              );
              return p.href ? (
                <a key={i} href={p.href} className="ui-ecosystem-card">
                  {inner}
                </a>
              ) : (
                <div key={i} className="ui-ecosystem-card">
                  {inner}
                </div>
              );
            })}
          </div>
        </SectionInner>
      </section>
    );
  },
);

/* ---------- Doc nav shell ---------- */

export interface DocNavSectionProps extends HTMLAttributes<HTMLElement> {
  sidebar: ReactNode;
  sidebarLabel?: string;
}

/** Docs layout shell: sidebar + content. */
export const DocNavSection = forwardRef<HTMLElement, DocNavSectionProps>(
  function DocNavSection(
    {
      sidebar,
      sidebarLabel = "Documentation",
      className,
      children,
      ...props
    },
    ref,
  ) {
    return (
      <section ref={ref} className={cx("ui-doc-nav-section", className)} {...props}>
        <div className="ui-doc-nav-shell">
          <nav className="ui-doc-nav-sidebar" aria-label={sidebarLabel}>
            {sidebar}
          </nav>
          <div className="ui-doc-nav-content">{children}</div>
        </div>
      </section>
    );
  },
);

/* ---------- Footer mega ---------- */

export interface FooterLinkGroup {
  title: ReactNode;
  links: { label: ReactNode; href: string }[];
}

export interface FooterMegaProps extends HTMLAttributes<HTMLElement> {
  brand?: ReactNode;
  description?: ReactNode;
  groups: FooterLinkGroup[];
  bottom?: ReactNode;
  social?: ReactNode;
}

/** Rich marketing footer with ecosystem link columns. */
export const FooterMega = forwardRef<HTMLElement, FooterMegaProps>(
  function FooterMega(
    { brand, description, groups, bottom, social, className, children, ...props },
    ref,
  ) {
    return (
      <footer ref={ref} className={cx("ui-footer-mega", className)} {...props}>
        <SectionInner>
          <div className="ui-footer-mega-top">
            <div className="ui-footer-mega-brand">
              {brand}
              {description && <p className="ui-footer-mega-desc">{description}</p>}
              {social && <div className="ui-footer-mega-social">{social}</div>}
              {children}
            </div>
            <div className="ui-footer-mega-groups">
              {groups.map((g, i) => (
                <nav key={i} className="ui-footer-mega-group" aria-label={typeof g.title === "string" ? g.title : undefined}>
                  <h3 className="ui-footer-mega-group-title">{g.title}</h3>
                  <ul>
                    {g.links.map((link, li) => (
                      <li key={li}>
                        <a href={link.href}>{link.label}</a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          </div>
          {bottom && <div className="ui-footer-mega-bottom">{bottom}</div>}
        </SectionInner>
      </footer>
    );
  },
);
