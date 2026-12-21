"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getClientSnapshot = () =>
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getServerSnapshot = () => false;

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [isInteractive, setIsInteractive] = useState(false);
  const [isTextField, setIsTextField] = useState(false);
  const [active, setActive] = useState(false);
  const enabled = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("has-cursor");

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setActive(true);

      const target = e.target as HTMLElement | null;
      const textInput = target?.closest("input, textarea, select");
      setIsTextField(Boolean(textInput));

      const el = target?.closest<HTMLElement>("[data-cursor], a, button");
      if (el) {
        setIsInteractive(true);
        setLabel(el.dataset.cursor ?? "");
      } else {
        setIsInteractive(false);
        setLabel("");
      }
    };

    const onLeave = () => setActive(false);

    const loop = () => {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[210] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-150 print:hidden ${
        active && !isTextField ? "opacity-100" : "opacity-0"
      }`}
    >
      {label ? (
        <div className="rounded-full bg-[#ff4a1c] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white shadow-[0_6px_18px_rgba(0,0,0,0.28)] ring-1 ring-white/80">
          {label}
        </div>
      ) : (
        <div
          className={`flex items-center justify-center rounded-full border-[1.5px] shadow-[0_2px_10px_rgba(0,0,0,0.22)] ring-1 ring-white/90 transition-all duration-200 ${
            isInteractive
              ? "h-10 w-10 border-[#ff4a1c] bg-[#ff4a1c]/10"
              : "h-8 w-8 border-[#121210]/85 bg-white/10"
          }`}
        >
          <span className="h-2 w-2 rounded-full bg-[#ff4a1c] ring-1 ring-white/90" />
        </div>
      )}
    </div>
  );
}
