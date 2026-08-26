"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface ParsedCount {
  end: number;
  suffix: string;
  useGrouping: boolean;
  padLength: number;
}

function parseCountString(value: string, padLength?: number): ParsedCount {
  const suffix = value.match(/[+%]$/)?.[0] ?? "";
  const digits = value.replace(/[^\d]/g, "");
  const end = Number.parseInt(digits, 10) || 0;
  const useGrouping = value.includes(".") && !padLength;

  return {
    end,
    suffix,
    useGrouping,
    padLength: padLength ?? (value.length === 2 && /^\d{2}$/.test(value) ? 2 : 0),
  };
}

function formatCount(
  current: number,
  { suffix, useGrouping, padLength }: ParsedCount
): string {
  let formatted = useGrouping
    ? current.toLocaleString("pt-BR")
    : String(current);

  if (padLength > 0) {
    formatted = formatted.padStart(padLength, "0");
  }

  return `${formatted}${suffix}`;
}

function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}

interface CountUpProps {
  value: string;
  className?: string;
  duration?: number;
  padLength?: number;
}

export function CountUp({
  value,
  className,
  duration = 1800,
  padLength,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const parsed = useMemo(
    () => parseCountString(value, padLength),
    [value, padLength]
  );
  const [display, setDisplay] = useState(() =>
    formatCount(0, parsed)
  );

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    let started = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        observer.disconnect();

        const startTime = performance.now();

        const tick = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = easeOutCubic(progress);
          const current = Math.round(parsed.end * eased);
          setDisplay(formatCount(current, parsed));

          if (progress < 1) {
            frame = requestAnimationFrame(tick);
          } else {
            setDisplay(value);
          }
        };

        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.25, rootMargin: "0px 0px -5% 0px" }
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [duration, parsed, value]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {display}
    </span>
  );
}
