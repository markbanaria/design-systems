"use client";

import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { Avatar, Card, GrayBox } from "@/design-system";
import { Rules } from "@/slides/system/rules";
import { SampleNote, survey } from "./example";

const facts = [
  { title: "Goal", text: "Get a sick child seen soon, without missing work.", source: "Interviews" },
  { title: "Biggest pain", text: "Waits on the phone during working hours.", source: `Survey: ${survey.answers[0].count} of ${survey.size}` },
  { title: "Also struggles with", text: "Not knowing what to bring to the visit.", source: `Survey: ${survey.answers[2].count} of ${survey.size}` },
  { title: "Uses today", text: "Phone calls, and notes on the fridge.", source: "Market research" },
];

export function PersonaSlide() {
  return (
    <SlideFrame
      title="Turn the patterns into one person"
      demo={() => (
        <Stage>
          <div className="flex h-full flex-col p-8">
            <div className="flex items-center gap-5">
              <Avatar initials="NR" />
              <div>
                <h2 className="text-[32px] font-bold">Nora Reyes</h2>
                <p>36, shop manager, two children under six</p>
              </div>
            </div>
            <GrayBox className="mt-6 p-5">
              <p className="text-[21px] font-bold">“I can’t sit on hold while customers are waiting.”</p>
            </GrayBox>
            <div className="mt-4 grid flex-1 grid-cols-2 gap-4">
              {facts.map(({ title, text, source }) => (
                <Card key={title} className="flex flex-col">
                  <p className="font-bold">{title}</p>
                  <p className="mt-1.5">{text}</p>
                  <p className="mt-auto text-[#595959]">{source}</p>
                </Card>
              ))}
            </div>
            <SampleNote className="mt-4" />
          </div>
        </Stage>
      )}
    >
      <Rules
        items={[
          "A persona stands for a group you found in the research.",
          "Give every claim a source. If it has none, it is a guess.",
          "Keep goals and pains. Leave out details that change no decision.",
          "One main persona is enough to start.",
        ]}
      />
    </SlideFrame>
  );
}
