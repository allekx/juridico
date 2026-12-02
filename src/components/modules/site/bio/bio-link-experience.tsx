"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { BioLinkMotion } from "@/components/modules/site/bio/bio-link-motion";
import { BioLinkSplashBackdrop } from "@/components/modules/site/bio/bio-link-splash";
import { BRAND } from "@/constants/brand";
import { OFFICE_INFO } from "@/constants/office-info";
import { cn } from "@/lib/utils";

const SPLASH_MIN_MS = 620;
const BRAND_FLIGHT_MS = 620;
const SPLASH_MAX_WAIT_MS = 1500;

type BioStage = "splash" | "morph" | "ready";

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const image = new window.Image();
    const done = () => resolve();
    image.onload = done;
    image.onerror = done;
    image.src = src;
  });
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function BioLinkExperience() {
  const brandRef = useRef<HTMLElement>(null);
  const firstRectRef = useRef<DOMRect | null>(null);
  const morphStartedRef = useRef(false);
  const flipAppliedRef = useRef(false);

  const [stage, setStage] = useState<BioStage>("splash");
  /** Mantém a logo centralizada no splash até o FLIP medir a posição inicial. */
  const [logoCentered, setLogoCentered] = useState(true);
  const [logoFlying, setLogoFlying] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setLogoCentered(false);
      setStage("ready");
      return;
    }

    morphStartedRef.current = false;
    flipAppliedRef.current = false;
    firstRectRef.current = null;

    const startedAt = Date.now();

    const loadAssets = Promise.all([
      preloadImage(BRAND.assets.bannerCurvo),
      preloadImage(BRAND.assets.symbol),
      preloadImage(BRAND.assets.wordmark),
    ]);

    const maxWait = new Promise<void>((resolve) => {
      window.setTimeout(resolve, SPLASH_MAX_WAIT_MS);
    });

    void Promise.race([loadAssets, maxWait]).then(() => {
      const elapsed = Date.now() - startedAt;
      const remaining = Math.max(0, SPLASH_MIN_MS - elapsed);
      window.setTimeout(() => setStage("morph"), remaining);
    });
  }, []);

  /** Fase 1: mede logo centralizada e solta do modo splash no layout. */
  useLayoutEffect(() => {
    if (stage !== "morph" || !logoCentered || morphStartedRef.current) return;

    const el = brandRef.current;
    if (!el) {
      setLogoCentered(false);
      setStage("ready");
      return;
    }

    firstRectRef.current = el.getBoundingClientRect();
    morphStartedRef.current = true;
    setLogoCentered(false);
  }, [stage, logoCentered]);

  /** Fase 2: FLIP da posição central até o cabeçalho. */
  useLayoutEffect(() => {
    if (
      stage !== "morph" ||
      logoCentered ||
      !morphStartedRef.current ||
      flipAppliedRef.current
    ) {
      return;
    }

    flipAppliedRef.current = true;

    const el = brandRef.current;
    const first = firstRectRef.current;
    if (!el || !first) {
      setStage("ready");
      return;
    }

    const last = el.getBoundingClientRect();
    const dx = first.left + first.width / 2 - (last.left + last.width / 2);
    const dy = first.top + first.height / 2 - (last.top + last.height / 2);
    const sx = last.width > 0 ? first.width / last.width : 1;
    const sy = last.height > 0 ? first.height / last.height : 1;

    setLogoFlying(true);

    el.style.transition = "none";
    el.style.transformOrigin = "center center";
    el.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;

    const fly = () => {
      el.style.transition = `transform ${BRAND_FLIGHT_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;
      el.style.transform = "";
    };

    const raf = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(fly);
    });

    const finish = () => {
      setLogoFlying(false);
      el.style.transition = "";
      el.style.transform = "";
      el.style.transformOrigin = "";
      morphStartedRef.current = false;
      flipAppliedRef.current = false;
      setStage("ready");
    };

    const onTransitionEnd = (event: TransitionEvent) => {
      if (event.target !== el || event.propertyName !== "transform") return;
      finish();
    };

    el.addEventListener("transitionend", onTransitionEnd);
    const fallback = window.setTimeout(finish, BRAND_FLIGHT_MS + 150);

    return () => {
      window.cancelAnimationFrame(raf);
      el.removeEventListener("transitionend", onTransitionEnd);
      window.clearTimeout(fallback);
    };
  }, [stage, logoCentered]);

  const introActive = stage !== "ready";
  const showBackdrop = stage !== "ready";
  const bannerVisible = stage === "morph" || stage === "ready";

  return (
    <div
      className="bio-link-page"
      role="status"
      aria-live="polite"
      aria-busy={stage !== "ready"}
      aria-label={
        stage === "splash"
          ? `Carregando ${OFFICE_INFO.name}`
          : stage !== "ready"
            ? `Abrindo ${OFFICE_INFO.name}`
            : undefined
      }
    >
      {showBackdrop ? (
        <BioLinkSplashBackdrop exiting={stage === "morph"} />
      ) : null}

      <div
        className={cn("bio-link-shell", introActive && "bio-link-shell--intro")}
      >
        <div
          className={cn("bio-banner", bannerVisible && "bio-banner--show")}
          aria-hidden
        >
          <Image
            src={BRAND.assets.bannerCurvo}
            alt=""
            fill
            sizes="28rem"
            priority
            className="object-contain object-top"
          />
        </div>

        <header
          ref={brandRef}
          className={cn(
            "bio-brand",
            logoCentered && "bio-brand--splash-center",
            logoFlying && "bio-brand--flying"
          )}
        >
          <span className="bio-crest">
            <Image
              src={BRAND.assets.symbol}
              alt=""
              fill
              sizes="6rem"
              priority
              className="object-contain"
            />
          </span>
          <span className="bio-wordmark">
            <Image
              src={BRAND.assets.wordmark}
              alt={stage === "ready" ? OFFICE_INFO.name : ""}
              fill
              sizes="14rem"
              priority
              className="object-contain"
            />
          </span>
        </header>

        {stage === "ready" ? <BioLinkMotion /> : null}
      </div>
    </div>
  );
}