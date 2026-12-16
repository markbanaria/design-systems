"use client";

import type { ReactNode } from "react";
import { Pencil } from "lucide-react";
import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { Button, Field, IconButton } from "@/design-system";
import { Rules } from "./rules";

const FOCUS = "outline-2 outline-offset-2 outline-black outline-solid";
const HOVER = "bg-[#ebebeb]";
const HOVER_SOLID = "bg-[color-mix(in_srgb,var(--ds-action)_80%,black)]";

type Cell = { className?: string; disabled?: boolean };

const controls: { name: string; hover: string; render: (cell: Cell) => ReactNode }[] = [
  { name: "Solid", hover: HOVER_SOLID, render: (cell) => <Button kind="solid" {...cell}>Save</Button> },
  { name: "Outline", hover: HOVER, render: (cell) => <Button {...cell}>Preview</Button> },
  { name: "Neutral", hover: HOVER, render: (cell) => <Button kind="neutral" {...cell}>Open</Button> },
  { name: "Icon", hover: HOVER, render: (cell) => <IconButton label="Edit" {...cell}><Pencil className="size-5" /></IconButton> },
  { name: "Input", hover: "", render: (cell) => <Field label="City" defaultValue="Austin" {...cell} /> },
];

export function StatesSlide() {
  return (
    <SlideFrame
      title="Every control has four states"
      demo={() => (
        <Stage>
          <div className="p-8">
            <table className="w-full table-fixed text-left">
              <thead>
                <tr className="border-b border-ds-border">
                  <td />
                  {["Default", "Hover", "Focus", "Disabled"].map((state) => (
                    <th key={state} scope="col" className="pb-3 font-bold">{state}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {controls.map(({ name, hover, render }) => (
                  <tr key={name} className="border-b border-ds-border last:border-0">
                    <th scope="row" className="font-bold">{name}</th>
                    {[{}, { className: hover }, { className: FOCUS }, { disabled: true }].map((cell, i) => (
                      <td key={i} className="py-5 pr-5">{render(cell)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Stage>
      )}
    >
      <Rules
        items={[
          "Hover: the button background gets darker. Text inputs show the text cursor instead.",
          "Focus: a black outline shows keyboard users where they are. Press Tab to see it.",
          "Disabled: gray background, gray text, no hover.",
        ]}
      />
    </SlideFrame>
  );
}
