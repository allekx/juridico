"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

export type RevealVariant = "fade-up" | "fade-in" | "fade-left" | "fade-right" | "scale";

const variantClass: Record<RevealVariant, string> = {
  "fade-up": "motion-reveal-up",
  "fade-in": "motion-reveal-fade",
  "fade-left": "motion-reveal-left",
  "fade-right": "motion-reveal-right",
  scale: "motion-reveal-scale",
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  immediate?: boolean;
  once?: boolean;
  as?: ElementType;
}

export function Reveal({
  children,
  className,
  variant = "fade-up",
  delay = 0,
  duration = 750,
  immediate = false,
  once = true,
  as: Comp = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) return;

    const element = ref.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [immediate, once]);

  useEffect(() => {
    if (!visible || !once) return;
    const element = ref.current;
    if (!element) return;

    const durationMs = duration + delay + 50;
    const timer = window.setTimeout(() => {
      element.style.willChange = "auto";
    }, durationMs);

    return () => window.clearTimeout(timer);
  }, [visible, once, duration, delay]);

  return (
    <Comp
      ref={ref}
      className={cn(
        "motion-reveal",
        variantClass[variant],
        visible && "motion-reveal-visible",
        className
      )}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
      }}
    >
      {children}
    </Comp>
  );
}

const StaggerContext = createContext(false);

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  immediate?: boolean;
  /** Atraso antes do stagger (só com `immediate`). */
  delay?: number;
}

export function StaggerGroup({
  children,
  className,
  stagger = 90,
  immediate = false,
  delay = 0,
}: StaggerGroupProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(immediate && delay === 0);

  useEffect(() => {
    if (immediate) {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setVisible(true);
        return;
      }

      if (delay > 0) {
        const timer = window.setTimeout(() => setVisible(true), delay);
        return () => window.clearTimeout(timer);
      }

      return;
    }

    const element = ref.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [immediate, delay]);

  return (
    <StaggerContext.Provider value={true}>
      <div
        ref={ref}
        className={cn(
          "motion-stagger-group",
          visible && "motion-stagger-visible",
          className
        )}
        style={{ ["--stagger" as string]: `${stagger}ms` }}
      >
        {children}
      </div>
    </StaggerContext.Provider>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  index?: number;
}

export function StaggerItem({ children, className, index = 0 }: StaggerItemProps) {
  const inGroup = useContext(StaggerContext);

  if (inGroup) {
    return (
      <div
        className={cn("motion-stagger-item", className)}
        style={{ transitionDelay: `calc(var(--stagger) * ${index})` }}
      >
        {children}
      </div>
    );
  }

  return (
    <Reveal delay={index * 90} className={className}>
      {children}
    </Reveal>
  );
}
