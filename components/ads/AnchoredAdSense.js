"use client";

import { useEffect, useMemo } from "react";
import { usePathname } from "next/navigation";
import { ADSENSE_SCRIPT_SRC, MOBILE_ANCHOR_QUERY } from "@/lib/ads";

const SCRIPT_ID = "google-adsense";

const normalize = (pathname) =>
  (pathname || "/").toLowerCase().replace(/\/+$/, "") || "/";

/**
 * Loads AdSense with Google's bottom anchor ad on eligible mobile pages.
 * AdSense reads data-overlays once per document, so crossing between
 * eligible and ineligible pages needs a full page load.
 */
export default function AnchoredAdSense({ eligiblePaths }) {
  const pathname = usePathname();
  const paths = useMemo(() => new Set(eligiblePaths), [eligiblePaths]);

  useEffect(() => {
    let script = document.getElementById(SCRIPT_ID);

    if (!script) {
      const isMobile = window.matchMedia(MOBILE_ANCHOR_QUERY).matches;
      script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.async = true;
      script.src = ADSENSE_SCRIPT_SRC;
      script.crossOrigin = "anonymous";
      script.dataset.anchorScope = isMobile ? "mobile" : "off";
      if (isMobile && paths.has(normalize(window.location.pathname))) {
        script.dataset.overlays = "collapsed-bottom";
      }
      document.head.appendChild(script);
    }

    if (script.dataset.anchorScope !== "mobile") return undefined;

    const anchorOn = Boolean(script.dataset.overlays);
    const crossesBoundary = (target) => paths.has(normalize(target)) !== anchorOn;

    // Covers back/forward and programmatic navigation.
    if (crossesBoundary(pathname)) {
      window.location.reload();
      return undefined;
    }

    const handleClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const link = event.target.closest?.("a[href]");
      if (!link || link.hasAttribute("download")) return;
      if (link.target && link.target !== "_self") return;

      const url = new URL(link.href, window.location.href);
      if (url.origin === window.location.origin && crossesBoundary(url.pathname)) {
        // Skipping preventDefault lets the browser do a normal full load.
        event.stopPropagation();
      }
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [pathname, paths]);

  return null;
}
