"use client";

import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { Button } from "@/design-system";
import { cn } from "@/lib/utils";
import { Code } from "@/slides/system/code";
import { Rules } from "@/slides/system/rules";

const groups = [
  { day: "Monday", sessions: ["Color", "Typography", "White space", "Hierarchy"] },
  { day: "Tuesday", sessions: ["Grid", "Golden ratio", "Buttons", "Inputs"] },
  { day: "Wednesday", sessions: ["Logo", "Images", "Layouts", "Navigation"] },
];

const snippets = [
  `.day { position: static; }`,
  `.day {
  position: sticky;
  top: 0;
  background: white;
}`,
  `.action {
  position: sticky;
  bottom: 0;
  background: white;
}`,
];

export function StickySlide() {
  return (
    <SlideFrame
      title="Sticky keeps context in view"
      states={["Not sticky", "Sticky header", "Sticky action"]}
      initialState={1}
      demo={(state) => (
        <Stage>
          <div className="grid h-full grid-cols-[1fr_260px] gap-6 p-8">
            <div tabIndex={0} role="region" aria-label="Scrollable schedule" className="relative h-full overflow-y-auto border border-ds-border">
              {groups.map(({ day, sessions }) => (
                <section key={day}>
                  <h2 className={cn("border-b border-ds-border bg-white px-4 py-3 text-[21px] font-bold", state === 1 && "sticky top-0")}>{day}</h2>
                  {sessions.map((name) => (
                    <p key={name} className="border-b border-ds-border px-4 py-5">{name}</p>
                  ))}
                </section>
              ))}
              <div className={cn("border-t border-ds-border bg-white p-4", state === 2 && "sticky bottom-0")}>
                <Button kind="solid" className="w-full">Book all three days</Button>
              </div>
            </div>
            <div>
              <p className="font-bold">Scroll the list</p>
              <p className="mt-1.5 mb-5">
                {state === 0 && "The day scrolls away, so you lose track of which day you are reading."}
                {state === 1 && "Each day stays until the next one pushes it out."}
                {state === 2 && "The main action is always in reach."}
              </p>
              <Code>{snippets[state]}</Code>
            </div>
          </div>
        </Stage>
      )}
    >
      <Rules
        items={[
          "Set top or bottom, or it will not stick.",
          "It sticks only inside its parent.",
          "Give it a solid background and a border, so content passes behind it cleanly.",
          "If it fails, look for a parent with overflow hidden.",
        ]}
      />
    </SlideFrame>
  );
}
