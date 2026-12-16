"use client";

import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { Card, GrayBox } from "@/design-system";
import { Rules } from "@/slides/system/rules";
import { SampleNote } from "./example";

const stories = [
  { want: "see open times for my clinic", why: "I can pick one that fits around work" },
  { want: "book an open time", why: "my child is seen without a phone call" },
  { want: "book for one of my children", why: "the doctor has the right record" },
  { want: "get a confirmation", why: "I know the visit is set" },
];

function Breakdown() {
  return (
    <div className="flex h-full flex-col p-8">
      <GrayBox>
        <p className="font-bold">Big journey</p>
        <p className="text-[24px] font-bold">Book a visit</p>
      </GrayBox>
      <ol className="mt-5 flex flex-1 flex-col gap-3">
        {stories.map(({ want, why }, i) => (
          <li key={want} className="flex flex-1">
            <Card className="flex w-full items-center gap-5">
              <span className="text-[21px] font-bold">{i + 1}</span>
              <p>
                As a <b>parent</b>, I want to <b>{want}</b>, so that <b>{why}</b>.
              </p>
            </Card>
          </li>
        ))}
      </ol>
      <SampleNote className="mt-4" />
    </div>
  );
}

const criteria = [
  ["Given", "I am looking at open times for my clinic"],
  ["When", "I choose Tuesday at 16:30 and confirm"],
  ["Then", "the visit is booked and that time is no longer offered"],
];

function OneStory() {
  return (
    <div className="flex h-full flex-col p-8">
      <h2 className="text-[24px] font-bold">User story 2: Book an open time</h2>
      <div className="mt-5 text-[21px]">
        <p><b>As a</b> parent,</p>
        <p><b>I want</b> to book an open time,</p>
        <p><b>so that</b> my child is seen without a phone call.</p>
      </div>
      <h3 className="mt-8 font-bold">Acceptance criteria</h3>
      <dl className="mt-2 border-t border-ds-border">
        {criteria.map(([word, text]) => (
          <div key={word} className="grid grid-cols-[80px_1fr] border-b border-ds-border py-3">
            <dt className="font-bold">{word}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <GrayBox className="mt-6">
        <p className="font-bold">Also check</p>
        <p className="mt-1">If someone else takes the time first, I see a message and the next open times.</p>
      </GrayBox>
      <SampleNote className="mt-auto" />
    </div>
  );
}

export function UserStoriesSlide() {
  return (
    <SlideFrame
      title="Turn each journey into user stories"
      states={["Break it down", "One story"]}
      demo={(state) => <Stage>{state === 0 ? <Breakdown /> : <OneStory />}</Stage>}
    >
      <Rules
        items={[
          "Walk through the big journey and write one story per step.",
          "Each story gives the person something useful on its own.",
          "The “so that” must name a real benefit. If you cannot find one, drop the story.",
          "Acceptance criteria say when it is done. Someone else must be able to test them.",
        ]}
      />
    </SlideFrame>
  );
}
