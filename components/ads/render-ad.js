import AdSlot from "@/components/ads/AdSlot";
import { isAdEnabled } from "@/lib/ads";

/**
 * Returns a slot element, or null when the placement is off.
 * Keyed by page so client navigation requests a fresh ad unit.
 * `layout` is "guide" for MDX guides and "sectioned" for other articles.
 */
export function renderAd(placement, pageKey, layout = "sectioned") {
  if (!isAdEnabled(placement)) return null;

  return (
    <AdSlot
      key={`${pageKey}-${placement}`}
      placement={placement}
      layout={layout}
    />
  );
}

/** Listing slot placed between full-width page sections. */
export function renderPageAd(placement, pageKey) {
  const ad = renderAd(placement, pageKey);
  return ad ? <div className="ad-slot-shell">{ad}</div> : null;
}
