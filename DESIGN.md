---
version: alpha
name: EBikeReviewLab
description: Clean, technical e-bike review site with cool light surfaces, graphite panels, and one electric lime accent.
x-zsd:
  profile: "0.1"
  kind: project
  source:
    method: hybrid
    captured: 2026-12-29
    paths:
      - design-brief.md
      - app/globals.css
      - app/layout.js
      - components/SiteHeader.js
      - components/articles/ProductArticle.js
      - public/document/Blog ad placement guide.md
  review:
    status: draft
  intent:
    audience: Riders who compare electric bikes and read field-test reviews.
    primary-task: Read a review or guide and follow a preserved link.
    character: Clean test-lab layout, strong type, graphite panels, and eye-catching electric lime actions.
    density: comfortable
    theme: light
    references: []
  preferences:
    must-use:
      - Manrope for all interface and article text.
      - One electric lime accent for primary actions and highlights.
      - Borders and spacing for separation.
    must-avoid:
      - Gradients, glass, glow shadows, and extra accent colors.
      - Oversized rounding and wide-tracked display titles.
      - Content, URL, SEO, or affiliate-link changes.
    preserve:
      - Existing routes, copy, images, and affiliate attributes.
      - Header destinations, forms, deals UI, and sidebar carousel.
  implementation:
    token-source: DESIGN.md
    component-sources:
      - components/SiteHeader.js
      - components/SiteFooter.js
      - components/AnimatedButton.js
      - components/articles/MoneyArticle.js
      - components/articles/ProductArticle.js
      - components/articles/BrandArticle.js
      - components/articles/DealArticle.js
      - components/articles/InformationalMdxArticle.js
      - components/ads/AdSlot.js
    style-sources:
      - app/globals.css
    font-assets:
      - Manrope via next/font
    image-assets:
      - public/
    icon-assets:
      - lucide-react
  unresolved:
    - Table of contents is not added. Existing heading IDs stay unused by a TOC.
    - Missing image files already 404. Do not invent replacements.
    - Expired deal dates stay in content.
    - Dark mode is not in scope.
    - Sticky sidebar on large screens is allowed only if it does not cover article content. Offset is `lg:top-24` so it clears the sticky header.
    - The `npm run lint` script currently fails before linting because ESLint 8 cannot load `eslint.config.mjs` (`eslint/config`). This is pre-existing and was left unchanged.
    - Live 404 preview is blocked by middleware, which 301s unknown paths to `/`. `not-found.js` is restyled; middleware was left unchanged.
    - AdSense slot IDs are not set in `lib/ads.js`. Unset slots stay hidden in production. The mobile anchor ad is off by default.
  layout:
    content-max: 1440px
    reading-max: 68ch
    viewport-min: 320px
  breakpoints:
    sm: 640px
    md: 768px
    lg: 1024px
    xl: 1280px
  ads:
    unit-compact: 300x250
    unit-regular: 336x280
    unit-banner: 728x90
    gutter-bleed: 6px
    sticky-min-height: 820px
  border:
    width-default: 1px
    color-default: "{colors.outline}"
  motion:
    duration-fast: 140ms
    duration-base: 220ms
    duration-slow: 400ms
    easing-standard: "cubic-bezier(0.22, 1, 0.36, 1)"
  accessibility:
    target-min: "{spacing.control-height}"
    focus-width: 2px
    focus-offset: 2px
    focus-color: "{colors.focus}"
colors:
  primary: "#C6F432"
  primary-hover: "#B4E51C"
  on-primary: "#0E1114"
  primary-tint: "#F1FBD6"
  link: "#4A6600"
  focus: "#0E1114"
  surface: "#F4F6F8"
  on-surface: "#0E1114"
  surface-card: "#FFFFFF"
  on-surface-card: "#0E1114"
  surface-muted: "#EAEDF0"
  on-surface-muted: "#5A636E"
  surface-dark: "#0E1114"
  surface-dark-raised: "#1A1F25"
  on-surface-dark: "#FFFFFF"
  on-surface-dark-muted: "#A9B1BB"
  outline-dark: "#2E353D"
  outline: "#D9DEE4"
  error: "#9B2C2C"
  on-error: "#FFFFFF"
typography:
  headline-lg:
    fontFamily: "Manrope, sans-serif"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.02em
  headline-md:
    fontFamily: "Manrope, sans-serif"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: "Manrope, sans-serif"
    fontSize: 22px
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: -0.01em
  body-md:
    fontFamily: "Manrope, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0px
  body-sm:
    fontFamily: "Manrope, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0px
  label-md:
    fontFamily: "Manrope, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0.02em
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  section: 48px
  control-height: 44px
rounded:
  none: 0px
  sm: 4px
  control: 6px
  md: 8px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.control}"
    padding: "{spacing.md}"
    height: "{spacing.control-height}"
  button-primary-hover:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.control}"
    padding: "{spacing.md}"
    height: "{spacing.control-height}"
  button-primary-hover-dark:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.control}"
    padding: "{spacing.md}"
    height: "{spacing.control-height}"
  button-secondary:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.control}"
    padding: "{spacing.md}"
    height: "{spacing.control-height}"
  input:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: "{spacing.md}"
    height: "{spacing.control-height}"
  card:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-surface-card}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "{spacing.xl}"
  article-header:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.headline-lg}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
  table:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
  table-header:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-surface-dark}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
  category-tag:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
  chip:
    backgroundColor: "{colors.primary-tint}"
    textColor: "{colors.link}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
  footer:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-surface-dark-muted}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: "{spacing.section}"
  ad-slot:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
  ad-slot-preview:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
---

# EBikeReviewLab

## Overview

This file records the visual system for the existing EBikeReviewLab site.
Use it to restyle templates and shared components.
Do not change copy, routes, SEO, or affiliate links.

### Implementation

Read `x-zsd.implementation` before UI changes.
Reuse the listed components.
Put values in the front matter and rules in this body.

## Colors

- `primary`: Use for primary actions, rating fills, and highlights. Use it for accent text only on `surface-dark`.
- `primary-hover`: Use for primary action hover on `surface-dark`.
- `on-primary`: Use for text and icons on `primary`.
- `primary-tint`: Use for success messages and quiet chips.
- `link`: Use for links and accent text on light surfaces.
- `focus`: Use for the focus outline on light surfaces.
- `surface`: Use for the page background.
- `on-surface`: Use for body and heading text on the page.
- `surface-card`: Use for the header, cards, tables, and menus.
- `on-surface-card`: Use for text on cards.
- `surface-muted`: Use for quiet grouped regions.
- `on-surface-muted`: Use for secondary text and captions.
- `surface-dark`: Use for the footer, newsletter panel, table headers, and category tags.
- `surface-dark-raised`: Use for panels inside dark areas.
- `on-surface-dark`: Use for text on dark surfaces.
- `on-surface-dark-muted`: Use for secondary text on dark surfaces.
- `outline-dark`: Use for dividers on dark surfaces.
- `outline`: Use for borders and dividers.
- `error`: Use for error text and invalid fields.
- `on-error`: Use for text on error surfaces.

Do not use `primary` for text on light surfaces.

### Dark surfaces

Wrap dark panels in the `.surface-dark` class in `app/globals.css`.
It switches text, borders, links, and focus to their dark values.
Wrap a light box inside a dark panel in `.surface-light`.
Use `.on-dark` for deal panels that keep fixed colors.

## Typography

- `headline-lg`: Use for the page H1.
- `headline-md`: Use for H2 section titles.
- `headline-sm`: Use for H3 titles.
- `body-md`: Use for article paragraphs.
- `body-sm`: Use for card text, tables, and UI copy.
- `label-md`: Use for buttons, nav, and category labels.

Keep one H1 on each page.
Do not use Inter or wide letter-spacing on section titles.

## Layout

Keep the existing `1440px` page shell and current padding steps.
Use `reading-max` for article body text.
Use `section` between major homepage and article blocks.
Keep pointer targets at least `control-height`.

### Responsive behavior

Below `md`, stack article content and the sidebar.
Keep comparison and deal tables in a labeled horizontal scroll region.
Keep the action column reachable.
Wrap breadcrumbs.
Support `viewport-min` without page-level horizontal scrolling.

## Elevation & Depth

Use surface contrast and `outline` borders.
Do not use drop shadows.

## Shapes

- `none`: Use for full-width regions.
- `sm`: Use for inputs and chips.
- `control`: Use for buttons.
- `md`: Use for cards, images, and tables.

## Components

### Button

Use `button-primary` for affiliate and primary actions.
Use `button-secondary` for internal secondary actions.
Keep one accessible name for each button.
Use bold labels for buttons.
Use the `.btn-primary` and `.btn-secondary` classes for standalone buttons.

- Give primary buttons a thin `on-surface` edge on light surfaces.
- Keep table buttons compact and on one line.
- On hover and focus, use `button-primary-hover`. The fill sweeps in from the left.
- On press, scale the button down slightly.
- Run `onClick` handlers in every motion mode.
- On `surface-dark`, hover uses `button-primary-hover-dark`.
- On hover, fill `button-secondary` with `on-surface`.
- On focus, use the Accessibility focus rules.
- Keep affiliate `href`, `rel`, and `target` unchanged.

### Input

Use `input` for newsletter, contact, and search fields.
Keep a visible label.

### Card

Use `card` for article cards, sidebar groups, and review blocks.
Keep titles as links when the current card is a link.

Use `.m-card`, `.m-zoom`, and `.m-title` for article cards.
On hover and focus, zoom the image, darken the border, and underline the title.
Do not clip the focus outline of a card link.
On category cards, hover and focus reveal the photo behind a dark overlay. Keep the text fixed.

### Table

Use `table` for comparison, deal, and specification tables.
Use `table-header` for comparison and deal table headers.
Use `on-surface` for rating stars on light surfaces.
Use a `primary` fill on a `surface-dark` track for rating bars.
Do not use gradient headers.

### Article header

Use `article-header` for breadcrumbs, H1, dek, byline, and hero image.
Show product introduction text one time.
Underline inline article links.

### Category tag

Use `category-tag` for article category tags.

### Chip

Use `chip` for deal promo labels.

### Footer

Use `footer` for the site footer.
On hover, footer links use `primary`.

### Ad slot

Use `ad-slot` on home, category, and article pages.
Put one ad mid-article, except on deal pages, and one after the body, with `section` clearance.
Use `unit-compact` below `sm` and `unit-regular` from `sm`.
From the `xl` breakpoint, put one `unit-compact` ad below the sidebar About card with `spacing.xl` clearance.

On listing pages, put up to two ads between content blocks. Use `unit-banner` there from `lg`.
Frame slots with `outline` rules and label them "Advertisements".
Reserve the unit size. At `viewport-min`, use `gutter-bleed`.
Below `sticky-min-height`, do not pin a sidebar with an ad.

Use `ad-slot-preview` for a sample ad in development.
Below `md`, an optional Google anchor ad can show.

## Do's and Don'ts

- Do use named tokens for repeated values.
- Do preserve affiliate attributes and existing copy.
- Do keep FAQ, carousel, form, and deal behavior.
- Do not introduce a second accent color.
- Do not hide keyboard focus.
- Do not rewrite article content.
- Do not add placeholder images when a file is missing.
- Do not crop, round, animate, or accent ads.

## Motion

Motion feels like smooth pedal assist: an immediate response, a short forward push, and a soft stop.
Use `easing-standard` for movement.

- `duration-fast`: Use for color and press changes.
- `duration-base`: Use for controls, menus, and entrances.
- `duration-slow`: Use for images and the hero settle.

- Keep text in place. Move only arrows, indicators, fills, and images.
- Move arrows forward by a small step. Zoom card images slightly.
- Do not use bounce, tilt, looping decoration, or rolling text.
- Do not animate article body text, headings, or tables into view.
- Apply hover motion only on devices with a mouse.
- Give keyboard focus the same feedback as hover.
- Keep all content visible without hover.
- Use native page scrolling.
- With reduced motion, skip movement and entrances. Color and focus feedback remain.

## Iconography

Keep Lucide icons.
Give icon-only controls an accessible name.

## Imagery

Keep existing image paths and alt text.
Use `rounded.md` for article and card images.
Do not replace missing files.
Show the footer logo in white with a CSS filter.

## Accessibility

Keep keyboard order aligned with the reading order.
Use the recorded focus outline.
On `surface-dark`, use `primary` for the focus outline.
Check text contrast on `surface` and `surface-card`.

These ratios come from the opaque token values:

- `on-primary` on `primary`: 14.8:1.
- `on-primary` on `primary-hover`: 12.8:1.
- `link` on `surface-muted`: 5.6:1. Other light surfaces are higher.
- `on-surface-muted` on `surface-muted`: 5.2:1.
- `on-surface-dark-muted` on `surface-dark-raised`: 7.6:1.
Keep table scroll regions usable on small screens.
