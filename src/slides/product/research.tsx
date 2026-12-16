"use client";

import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { GrayBox } from "@/design-system";
import { Rules } from "@/slides/system/rules";
import { SampleNote, survey } from "./example";

function Survey() {
  return (
    <div className="flex h-full flex-col p-8">
      <h2 className="text-[24px] font-bold">{survey.question}</h2>
      <p className="mt-1">{survey.size} parents, who could pick more than one answer</p>
      <ul className="mt-6 flex flex-col gap-4">
        {survey.answers.map(({ label, count }) => (
          <li key={label} className="grid grid-cols-[200px_1fr_32px] items-center gap-4">
            <span>{label}</span>
            <span className="h-8 bg-ds-gray">
              <span className="block h-full bg-black" style={{ width: `${(count / survey.size) * 100}%` }} />
            </span>
            <span className="text-right font-bold tabular-nums">{count}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto grid grid-cols-2 gap-4">
        <GrayBox>
          <p className="font-bold">Ask</p>
          <p className="mt-1">“Tell me about the last time you booked a visit.”</p>
        </GrayBox>
        <GrayBox>
          <p className="font-bold">Avoid</p>
          <p className="mt-1">“Would you use an app that makes booking easy?”</p>
        </GrayBox>
      </div>
      <SampleNote className="mt-4" />
    </div>
  );
}

const market = [
  ["Phone call", "No", "No", "No"],
  ["Hospital portal", "Yes", "No", "No"],
  ["General booking app", "Yes", "Yes", "No"],
];

function Market() {
  return (
    <div className="flex h-full flex-col p-8">
      <h2 className="text-[24px] font-bold">What do people use today?</h2>
      <table className="mt-6 w-full text-left">
        <thead>
          <tr className="border-b border-black">
            {["Option", "Works at night", "Easy to change", "Says what to bring"].map((head) => (
              <th key={head} scope="col" className="pb-3">{head}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {market.map(([name, ...cells]) => (
            <tr key={name} className="border-b border-ds-border">
              <th scope="row" className="py-5">{name}</th>
              {cells.map((cell, i) => (
                <td key={i} className={cell === "No" ? "font-bold" : ""}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <GrayBox className="mt-8 p-6">
        <p className="text-[21px] font-bold">The gap</p>
        <p className="mt-1.5">Nobody helps parents prepare. That is a need from the survey that no option meets.</p>
      </GrayBox>
      <SampleNote className="mt-auto" />
    </div>
  );
}

export function ResearchSlide() {
  return (
    <SlideFrame
      title="Start with evidence"
      states={["Survey", "Market"]}
      demo={(state) => <Stage>{state === 0 ? <Survey /> : <Market />}</Stage>}
    >
      <Rules
        items={[
          "A survey shows how common a problem is. Talk to a few people to learn why.",
          "Ask about what people did, not what they might do.",
          "Market research shows what people use today and what is missing.",
          "Together they give you the persona.",
        ]}
      />
    </SlideFrame>
  );
}
