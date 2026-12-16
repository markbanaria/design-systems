"use client";

import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { Card, GrayBox } from "@/design-system";
import { Rules } from "@/slides/system/rules";
import { journeyPages, SampleNote } from "./example";

function JourneysToPages() {
  return (
    <div className="flex h-full flex-col p-8">
      <h2 className="text-[24px] font-bold">Where does each step happen?</h2>
      <div className="mt-5 flex flex-1 flex-col gap-4">
        {journeyPages.map(({ journey, steps }) => (
          <section key={journey} className="flex-1 border-t border-black pt-3">
            <h3 className="font-bold">{journey}</h3>
            <ol className="mt-2 grid grid-cols-3 gap-4">
              {steps.map(([step, page]) => (
                <li key={step}>
                  <p>{step}</p>
                  <GrayBox className="mt-1.5 py-2.5 font-bold">{page}</GrayBox>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
      <SampleNote className="mt-4" />
    </div>
  );
}

const sections = [
  { name: "Find a time", pages: [{ name: "Confirm visit", depth: 0 }] },
  {
    name: "My visits",
    pages: [
      { name: "Visit details", depth: 0 },
      { name: "Checklist", depth: 1 },
      { name: "Move visit", depth: 1 },
      { name: "Cancel visit", depth: 1 },
    ],
  },
  { name: "Family", pages: [{ name: "Child profile", depth: 0 }] },
];

function Sitemap() {
  return (
    <div className="flex h-full flex-col p-8">
      <Card className="mx-auto w-[208px] border-black text-center text-[21px] font-bold">Home</Card>
      <svg viewBox="0 0 656 40" className="w-full shrink-0" aria-hidden fill="none" stroke="#000" strokeWidth="1.5">
        <path d="M328 0V40M104 40V20H552V40" />
      </svg>
      <ul className="grid flex-1 grid-cols-3 gap-4">
        {sections.map(({ name, pages }) => (
          <li key={name}>
            <GrayBox className="text-center font-bold">{name}</GrayBox>
            <ul className="mt-3 flex flex-col gap-3">
              {pages.map((page) => (
                <li key={page.name} style={{ paddingLeft: page.depth * 24 }}>
                  <Card className="py-3">{page.name}</Card>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p><b>Gray boxes</b> are the main navigation. Indented pages open from the page above them.</p>
      <SampleNote className="mt-3" />
    </div>
  );
}

export function SitemapSlide() {
  return (
    <SlideFrame
      title="Break the journeys into a sitemap"
      states={["Journeys to pages", "Sitemap"]}
      demo={(state) => <Stage>{state === 0 ? <JourneysToPages /> : <Sitemap />}</Stage>}
    >
      <Rules
        items={[
          "Give each step in a journey a page where it happens.",
          "Merge repeats. All three journeys use Visit details, so build it once.",
          "Group pages by what people look for, not by team or journey.",
          "A page that serves no journey does not belong on the map.",
        ]}
      />
    </SlideFrame>
  );
}
