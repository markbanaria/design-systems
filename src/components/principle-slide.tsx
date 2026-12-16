"use client";

import type { ReactNode } from "react";
import { SlideFrame } from "./slide-frame";

const CANON_URL =
  "https://www.rit.edu/vignellicenter/sites/rit.edu.vignellicenter/files/documents/The%20Vignelli%20Canon.pdf";

type Props = {
  title: string;
  children: ReactNode;
  quote: string;
  page: number;
  /** Button labels, ending with the one that applies the principle. */
  states: string[];
  demoLabel: string;
  /** SVG content drawn in a 1200 x 900 viewBox. */
  demo: (applied: boolean, state: number) => ReactNode;
};

export function PrincipleSlide({ title, children, quote, page, states, demoLabel, demo }: Props) {
  return (
    <SlideFrame
      title={title}
      states={states}
      initialState={states.length - 1}
      footer={
        <figure className="mt-auto border-t border-foreground pt-3">
          <blockquote className="max-w-[38ch] text-[clamp(1rem,1.15vw,1.375rem)] leading-snug">
            “{quote}”
          </blockquote>
          <figcaption className="mt-2 text-sm text-muted-foreground">
            Massimo Vignelli,{" "}
            <a
              href={CANON_URL}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:text-foreground"
            >
              The Vignelli Canon
            </a>
            , p. {page}
          </figcaption>
        </figure>
      }
      demo={(state) => (
        <svg
          viewBox="0 0 1200 900"
          role="img"
          aria-label={`${demoLabel} Showing: ${states[state]}.`}
          className="demo size-full font-sans"
        >
          {demo(state === states.length - 1, state)}
        </svg>
      )}
    >
      {children}
    </SlideFrame>
  );
}
