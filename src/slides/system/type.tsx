"use client";

import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { GrayBox } from "@/design-system";
import { Rules } from "./rules";

const scale = [
  { size: 64, use: "Banner header" },
  { size: 40, use: "Banner header" },
  { size: 32, use: "Page header" },
  { size: 24, use: "Page header" },
  { size: 21, use: "Page header" },
  { size: 14, use: "Subheader, bold" },
  { size: 14, use: "Body", regular: true },
];

export function TypeSlide() {
  return (
    <SlideFrame
      title="Fixed sizes, strong contrast"
      states={["Scale", "In use"]}
      demo={(state) => (
        <Stage>
          {state === 0 ? (
            <div className="flex h-full flex-col justify-between p-8">
              {scale.map(({ size, use, regular }) => (
                <div key={use + size} className="flex items-baseline border-b border-ds-border pb-2 last:border-0">
                  <span className="w-12 tabular-nums">{size}</span>
                  <span className={regular ? "" : "font-bold"} style={{ fontSize: size }}>
                    Clear type
                  </span>
                  <span className="ml-auto">{use}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8">
              <GrayBox className="px-8 py-10">
                <p className="text-[40px] font-bold">Workshop handbook</p>
              </GrayBox>
              <h2 className="mt-8 text-[24px] font-bold">Before you arrive</h2>
              <div className="mt-5 grid grid-cols-2 gap-8">
                <div>
                  <h3 className="font-bold">What to bring</h3>
                  <p className="mt-1.5">
                    Bring a laptop and one screen you would like to improve. A screenshot is fine. We will use it in
                    every exercise.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold">What to expect</h3>
                  <p className="mt-1.5">
                    Short talks, then practice in pairs. You will leave with a style guide that covers color, type and
                    components.
                  </p>
                </div>
              </div>
            </div>
          )}
        </Stage>
      )}
    >
      <Rules
        items={[
          "All body copy is 14, black, with 1.3 line spacing.",
          "Subheaders are the same size in bold.",
          "Page headers use 21, 24 or 32. Banners use 40 or 64.",
          "Nothing in between: tiny size differences look like mistakes.",
        ]}
      />
    </SlideFrame>
  );
}
