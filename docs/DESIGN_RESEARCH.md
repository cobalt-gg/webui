# Cobalt Web — Design Research

Findings from studying contemporary product marketing sites, design systems, and experimental web experiences. Used to shape Cobalt’s web visual language without cloning any single reference.

Cobalt should feel like a **modern software company that happens to operate in gaming** — premium, restrained, confident. Dark graphite surfaces, intentional Cobalt accent, Grain Gradient wave as the signature atmosphere.

Official brand values come from [`brand.cobalt`](https://github.com/cobalt-gg/brand.cobalt): graphite `#0e0e0d`, cobalt `#3b4275` / `#8b93c9`, Geist + JetBrains Mono.

---

## Primary references

### [Linear](https://linear.app/)
**Inspiration:** Marketing typography scale, sticky translucent nav, product showcases with precise alignment, editorial left-aligned heroes, restrained motion.

- Large headlines with tight tracking (−0.03em range)
- Generous vertical rhythm; sections breathe
- Product UI demos framed, not floating cards everywhere
- Nav: blur + hairline border, not heavy chrome

**Cobalt takeaway:** Hero and feature sections default left-aligned; product demos sit in `ProductWindow` frames; gallery/marketing headers use blur + subtle border.

### [Paper Shaders — Grain Gradient](https://shaders.paper.design/grain-gradient)
**Inspiration:** Signature Cobalt background. Wave shape, fine grain, controllable softness/intensity.

- Procedural, GPU-based atmosphere instead of static CSS gradients
- Masking and opacity keep the effect selective

**Cobalt takeaway:** `@paper-design/shaders-react` `GrainGradient` with Cobalt brand colors; presets (`signature`, `ambient`, `hero`, `horizon`, `spotlight`, `monochrome`, `light`, `static`); playground for authoring configs; reduced-motion → static frame.

### [HERE Design](https://design.here/)
**Inspiration:** Creative direction confidence — typography as the primary visual, sparse supporting art.

**Cobalt takeaway:** Editorial hero variant; avoid decorating every section.

### [shadcn/ui](https://ui.shadcn.com/) + [Radix](https://www.radix-ui.com/)
**Inspiration:** Composition model, accessibility primitives, documented variants — **not** the default visual skin.

**Cobalt takeaway:** Keep Radix behavior; completely restyle. Avoid generic dashboard card grids as the marketing look.

### [Vercel](https://vercel.com/)
**Inspiration:** Developer-oriented grids, monospace accents for technical moments, clean comparison layouts.

**Cobalt takeaway:** Terminal demo hero; docs/API tables; installation command blocks.

### [Stripe](https://stripe.com/)
**Inspiration:** Product storytelling — interactive demos that explain by showing.

**Cobalt takeaway:** Alternating feature sections with real screenshots; restrained interactive demos.

### [Resend](https://resend.com/)
**Inspiration:** Dark surfaces, quiet luxury, typography-first, subtle glow avoidance.

**Cobalt takeaway:** Near-black graphite, soft borders, no neon.

### [Raycast](https://raycast.com/) / [Zed](https://zed.dev/)
**Inspiration:** Desktop-app marketing: keyboard-first cues, command palette moments, software-as-craft.

**Cobalt takeaway:** `Kbd`, command palette demos, download/platform sections.

### [Arc](https://arc.net/)
**Inspiration:** Brand personality without childish gaming tropes; memorable product presentation.

**Cobalt takeaway:** Distinct Cobalt voice (from brand guidelines) + distinctive shader atmosphere.

### [Apple](https://www.apple.com/)
**Inspiration:** Product-focused hierarchy; one idea per viewport; photography/product as hero plane.

**Cobalt takeaway:** Full-bleed and product heroes; don’t pack stats into the first viewport.

### [Framer](https://www.framer.com/)
**Inspiration:** Motion as hierarchy — purposeful entrances, not perpetual decoration.

**Cobalt takeaway:** Short flat easings already in tokens; shader motion is slow and continuous only where intentional.

### [Awwwards](https://www.awwwards.com/) / [Lapa Ninja](https://www.lapa.ninja/) / [Godly](https://godly.website/)
**Inspiration:** Contemporary landing composition, experimental layouts as **reference only**.

**Cobalt takeaway:** Steal structure ideas; reject trend clichés (bento overload, badge clusters, purple glow).

### [Mobbin](https://mobbin.com/)
**Inspiration:** Mobile/desktop interface patterns for forms, sheets, nav.

**Cobalt takeaway:** Existing component library patterns stay practical and accessible.

### [Aceternity](https://ui.aceternity.com/) / [Magic UI](https://magicui.design/)
**Inspiration:** Experimental motion components — use sparingly as technique references.

**Cobalt takeaway:** Prefer one signature effect (grain wave) over a pile of demos.

---

## Cross-cutting decisions

| Area | Decision |
| --- | --- |
| Typography | Geist 400/500/600 + JetBrains Mono; display sizes via clamp; tight tracking on large type |
| Color | Warm graphite hierarchy; cobalt only for meaning; status colors only when semantic |
| Surfaces | Dark-first; hairline borders; minimal radii on marketing |
| Background | Grain Gradient wave, masked, selective — not wallpaper everywhere |
| Layout | Strong grid, left-aligned marketing, generous negative space |
| Animation | Short UI motion; slow shader drift; honor `prefers-reduced-motion` |
| Components | Radix/shadcn architecture, Cobalt skin |
| Avoid | Neon gaming, glassmorphism soup, pill clusters, generic AI landing layouts, centered-everything |

---

## Additional sites reviewed

- [Raycast Store](https://www.raycast.com/store) — extension gallery density vs. Cobalt library restraint
- [Cursor](https://cursor.com/) — developer product storytelling
- [Notion](https://www.notion.so/) — soft product explainer pacing
- [Anthropic](https://www.anthropic.com/) — calm dark editorial tech marketing

---

*Research informs `docs/` and the Foundations / Research views in the gallery site. Brand tokens remain the source of truth for hex values.*
