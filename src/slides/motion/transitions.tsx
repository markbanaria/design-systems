"use client";

import { useState } from "react";
import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { Button } from "@/design-system";
import { Code } from "@/slides/system/code";
import { Rules } from "@/slides/system/rules";

type Track = { name: string; note: string; duration: number; easing: string };

const durations: Track[] = [
  { name: "100ms", note: "Hover and press", duration: 100, easing: "ease-out" },
  { name: "200ms", note: "Menus and small panels", duration: 200, easing: "ease-out" },
  { name: "300ms", note: "Dialogs and large panels", duration: 300, easing: "ease-out" },
  { name: "1000ms", note: "Too slow: people wait", duration: 1000, easing: "ease-out" },
];

// Slowed to 900ms so the curves are easy to compare.
const easings: Track[] = [
  { name: "ease-out", note: "Things that enter", duration: 900, easing: "ease-out" },
  { name: "ease-in", note: "Things that leave", duration: 900, easing: "ease-in" },
  { name: "ease-in-out", note: "Things that move", duration: 900, easing: "ease-in-out" },
  { name: "linear", note: "Spinners and progress only", duration: 900, easing: "linear" },
];

const sets = [
  {
    title: "Duration",
    tracks: durations,
    code: `.button {
  transition: background-color 100ms ease-out;
}`,
  },
  {
    title: "Easing, slowed down",
    tracks: easings,
    code: `.menu {
  transition: transform 200ms ease-out,
              opacity   200ms ease-out;
}`,
  },
];

function Tracks({ title, tracks, code }: (typeof sets)[number]) {
  const [moved, setMoved] = useState(false);
  return (
    <div className="flex h-full flex-col p-8">
      <div className="flex items-center justify-between">
        <h2 className="text-[32px] font-bold">{title}</h2>
        <Button kind="solid" onClick={() => setMoved(!moved)}>Play</Button>
      </div>
      <div className="mt-6 flex flex-col gap-5">
        {tracks.map(({ name, note, duration, easing }) => (
          <div key={name} className="grid grid-cols-[200px_1fr] items-center">
            <p><span className="block font-bold">{name}</span>{note}</p>
            <div className="h-10 border border-ds-border bg-ds-gray">
              <div
                className="size-[38px] bg-black"
                style={{ transform: `translateX(${moved ? 416 : 0}px)`, transition: `transform ${duration}ms ${easing}` }}
              />
            </div>
          </div>
        ))}
      </div>
      <Code className="mt-auto">{code}</Code>
    </div>
  );
}

export function TransitionsSlide() {
  return (
    <SlideFrame
      title="Motion explains a change"
      states={["Duration", "Easing"]}
      demo={(state) => <Stage><Tracks key={state} {...sets[state]} /></Stage>}
    >
      <Rules
        items={[
          "Animate only to show what changed or where something went.",
          "Keep it between 100 and 300ms.",
          "Prefer transform and opacity. They stay smooth; animating size or position can stutter.",
          "Turn motion off for people who ask for it, with prefers-reduced-motion.",
        ]}
      />
    </SlideFrame>
  );
}
