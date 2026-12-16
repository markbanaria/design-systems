"use client";

import { useState, type ReactNode } from "react";
import { Stage } from "@/components/stage";
import { Button } from "@/design-system";
import { Code } from "@/slides/system/code";

/** Title, demo and code. With `replay`, a Play button restarts the animation. */
export function SvgDemo({ title, code, replay, children }: { title: string; code: string; replay?: boolean; children: ReactNode }) {
  const [run, setRun] = useState(0);
  return (
    <Stage>
      <div className="flex h-full flex-col p-8">
        <div className="flex min-h-10 items-center justify-between">
          <h2 className="text-[32px] font-bold">{title}</h2>
          {replay && <Button kind="solid" onClick={() => setRun(run + 1)}>Play again</Button>}
        </div>
        <div key={run} className="my-5 min-h-0 flex-1">{children}</div>
        <Code>{code}</Code>
      </div>
    </Stage>
  );
}
