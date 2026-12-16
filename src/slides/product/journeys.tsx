"use client";

import { SlideFrame } from "@/components/slide-frame";
import { Rules } from "@/slides/system/rules";
import { JourneyMap } from "./journey-map";

export function UserJourneySlide() {
  return (
    <SlideFrame title="Map the journey, find the pain" demo={() => <JourneyMap target={false} />}>
      <Rules
        items={[
          "Follow one persona through one goal, from the first need to the end.",
          "For each stage, write what they do and how it feels.",
          "Include what happens outside your product.",
          "The lowest points are your best opportunities. Here: Book and Follow up.",
        ]}
      />
    </SlideFrame>
  );
}

export function TargetJourneySlide() {
  return (
    <SlideFrame
      title="Design the journey you want"
      states={["Today", "Target"]}
      initialState={1}
      demo={(state) => <JourneyMap target={state === 1} />}
    >
      <Rules
        items={[
          "Keep the same persona, goal and stages, so the two maps compare.",
          "Fix the lowest points first.",
          "Describe what the person experiences, not your features.",
          "Make it measurable: from 25 minutes on hold to 2 minutes.",
        ]}
      />
    </SlideFrame>
  );
}
