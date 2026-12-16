"use client";

import { SlideFrame } from "@/components/slide-frame";
import { Rules } from "@/slides/system/rules";
import { SvgDemo } from "./demo";

const line = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round", pathLength: 1, className: "mo-draw" } as const;

const code = `<path pathLength="1" class="draw" d="..." />

.draw { stroke-dasharray: 1; animation: draw 1.2s ease-in-out both; }
@keyframes draw {
  from { stroke-dashoffset: 1; }
  to   { stroke-dashoffset: 0; }
}`;

export function DrawSlide() {
  return (
    <SlideFrame
      title="Draw a line"
      states={["Chart", "Checkmark"]}
      demo={(state) =>
        state === 0 ? (
          <SvgDemo key="chart" title="Sign-ups this year" code={code} replay>
            <svg viewBox="0 0 656 270" className="size-full" role="img" aria-label="A line chart that draws itself from left to right">
              {[20, 95, 170, 245].map((y) => <path key={y} d={`M0 ${y}H656`} stroke="#dcdcdc" />)}
              <path {...line} d="M8 225 110 190 215 205 320 130 425 145 530 70 640 35" stroke="var(--ds-action)" strokeWidth="5" />
              <circle cx="640" cy="35" r="9" fill="var(--ds-action)" className="mo-fade" style={{ animationDelay: "1100ms" }} />
            </svg>
          </SvgDemo>
        ) : (
          <SvgDemo key="check" title="Payment sent" code={code} replay>
            <svg viewBox="0 0 240 240" className="size-full" role="img" aria-label="A circle and checkmark that draw themselves">
              <circle {...line} cx="120" cy="120" r="90" stroke="#000" strokeWidth="8" transform="rotate(-90 120 120)" style={{ animationDuration: "700ms" }} />
              <path {...line} d="M80 124 108 152 162 94" stroke="#000" strokeWidth="10" style={{ animationDuration: "300ms", animationDelay: "650ms" }} />
            </svg>
          </SvgDemo>
        )
      }
    >
      <Rules
        items={[
          "A dash as long as the line hides it. Sliding the dash reveals it.",
          "pathLength=\"1\" makes the same code work for a line of any length.",
          "Use it to show progress, a trend or success.",
        ]}
      />
    </SlideFrame>
  );
}
