"use client";

import { useState } from "react";
import { SlideFrame } from "@/components/slide-frame";
import { Button } from "@/design-system";
import { Rules } from "@/slides/system/rules";
import { SvgDemo } from "./demo";

const code = `.spinner { animation: spin 900ms linear infinite; }

@media (prefers-reduced-motion: reduce) {
  .spinner { animation: pulse 1.6s ease-in-out infinite; }
}`;

const ring = { cx: 40, cy: 40, r: 32, fill: "none", strokeWidth: 8 };

export function LoadersSlide() {
  const [progress, setProgress] = useState(40);
  return (
    <SlideFrame
      title="Show that something is happening"
      demo={() => (
        <SvgDemo title="Loading" code={code}>
          <div className="grid h-full grid-cols-3 gap-5">
            <div className="flex flex-col border border-ds-border p-5">
              <svg viewBox="0 0 80 80" className="mx-auto size-24" role="img" aria-label="Loading">
                <circle {...ring} stroke="#dcdcdc" />
                <g className="mo-loader">
                  <circle {...ring} stroke="var(--ds-action)" pathLength={1} strokeDasharray="0.25 0.75" />
                </g>
              </svg>
              <p className="mt-auto font-bold">Spinner</p>
              <p>A short wait of unknown length.</p>
            </div>
            <div className="flex flex-col border border-ds-border p-5">
              <svg viewBox="0 0 80 80" className="mx-auto size-24" role="img" aria-label={`${progress}% done`}>
                <circle {...ring} stroke="#dcdcdc" />
                <circle {...ring} stroke="var(--ds-action)" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - progress / 100} transform="rotate(-90 40 40)" style={{ transition: "stroke-dashoffset 300ms ease-out" }} />
                <text x="40" y="45" textAnchor="middle" fontSize="14" fontWeight="700">{progress}%</text>
              </svg>
              <Button kind="neutral" className="mx-auto mt-3" onClick={() => setProgress(progress >= 100 ? 0 : progress + 20)}>
                {progress >= 100 ? "Reset" : "Add 20%"}
              </Button>
              <p className="mt-auto font-bold">Progress</p>
              <p>You know how much is left.</p>
            </div>
            <div className="flex flex-col border border-ds-border p-5">
              <svg viewBox="0 0 160 96" className="mo-pulse h-24 w-full" role="img" aria-label="Content is loading" fill="#dcdcdc">
                <circle cx="22" cy="22" r="22" />
                <path d="M56 8H150V18H56zM56 28H120V38H56zM0 60H160V70H0zM0 82H130V92H0z" />
              </svg>
              <p className="mt-auto font-bold">Skeleton</p>
              <p>You know the layout, not the content.</p>
            </div>
          </div>
        </SvgDemo>
      )}
    >
      <Rules
        items={[
          "Loop only while people wait. Stop when the content arrives.",
          "Show real progress whenever you can measure it.",
          "Keep a calm version for people who turn motion off.",
        ]}
      />
    </SlideFrame>
  );
}
