"use client";

import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type AnimatedCounterProps = {
  value: number;
  suffix?: string;
  className?: string;
  duration?: number;
};

export function AnimatedCounter({
  value,
  suffix = "",
  className,
  duration = 1.6,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!ref.current) return;
    if (reduce) {
      ref.current.textContent = `${value.toLocaleString()}${suffix}`;
      return;
    }
    if (!inView) return;

    const controls = animate(0, value, {
      duration,
      ease: "easeOut",
      onUpdate: (latest) => {
        if (ref.current) {
          ref.current.textContent = `${Math.floor(latest).toLocaleString()}${suffix}`;
        }
      },
    });

    return () => controls.stop();
  }, [inView, value, suffix, duration, reduce]);

  return (
    <motion.span
      ref={ref}
      className={cn("tabular-nums", className)}
      aria-label={`${value}${suffix}`}
    >
      0{suffix}
    </motion.span>
  );
}
