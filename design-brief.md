# EBikeReviewLab design brief

## Audience

Riders who compare electric bikes, read field-test reviews, and use buying guides.

Source: developer brief, 29 December 2026. Site tagline in `lib/seo.js`.

## Primary task

Read reviews and buying guides, then follow a preserved affiliate or internal link.

Source: developer brief. Existing article templates and affiliate CTAs.

## Developer selections

- Upgrade the visual design of the existing site. Do not rebuild it.
- Keep Next.js, routes, slugs, SEO metadata, JSON-LD, content, and affiliate links.
- Use a premium editorial character: clean layout, strong type, intentional whitespace.
- Use a clean, technical e-bike test-lab character with electric lime and graphite. The developer selected this on 29 December 2026 to replace beige and forest green.
- Use cool light surfaces for reading and graphite panels for emphasis.
- Make primary buttons eye-catching: electric lime `#C6F432` with graphite text.
- Use `#4A6600`, a darker shade of the same lime, for links and accent text on light surfaces.
- Keep Manrope as the only type family.
- Remove generic patterns: gradients, glass, glow shadows, extra accents, oversized rounding, and wide-tracked Inter titles.
- Improve article reading, tables, cards, navigation, and responsive layouts.
- Use restrained motion that feels like smooth electric pedal assist. Reading comes first. The developer requested this on 29 December 2026.
- Keep text still. Move only arrows, indicators, fills, and images.
- Build interactions in CSS and use native scrolling. The `gsap` and `lenis` packages stay installed.
- Presentation-only fixes: duplicate product intro, mobile comparison CTAs, button accessible names, model-name split, wrapping breadcrumbs, nested `main`.

## Preserve

- Logo, photography, and existing copy. The footer shows the same logo in white with a CSS filter.
- Header destinations, reviews menu, newsletter, contact form, deals UI, and sidebar carousel.
- Lucide icons.

## Must avoid

- Content rewrites, fabricated product facts, or new image assets.
- New dependencies.
- A second accent color.
- Decorative effects that compete with article content.

## Proposed

None. The approved plan records the palette, type, radius, and spacing values.

## Unresolved

- A table of contents is not added. Existing heading IDs stay in place.
- Missing image files already 404. Do not invent replacements.
- Expired deal dates stay in content.
- Dark mode is not in scope.
- Sticky sidebar on large screens is allowed only if it does not cover article content.
