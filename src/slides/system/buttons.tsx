"use client";

import { Download, Pencil, Trash2 } from "lucide-react";
import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { Button, IconButton } from "@/design-system";
import { Rules } from "./rules";

const files = ["Homepage draft", "Pricing page", "Onboarding flow"];

const kinds = [
  { name: "Solid", use: "Main action, one per page", button: <Button kind="solid">Publish</Button> },
  { name: "Outline", use: "Every other action", button: <Button>Preview</Button> },
  { name: "Neutral", use: "Minor, or many together", button: <Button kind="neutral">Open</Button> },
  { name: "Icon", use: "Always black", button: <IconButton label="Edit"><Pencil /></IconButton> },
];

export function ButtonsSlide() {
  return (
    <SlideFrame
      title="One solid button per page"
      states={["All solid", "One solid"]}
      initialState={1}
      demo={(state) => {
        const guided = state === 1;
        return (
          <Stage>
            <div className="flex h-full flex-col p-8">
              <div className="flex items-center gap-3">
                <h2 className="mr-auto text-[32px] font-bold">Pages</h2>
                <Button kind={guided ? "outline" : "solid"}>Preview</Button>
                <Button kind="solid">Publish</Button>
              </div>
              <ul className="mt-6 border-t border-ds-border">
                {files.map((file) => (
                  <li key={file} className="flex items-center gap-1 border-b border-ds-border py-3">
                    <span className="mr-auto font-bold">{file}</span>
                    {guided ? (
                      <>
                        <IconButton label={`Edit ${file}`}><Pencil /></IconButton>
                        <IconButton label={`Download ${file}`}><Download /></IconButton>
                        <IconButton label={`Delete ${file}`}><Trash2 /></IconButton>
                        <span className="ml-2"><Button kind="neutral">Open</Button></span>
                      </>
                    ) : (
                      <span className="flex gap-2">
                        {["Edit", "Download", "Delete", "Open"].map((action) => (
                          <Button key={action} kind="solid">{action}</Button>
                        ))}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-auto grid grid-cols-4 gap-4">
                {kinds.map(({ name, use, button }) => (
                  <div key={name} className="border-t border-black pt-3">
                    <div className="h-10">{button}</div>
                    <p className="mt-3 font-bold">{name}</p>
                    <p>{use}</p>
                  </div>
                ))}
              </div>
            </div>
          </Stage>
        );
      }}
    >
      <Rules
        items={[
          "Buttons are at least 40px high, so they are easy to tap.",
          "Solid is for the main action. All others are colored outlines.",
          "Minor or repeated buttons go neutral.",
          "Icon buttons are always black.",
          "On hover, only the background changes: it gets darker.",
        ]}
      />
    </SlideFrame>
  );
}
