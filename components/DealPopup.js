"use client";

import AnimatedButton from "@/components/AnimatedButton";
import SidebarImageCarousel from "@/components/deals/SidebarImageCarousel";
import {
  BannerCountdown,
} from "@/components/deals/useDealsBanner";
import { useDealPopup } from "@/components/deals/useDealPopup";
import { ArrowRight, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const SHOW_DELAY_MS = 400;

export default function DealPopup({ activeDeals = [] }) {
  const {
    shouldRender,
    currentDeal,
    isFading,
    prefersReducedMotion,
    carouselImages,
    activeImageIndex,
    handleDismiss,
    handleSelectImage,
    handlePauseEnter,
    handlePauseLeave,
    handlePauseBlur,
  } = useDealPopup(activeDeals);

  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!shouldRender) {
      setIsReady(false);
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setIsReady(true);
    }, SHOW_DELAY_MS);

    return () => window.clearTimeout(timeoutId);
  }, [shouldRender]);

  useEffect(() => {
    if (!isReady) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isReady]);

  useEffect(() => {
    if (!isReady) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        handleDismiss();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isReady, handleDismiss]);

  if (!shouldRender || !isReady) {
    return null;
  }

  const hasImages = carouselImages.length > 0;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      role="presentation"
    >
      <button
        type="button"
        aria-label="Close deal popup"
        className="m-fade absolute inset-0 bg-foreground/60"
        onClick={handleDismiss}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Special deal offer"
        className="on-dark m-rise relative z-10 w-full max-w-[420px] overflow-hidden rounded-md border border-line bg-foreground text-white"
        onMouseEnter={handlePauseEnter}
        onMouseLeave={handlePauseLeave}
        onFocusCapture={handlePauseEnter}
        onBlurCapture={handlePauseBlur}
      >
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close deal popup"
          className="absolute right-3 top-3 z-20 rounded-md bg-foreground/40 p-1.5 text-white/80  transition-colors hover:bg-foreground/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {hasImages ? (
          <div className="p-3 pb-0">
            <SidebarImageCarousel
              images={carouselImages}
              href={currentDeal.href}
              activeIndex={activeImageIndex}
              onSelect={handleSelectImage}
              onLinkClick={handleDismiss}
            />
          </div>
        ) : null}

        <div className="space-y-4 p-4 pt-3 text-center">
          <div
            className={`transition-opacity duration-[220ms] ${
              isFading ? "opacity-0" : "opacity-100"
            }`}
          >
            <Link
              href={currentDeal.href}
              className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-foreground"
            >
              <p className="text-base font-semibold leading-snug text-white group-hover:text-white group-hover:underline">
                {currentDeal.headline}
              </p>
              {currentDeal.teaser ? (
                <p className="mt-1 text-sm font-medium text-accent">
                  {currentDeal.teaser}
                </p>
              ) : null}
            </Link>
          </div>

          <div
            className={`space-y-4 transition-opacity duration-[220ms] ${
              isFading ? "opacity-0" : "opacity-100"
            }`}
          >
            <BannerCountdown
              endAt={currentDeal.dealEndsAt}
              prefersReducedMotion={prefersReducedMotion}
              layout="stacked"
              centered
            />

            <AnimatedButton
              href={currentDeal.href}
              onClick={handleDismiss}
              className="w-full justify-center"
            >
              View Deal
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AnimatedButton>

            <button
              type="button"
              onClick={handleDismiss}
              className="mx-auto block text-xs text-white/60 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              No thanks
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
