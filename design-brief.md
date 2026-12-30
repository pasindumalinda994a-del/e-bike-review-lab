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

- Add Google AdSense placements to the homepage, category pages, and all article pages. Keep contact, newsletter, about, privacy, terms, and 404 pages ad-free. Show sample ads in development and hide each live placement until its slot ID is set. The developer selected this on 29 December 2026.
- Follow the starter layout in `public/document/Blog ad placement guide.md` (29 December 2026): one in-post ad, one end-of-post ad, one desktop sidebar ad, and one closable mobile sticky banner.
- Use Google's bottom anchor ad for the mobile sticky banner, off by default behind a config switch. AdSense permits custom sticky ads only on desktop (https://support.google.com/adsense/answer/10734935). The developer selected this on 29 December 2026.
- Put the mid-article ad after the first H2 section in guides, after the third product in buying guides, after the introduction in product reviews, and after Price and Value in brand reviews. Deal pages have no mid-article ad. Keep ads clear of affiliate buttons.
- On the homepage, put ads before categories and before the newsletter. On category pages, put one after the sixth card when there are at least nine posts and one below the grid. Use a 728x90 banner on these pages from 1024px.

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
- AdSense slot IDs for the in-post, end-of-post, sidebar, mid-page, and bottom placements are not supplied yet.
