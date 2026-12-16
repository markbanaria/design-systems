"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

const WIDTH = 720;
const HEIGHT = 560;
/** Below this, 14px text is unreadable, so the stage scrolls instead. */
const MIN_SCALE = 0.75;

/** A 720 x 560 screen built at true pixel sizes, then scaled to fit the slide. */
export function Stage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number>();

  useLayoutEffect(() => {
    const el = ref.current!;
    const measure = () =>
      setScale(Math.max(MIN_SCALE, Math.min(el.clientWidth / WIDTH, el.clientHeight / HEIGHT)));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="flex h-[420px] items-center overflow-x-auto overflow-y-hidden md:h-[560px] lg:h-full">
      <div
        className="mx-auto shrink-0"
        style={{ width: WIDTH * (scale ?? 1), height: HEIGHT * (scale ?? 1), visibility: scale ? "visible" : "hidden" }}
      >
        <div
          className="relative origin-top-left overflow-hidden bg-white text-[14px] leading-[1.3] text-black"
          style={{ width: WIDTH, height: HEIGHT, transform: `scale(${scale ?? 1})` }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
