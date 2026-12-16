"use client";

import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { Rules } from "@/slides/system/rules";
import { backlog, SampleNote } from "./example";

export function BacklogSlide() {
  return (
    <SlideFrame
      title="List the stories in build order"
      states={["All stories", "First release"]}
      demo={(state) => {
        const stories = state === 0 ? backlog : backlog.filter((item) => item.priority === "Must");
        return (
          <Stage>
            <div className="flex h-full flex-col p-8">
              <h2 className="text-[24px] font-bold">{state === 0 ? "Backlog" : "First release"}</h2>
              <p className="mt-1">
                {state === 0
                  ? `${backlog.length} stories, most important first`
                  : "Nora can book a visit at night and knows what to bring."}
              </p>
              <table className="mt-4 w-full text-left">
                <thead>
                  <tr className="border-b border-black">
                    <th scope="col" className="w-9 pb-2"><span className="sr-only">Order</span></th>
                    <th scope="col" className="pb-2">Story</th>
                    <th scope="col" className="w-[130px] pb-2">Big journey</th>
                    <th scope="col" className="w-[90px] pb-2">Priority</th>
                    <th scope="col" className="w-10 pb-2">Size</th>
                  </tr>
                </thead>
                <tbody>
                  {stories.map(({ story, journey, priority, size }, i) => (
                    <tr key={story} className="h-10 border-b border-ds-border">
                      <td className="tabular-nums">{i + 1}</td>
                      <th scope="row">{story}</th>
                      <td>{journey}</td>
                      <td className={priority === "Must" ? "font-bold" : ""}>{priority}</td>
                      <td>{size}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <SampleNote className="mt-auto" />
            </div>
          </Stage>
        );
      }}
    >
      <Rules
        items={[
          "Put stories from every big journey in one list.",
          "Must: the value proposition fails without it. Should: important, but it can wait. Could: nice to have.",
          "Size compares effort. Split anything larger than M.",
          "The first release is the shortest list that keeps your promise.",
        ]}
      />
    </SlideFrame>
  );
}
