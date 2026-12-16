"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

type Props = {
  title: string;
  children: ReactNode;
  /** Labels for the switch. Leave out when the demo has a single view. */
  states?: string[];
  initialState?: number;
  footer?: ReactNode;
  demo: (state: number, setState: (state: number) => void) => ReactNode;
};

/** Text on the left, demo on the right, with a switch between demo states. */
export function SlideFrame({ title, children, states = [], initialState = 0, footer, demo }: Props) {
  const [state, setState] = useState(initialState);

  return (
    <article className="grid flex-1 gap-8 p-5 lg:min-h-0 lg:grid-cols-3 lg:gap-10 lg:p-10">
      <div className="flex min-w-0 flex-col gap-6 border-t-4 border-foreground pt-3">
        <h1 className="text-[clamp(2.25rem,3.9vw,5rem)] leading-[0.98] font-bold tracking-[-0.035em] text-balance transition-colors hover:text-[#727272]">
          {title}
        </h1>
        <div className="max-w-[34ch] text-[clamp(1.125rem,1.45vw,1.75rem)] leading-snug">
          {children}
        </div>
        {states.length > 0 && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Compare">
            {states.map((label, i) => (
              <Button
                key={label}
                size="lg"
                className="h-11 px-4 text-base"
                variant={state === i ? "default" : "outline"}
                aria-pressed={state === i}
                onClick={() => setState(i)}
              >
                {label}
              </Button>
            ))}
          </div>
        )}
        {footer}
      </div>
      <div className="min-w-0 bg-muted p-3 lg:col-span-2 lg:min-h-0 lg:p-8">{demo(state, setState)}</div>
    </article>
  );
}
