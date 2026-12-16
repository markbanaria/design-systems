"use client";

import { useState, type ReactNode } from "react";
import { SlideFrame } from "@/components/slide-frame";
import { Rules } from "@/slides/system/rules";
import { SvgDemo } from "./demo";

const code = `.line { transform-box: fill-box; transform-origin: center;
        transition: transform 200ms ease-out, opacity 200ms ease-out; }

[aria-expanded="true"] .top    { transform: translateY(6px) rotate(45deg); }
[aria-expanded="true"] .middle { opacity: 0; }
[aria-expanded="true"] .bottom { transform: translateY(-6px) rotate(-45deg); }`;

type Part = { d: string; origin: string; on: { transform?: string; opacity?: number } };

const icons: { off: string; on: string; parts: Part[] }[] = [
  {
    off: "Open menu",
    on: "Close menu",
    parts: [
      { d: "M4 6H20", origin: "12px 6px", on: { transform: "translateY(6px) rotate(45deg)" } },
      { d: "M4 12H20", origin: "12px 12px", on: { opacity: 0 } },
      { d: "M4 18H20", origin: "12px 18px", on: { transform: "translateY(-6px) rotate(-45deg)" } },
    ],
  },
  {
    off: "Add",
    on: "Cancel",
    parts: [
      { d: "M12 5V19", origin: "12px 12px", on: { transform: "rotate(45deg)" } },
      { d: "M5 12H19", origin: "12px 12px", on: { transform: "rotate(45deg)" } },
    ],
  },
  {
    off: "Expand",
    on: "Collapse",
    parts: [{ d: "M6 9 12 15 18 9", origin: "12px 12px", on: { transform: "rotate(180deg)" } }],
  },
];

function IconToggle({ off, on, parts }: (typeof icons)[number]): ReactNode {
  const [active, setActive] = useState(false);
  return (
    <div className="flex flex-col items-center gap-3">
      <button
        type="button"
        aria-pressed={active}
        aria-label={active ? on : off}
        onClick={() => setActive(!active)}
        className="grid size-32 place-items-center border border-ds-border bg-white hover:bg-[#ebebeb]"
      >
        <svg viewBox="0 0 24 24" className="size-20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          {parts.map(({ d, origin, on: style }) => (
            <path key={d} d={d} className="mo-part" style={{ transformOrigin: origin, ...(active ? style : {}) }} />
          ))}
        </svg>
      </button>
      <span className="font-bold">{active ? on : off}</span>
    </div>
  );
}

export function IconsSlide() {
  return (
    <SlideFrame
      title="Let an icon change state"
      demo={() => (
        <SvgDemo title="Press each icon" code={code}>
          <div className="flex h-full items-center justify-around">
            {icons.map((icon) => <IconToggle key={icon.off} {...icon} />)}
          </div>
        </SvgDemo>
      )}
    >
      <Rules
        items={[
          "Move the same lines from one icon to the next. The eye follows them.",
          "Keep it at 200ms, so it never delays the action.",
          "Update the label too. A screen reader cannot see the icon change.",
        ]}
      />
    </SlideFrame>
  );
}
