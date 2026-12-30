"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  AD_PLACEMENTS,
  ADS_PREVIEW,
  ADSENSE_CLIENT_ID,
  SIDEBAR_AD_QUERY,
  isAdEnabled,
} from "@/lib/ads";

function AdUnit({ slotId }) {
  const ref = useRef(null);

  useEffect(() => {
    const unit = ref.current;
    // Guard against React Strict Mode running this effect twice.
    if (!unit || unit.dataset.adRequested || unit.dataset.adsbygoogleStatus) {
      return;
    }
    unit.dataset.adRequested = "true";
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // A blocked or failed ad request must not break the article.
    }
  }, []);

  return (
    <ins
      ref={ref}
      className="adsbygoogle ad-slot-unit"
      style={{ display: "block" }}
      data-ad-client={ADSENSE_CLIENT_ID}
      data-ad-slot={slotId}
    />
  );
}

function SidebarAdUnit({ slotId }) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(SIDEBAR_AD_QUERY);
    const update = () => setMatches(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return matches ? <AdUnit slotId={slotId} /> : null;
}

function PreviewSize({ variant }) {
  if (variant === "sidebar") return "300 × 250";

  return (
    <>
      <span className="sm:hidden">300 × 250</span>
      <span className={variant === "banner" ? "hidden sm:inline lg:hidden" : "hidden sm:inline"}>
        336 × 280
      </span>
      {variant === "banner" && <span className="hidden lg:inline">728 × 90</span>}
    </>
  );
}

function AdPreview({ name, variant }) {
  const isBanner = variant === "banner";

  return (
    <div className="ad-slot-unit ad-slot-preview">
      <div className="ad-slot-preview-media relative min-h-0 flex-1 bg-muted-surface">
        <Image
          src="/images/info/longest-range-electric-bike.webp"
          alt=""
          fill
          sizes="336px"
          className="object-cover"
          quality={75}
        />
        <span
          className={`absolute left-2 top-2 rounded-sm bg-card px-2 py-1 text-xs text-foreground ${isBanner ? "lg:hidden" : ""}`}
        >
          {name} · <PreviewSize variant={variant} />
        </span>
      </div>
      <div className="ad-slot-preview-body flex items-center justify-between gap-3 p-3">
        <div>
          <p className="text-base font-bold text-foreground">Sample e-bike ad</p>
          <p className="text-xs font-normal">
            {isBanner && <span className="hidden lg:inline">{name} · 728 × 90 · </span>}
            Preview only
          </p>
        </div>
        <span className="shrink-0 rounded-control bg-graphite px-3 py-2 text-xs text-white">
          Learn more
        </span>
      </div>
    </div>
  );
}

export default function AdSlot({ placement, layout }) {
  if (!isAdEnabled(placement)) return null;

  const { slotId, name, variant } = AD_PLACEMENTS[placement];
  const Unit = variant === "sidebar" ? SidebarAdUnit : AdUnit;

  return (
    <aside
      className={`ad-slot ad-slot--${variant}`}
      data-ad-placement={placement}
      data-ad-layout={variant === "article" ? layout : undefined}
      aria-label="Advertisements"
    >
      <p className="ad-slot-label" aria-hidden="true">
        Advertisements
      </p>
      <div className="ad-slot-frame">
        {ADS_PREVIEW ? (
          <AdPreview name={name} variant={variant} />
        ) : (
          <Unit slotId={slotId} />
        )}
      </div>
    </aside>
  );
}
