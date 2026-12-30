/**
 * Google AdSense configuration. Article placements are shared by every
 * article type; listing placements are shared by home and category pages.
 * Create one display ad unit per placement in AdSense and paste its
 * data-ad-slot value below. Empty slots render nothing in production.
 */
export const ADSENSE_CLIENT_ID = "ca-pub-7694034398037540";

export const ADSENSE_SCRIPT_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`;

export const AD_PLACEMENTS = {
  inPost: { slotId: "9646637609", name: "In-post ad", variant: "article" },
  endOfPost: { slotId: "9715542486", name: "End-of-post ad", variant: "article" },
  sidebar: { slotId: "1692748089", name: "Sidebar ad", variant: "sidebar" },
  listingMid: { slotId: "7491247552", name: "Mid-page ad", variant: "banner" },
  listingBottom: { slotId: "1016504395", name: "Bottom ad", variant: "banner" },
};

/**
 * Google's bottom anchor ad on home, category, and article pages below 768px.
 * When enabled, moving between an eligible and an ineligible page on
 * mobile does a full page load, because AdSense reads the setting once.
 */
export const MOBILE_ANCHOR_ENABLED = false;

export const ADS_PREVIEW = process.env.NODE_ENV === "development";

export const SIDEBAR_AD_QUERY = "(min-width: 1280px)";
export const MOBILE_ANCHOR_QUERY = "(max-width: 767.98px)";

export function isAdEnabled(placement) {
  const config = AD_PLACEMENTS[placement];
  return Boolean(config && (ADS_PREVIEW || config.slotId));
}
