"use client";

import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { SlideFrame } from "@/components/slide-frame";
import { cn } from "@/lib/utils";

const TEMPLATE = "/design-system.html";

const PROMPT =
  "Read design-system.html. Follow its rules and reuse its tokens and components. Build a [page] for [who it is for] as a single HTML file. When you finish, list any rule you could not follow.";

export function BuildYoursSlide() {
  const [copied, setCopied] = useState(false);

  async function copyPrompt() {
    await navigator.clipboard.writeText(PROMPT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <SlideFrame
      title="Build your design system"
      footer={
        <div className="flex flex-wrap gap-2">
          <a href="/design-system-interview.zip" download className={cn(buttonVariants({ size: "lg" }), "h-11 px-4 text-base")}>
            Download skill
          </a>
          <a href={TEMPLATE} download className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-4 text-base")}>
            Download template
          </a>
          <a
            href={TEMPLATE}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-4 text-base")}
          >
            Open
          </a>
          <Button variant="outline" size="lg" className="h-11 px-4 text-base" onClick={copyPrompt}>
            <span aria-live="polite">{copied ? "Copied" : "Copy prompt"}</span>
          </Button>
        </div>
      }
      demo={() => (
        <iframe src={TEMPLATE} title="Design system template" className="h-[560px] w-full bg-white lg:h-full" />
      )}
    >
      <ol className="flex list-decimal flex-col gap-[0.6em] pl-[1.2em]">
        <li>Install the skill and run /design-system-interview, or edit the template by hand.</li>
        <li>Choose your product name, typeface and colors.</li>
        <li>Edit the rules until they are yours.</li>
        <li>Give the file to an AI agent with the prompt, and ask for a page.</li>
        <li>Check the page against your rules. Fix the rule, not only the page.</li>
      </ol>
    </SlideFrame>
  );
}
