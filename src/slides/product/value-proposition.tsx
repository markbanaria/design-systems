"use client";

import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { Rules } from "@/slides/system/rules";
import { PRODUCT, SampleNote } from "./example";

const parts = [
  { lead: "For", blank: "persona", example: "working parents like Nora", from: "Persona" },
  { lead: "who", blank: "biggest pain", example: "can’t wait on the phone to book a doctor", from: "Journey today" },
  { lead: `${PRODUCT} is`, blankLead: "[product] is", blank: "what it is", example: "a clinic booking app", from: "Your idea" },
  { lead: "that", blank: "main benefit", example: "books a visit in 2 minutes, day or night", from: "Target journey" },
  { lead: "Unlike", blank: "what they use today", example: "general booking apps", from: "Market research" },
  { lead: "it", blank: "what only you do", example: "also tells you exactly what to bring", from: "Market gap" },
];

export function ValuePropositionSlide() {
  return (
    <SlideFrame
      title="Say why it is worth it"
      states={["Template", "Example"]}
      initialState={1}
      demo={(state) => (
        <Stage>
          <div className="flex h-full flex-col p-8">
            <div className="grid grid-cols-[1fr_130px] border-b border-black pb-2 font-bold">
              <span>Value proposition</span>
              <span>Comes from</span>
            </div>
            <dl className="flex flex-1 flex-col">
              {parts.map(({ lead, blankLead, blank, example, from }) => (
                <div key={blank} className="grid flex-1 grid-cols-[1fr_130px] items-center border-b border-ds-border">
                  <dt className="pr-4 text-[21px]">
                    {state === 0 && blankLead ? blankLead : lead}{" "}
                    <span className="font-bold">{state === 0 ? `[${blank}]` : example}</span>
                  </dt>
                  <dd>{from}</dd>
                </div>
              ))}
            </dl>
            <SampleNote className="mt-4" />
          </div>
        </Stage>
      )}
    >
      <Rules
        items={[
          "One persona, one pain, one main benefit.",
          "Every part comes from work you have already done.",
          "Use words the persona would say.",
          "If a competitor could say the same sentence, sharpen the last line.",
        ]}
      />
    </SlideFrame>
  );
}
