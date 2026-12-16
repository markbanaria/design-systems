"use client";

import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { Card, GrayBox } from "@/design-system";
import { Rules } from "@/slides/system/rules";
import { journeys, PRODUCT, SampleNote } from "./example";

export function BigJourneysSlide() {
  return (
    <SlideFrame
      title="Split the promise into big journeys"
      demo={() => (
        <Stage>
          <div className="flex h-full flex-col p-8">
            <GrayBox className="p-5">
              <p className="font-bold">Value proposition</p>
              <p className="mt-1 text-[21px] font-bold">{PRODUCT} books a visit in 2 minutes, day or night, and tells you what to bring.</p>
            </GrayBox>
            <svg viewBox="0 0 656 48" className="w-full" aria-hidden fill="none" stroke="#000" strokeWidth="1.5">
              <path d="M328 0V24M104 48V24H552V48M328 24V48" />
            </svg>
            <div className="grid flex-1 grid-cols-3 gap-4">
              {journeys.map(({ name, pain, outcome }, i) => (
                <Card key={name} className="flex flex-col p-5">
                  <h2 className="text-[24px] font-bold">{name}</h2>
                  <p className="mt-5 font-bold">Pain it removes</p>
                  <p className="mt-1">{pain}</p>
                  <p className="mt-5 font-bold">Outcome</p>
                  <p className="mt-1">{outcome}</p>
                  <p className="mt-auto font-bold">{["Build first", "Build second", "Build third"][i]}</p>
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
          "A big journey is one goal a person can finish, from start to end. Teams often call it an epic.",
          "Name it with a verb, as the person would.",
          "Each one must deliver part of the value proposition. If it does not, drop it.",
          "Build the one that removes the biggest pain first.",
        ]}
      />
    </SlideFrame>
  );
}
