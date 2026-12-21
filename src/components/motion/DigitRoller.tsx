"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useInView } from "motion/react";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

export function DigitRoller({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!inView) return;
    // Double RAF ensures the browser paints initial 0% before transitioning
    let raf1 = 0;
    let raf2 = 0;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setArmed(true));
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [inView]);

  const tokens = useMemo(() => {
    let digitColIdx = 0;
    return value.split("").map((char) => {
      const digit = Number(char);
      if (Number.isNaN(digit) || char.trim() === "") {
        return { type: "static" as const, char };
      }

      const colIndex = digitColIdx++;
      const cycles = colIndex + 1;
      const items: string[] = [];
      for (let c = 0; c < cycles; c++) {
        items.push(...DIGITS);
      }
      for (let d = 0; d <= digit; d++) {
        items.push(String(d));
      }

      const total = items.length;
      const targetPercent = -((total - 1) / total) * 100;
      const durationMs = 2000 + colIndex * 180;

      return {
        type: "digit" as const,
        items,
        targetPercent,
        durationMs,
      };
    });
  }, [value]);

  return (
    <span
      ref={ref}
      aria-label={value}
      className={`inline-flex items-baseline tabular-nums ${className}`}
    >
      {tokens.map((tok, idx) => {
        if (tok.type === "static") {
          return (
            <span key={`s-${idx}`} aria-hidden="true" className="inline-block">
              {tok.char}
            </span>
          );
        }

        return (
          <span
            key={`d-${idx}`}
            aria-hidden="true"
            className="relative -mx-[0.04em] inline-block h-[0.92em] px-[0.04em] align-top leading-[0.92] [overflow-x:visible] [overflow-y:clip]"
          >
            <span
              className="flex flex-col will-change-transform"
              style={{
                transform: armed
                  ? `translate3d(0px, ${tok.targetPercent}%, 0px)`
                  : "translate3d(0px, 0%, 0px)",
                transition: armed
                  ? `transform ${tok.durationMs}ms cubic-bezier(0.16, 1, 0.3, 1)`
                  : "none",
              }}
            >
              {tok.items.map((d, itemIdx) => (
                <span
                  key={itemIdx}
                  className="flex h-[0.92em] items-center justify-center"
                >
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
