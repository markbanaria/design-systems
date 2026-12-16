"use client";

import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { Button, Card, GrayBox } from "@/design-system";
import { Rules } from "./rules";

const swatches = [
  { name: "Background", value: "#FFFFFF", className: "bg-white" },
  { name: "Gray box", value: "#FAFAFA", className: "bg-ds-gray" },
  { name: "Border", value: "#DCDCDC", className: "bg-ds-border" },
  { name: "Text", value: "#000000", className: "bg-black" },
  { name: "Action", value: "#0046AD", className: "bg-ds-action" },
];

export function ColorsSlide() {
  return (
    <SlideFrame
      title="Neutral first, color for action"
      demo={() => (
        <Stage>
          <div className="flex h-full flex-col gap-8 p-8">
            <div className="grid grid-cols-5 gap-4">
              {swatches.map(({ name, value, className }) => (
                <div key={name}>
                  <div className={`mb-2 h-24 border border-ds-border ${className}`} />
                  <p className="font-bold">{name}</p>
                  <p>{value}</p>
                </div>
              ))}
            </div>
            <Card className="flex flex-1 flex-col p-6">
              <h2 className="text-[24px] font-bold">Your plan</h2>
              <p className="mt-2">You are on the Team plan. It renews on 1 June.</p>
              <GrayBox className="mt-5 flex justify-between">
                <span className="font-bold">8 of 10 seats used</span>
                <span>$96 a month</span>
              </GrayBox>
              <div className="mt-auto flex gap-3">
                <Button kind="solid">Add seats</Button>
                <Button>Change plan</Button>
              </div>
            </Card>
          </div>
        </Stage>
      )}
    >
      <Rules
        items={[
          "The page background is always white.",
          "Text is black, for contrast.",
          "Borders are always #DCDCDC.",
          "Color appears only on things you can act on.",
        ]}
      />
    </SlideFrame>
  );
}
