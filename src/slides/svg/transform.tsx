"use client";

import { SlideFrame } from "@/components/slide-frame";
import { Rules } from "@/slides/system/rules";
import { SvgDemo } from "./demo";

const code = [
  `.blades { animation: spin 4s linear infinite; }

/* Turns around the top-left corner of the whole SVG. */`,
  `.blades {
  transform-box: fill-box;    /* measure from the shape itself */
  transform-origin: center;   /* and turn around its center */
  animation: spin 4s linear infinite;
}`,
];

export function TransformSlide() {
  return (
    <SlideFrame
      title="Turn a part around its own center"
      states={["Wrong origin", "Right origin"]}
      initialState={1}
      demo={(state) => (
        <SvgDemo title="Wind turbine" code={code[state]}>
          <svg viewBox="0 0 400 260" className="size-full overflow-hidden" role="img" aria-label="A wind turbine with turning blades">
            <path d="M60 245H340" stroke="#000" strokeWidth="3" />
            <path d="M194 245 197 100H203L206 245z" fill="#000" />
            <g key={state} className={state === 1 ? "mo-spin mo-spin-center" : "mo-spin"}>
              {/* Invisible circle: keeps the box, and so the center, on the hub. */}
              <circle cx="200" cy="100" r="88" fill="none" />
              {[0, 120, 240].map((angle) => (
                <path key={angle} d="M200 100C212 70 208 35 200 14 194 35 192 70 200 100z" fill="var(--ds-action)" transform={`rotate(${angle} 200 100)`} />
              ))}
            </g>
            <circle cx="200" cy="100" r="7" fill="#000" />
          </svg>
        </SvgDemo>
      )}
    >
      <Rules
        items={[
          "Group the parts that move together in a <g>.",
          "SVG shapes turn around the corner of the drawing unless you change it.",
          "Set transform-box and transform-origin before you rotate or scale.",
        ]}
      />
    </SlideFrame>
  );
}
