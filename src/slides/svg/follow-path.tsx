"use client";

import { SlideFrame } from "@/components/slide-frame";
import { Rules } from "@/slides/system/rules";
import { SvgDemo } from "./demo";

const ROUTE = "M50 190C150 190 150 60 260 60S380 200 470 200 560 100 610 60";

const code = `.package {
  offset-path: path("M50 190C150 190 150 60 260 60 ...");
  animation: travel 3s ease-in-out both;
}
@keyframes travel {
  from { offset-distance: 0%; }
  to   { offset-distance: 100%; }
}`;

export function FollowPathSlide() {
  return (
    <SlideFrame
      title="Follow a path"
      demo={() => (
        <SvgDemo title="On its way" code={code} replay>
          <svg viewBox="0 0 656 250" className="size-full" role="img" aria-label="A marker that travels along a delivery route from the shop to your home">
            <path d={ROUTE} fill="none" stroke="#dcdcdc" strokeWidth="8" strokeLinecap="round" />
            <path d={ROUTE} fill="none" stroke="var(--ds-action)" strokeWidth="8" strokeLinecap="round" pathLength={1} className="mo-draw" style={{ animationDuration: "3s" }} />
            <circle cx="50" cy="190" r="9" fill="#000" />
            <circle cx="610" cy="60" r="9" fill="#000" />
            <text x="50" y="228" textAnchor="middle" fontSize="16" fontWeight="700">Shop</text>
            <text x="610" y="34" textAnchor="middle" fontSize="16" fontWeight="700">Home</text>
            <g className="mo-travel" style={{ offsetPath: `path("${ROUTE}")`, offsetRotate: "0deg" }}>
              <circle r="17" fill="#fff" stroke="var(--ds-action)" strokeWidth="6" />
            </g>
          </svg>
        </SvgDemo>
      )}
    >
      <Rules
        items={[
          "Reuse the line you drew as the route.",
          "Draw the marker around point 0,0, so it sits on the line.",
          "Use it to show a journey or progress. Skip it as decoration.",
        ]}
      />
    </SlideFrame>
  );
}
