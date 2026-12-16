"use client";

import type { CSSProperties } from "react";
import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { Button as StockButton } from "@/components/ui/button";
import { Button } from "@/design-system";
import { Code } from "./code";
import { Rules } from "./rules";

const themeCode = `:root {
  --background: #ffffff;
  --foreground: #000000;
  --primary: #0046ad;            /* --color-action */
  --primary-foreground: #ffffff; /* --color-on-action */
  --muted: #fafafa;              /* --color-gray-box */
  --border: #dcdcdc;
  --input: #dcdcdc;
  --radius: 0rem;
}`;

const buttonCode = `variant: {
  default:
    "bg-primary text-primary-foreground
     hover:bg-[color-mix(in_srgb,var(--primary)_80%,black)]",
  outline:
    "border-primary bg-background text-primary
     hover:bg-[color-mix(in_srgb,var(--background)_92%,black)]",
},
size: {
  default: "h-10 px-4",
},
// and delete active:...translate-y-px from the base styles`;

// shadcn's own starting theme, so the stock buttons look untouched.
const stockTheme = {
  "--primary": "oklch(0.205 0 0)",
  "--primary-foreground": "oklch(0.985 0 0)",
  "--border": "oklch(0.922 0 0)",
  "--radius": "0.625rem",
} as CSSProperties;

const views = [
  <div key="theme" className="flex h-full flex-col gap-6 p-8">
    <h2 className="text-[32px] font-bold">Map your tokens</h2>
    <Code file="Terminal">{`npx shadcn@latest init
npx shadcn@latest add button input card`}</Code>
    <Code file="globals.css">{themeCode}</Code>
  </div>,
  <div key="button" className="flex h-full flex-col gap-6 p-8">
    <h2 className="text-[32px] font-bold">Put your rules in the button</h2>
    <Code file="components/ui/button.tsx">{buttonCode}</Code>
    <p>
      The file is in your project, so you change it directly. Every button in the product follows, including the ones
      an agent adds later.
    </p>
  </div>,
  <div key="result" className="flex h-full flex-col p-8">
    <h2 className="text-[32px] font-bold">Same component, your rules</h2>
    <div className="mt-6 grid flex-1 grid-cols-2 gap-4">
      <div className="border border-ds-border p-6">
        <h3 className="text-[21px] font-bold">Stock shadcn</h3>
        <div className="mt-5 flex h-10 items-center gap-3" style={stockTheme}>
          <StockButton>Publish</StockButton>
          <StockButton variant="outline">Preview</StockButton>
        </div>
        <ul className="mt-6 flex flex-col gap-2">
          <li>32px high</li>
          <li>Solid button gets lighter on hover</li>
          <li>Moves when pressed</li>
          <li>Outline is gray</li>
        </ul>
      </div>
      <div className="border border-ds-border p-6">
        <h3 className="text-[21px] font-bold">Your system</h3>
        <div className="mt-5 flex h-10 items-center gap-3">
          <Button kind="solid">Publish</Button>
          <Button>Preview</Button>
        </div>
        <ul className="mt-6 flex flex-col gap-2">
          <li>40px high</li>
          <li>Background gets darker on hover</li>
          <li>Stays still</li>
          <li>Outline uses the action color</li>
        </ul>
      </div>
    </div>
  </div>,
];

export function ShadcnSlide() {
  return (
    <SlideFrame
      title="Advanced: use shadcn/ui"
      states={["1. Theme", "2. Button", "3. Result"]}
      demo={(state) => <Stage>{views[state]}</Stage>}
    >
      <Rules
        items={[
          "Your HTML file describes the system. shadcn/ui turns it into React components.",
          "It copies the component code into your project, so you can edit it.",
          "Map your tokens once, then fix each component where it breaks a rule.",
          "Agents can then reuse real components instead of redrawing them.",
        ]}
      />
    </SlideFrame>
  );
}
