"use client";

import { Stage } from "@/components/stage";
import { SampleNote, stages } from "./example";

const COL = 656 / stages.length;
const HEIGHT = 170;
const point = (i: number, mood: number) => `${COL * (i + 0.5)} ${HEIGHT - 12 - (mood / 100) * (HEIGHT - 24)}`;
const line = (key: "before" | "after") => `M${stages.map((s, i) => point(i, s[key])).join("L")}`;

/** Five stages with a mood line. `target` shows the improved journey over today's. */
export function JourneyMap({ target }: { target: boolean }) {
  return (
    <Stage>
      <div className="flex h-full flex-col p-8">
        <h2 className="text-[24px] font-bold">{target ? "Nora’s target journey" : "Nora’s journey today"}</h2>
        <div className="mt-5 grid grid-cols-5 border-y border-ds-border">
          {stages.map((stage) => (
            <div key={stage.name} className="min-h-[84px] border-r border-ds-border px-2.5 py-3 last:border-0">
              <p className="font-bold">{stage.name}</p>
              <p className="mt-1">{target ? stage.target : stage.today}</p>
            </div>
          ))}
        </div>
        <div className="relative mt-5">
          <svg
            viewBox={`0 0 656 ${HEIGHT}`}
            className="w-full"
            role="img"
            aria-label={target ? "Mood stays high at every stage, compared with today’s low points" : "Mood drops sharply at Book and at Follow up"}
          >
            <path d={`M0 ${HEIGHT / 2}H656`} stroke="#dcdcdc" strokeDasharray="4 6" />
            <path d={line("before")} fill="none" stroke={target ? "#a3a3a3" : "#000"} strokeWidth="3" strokeDasharray={target ? "6 6" : undefined} />
            {target && <path d={line("after")} fill="none" stroke="var(--ds-action)" strokeWidth="4" />}
            {stages.map((stage, i) => {
              const [cx, cy] = point(i, target ? stage.after : stage.before).split(" ");
              const low = !target && stage.before < 20;
              return <circle key={stage.name} cx={cx} cy={cy} r={low ? 11 : 7} fill={target ? "var(--ds-action)" : low ? "#000" : "#fff"} stroke={target ? "var(--ds-action)" : "#000"} strokeWidth="3" />;
            })}
          </svg>
          <span className="absolute top-0 left-0">Feels good</span>
          <span className="absolute bottom-0 left-0">Feels bad</span>
        </div>
        <div className="mt-5 grid grid-cols-5 border-t border-black">
          {stages.map((stage) => (
            <div key={stage.name} className="px-2.5 py-3">
              {target ? (
                <p>{stage.pain ? <><span className="block font-bold">Solved</span>{stage.pain}</> : "No change"}</p>
              ) : (
                <p>{stage.pain ? <><span className="block font-bold">Pain</span>{stage.pain}</> : "No pain"}</p>
              )}
            </div>
          ))}
        </div>
        <SampleNote className="mt-auto" />
      </div>
    </Stage>
  );
}
