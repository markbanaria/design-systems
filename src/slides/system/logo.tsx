"use client";

import { Folder, House, Users } from "lucide-react";
import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { cn } from "@/lib/utils";
import { Rules } from "./rules";

type LogoProps = { type?: "icon" | "wordmark" | "combined"; size?: number; className?: string };

/** Sample brand. One color, taken from the surrounding text color. */
function Logo({ type = "combined", size = 32, className }: LogoProps) {
  return (
    <span role="img" aria-label="Kite logo" className={cn("inline-flex items-center text-ds-action", className)} style={{ gap: size * 0.25 }}>
      {type !== "wordmark" && (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
          <path d="M11.2 1v22L3 9.5zM12.8 1v22L21 9.5z" />
        </svg>
      )}
      {type !== "icon" && (
        <span aria-hidden className="leading-none font-bold tracking-[-0.04em]" style={{ fontSize: size }}>
          Kite
        </span>
      )}
    </span>
  );
}

const types = [
  { type: "combined", name: "Combined", use: "The default. Use it when people may not know you yet." },
  { type: "wordmark", name: "Wordmark", use: "The name alone, for wide and short spaces." },
  { type: "icon", name: "Icon", use: "Small or square spaces: app icon, favicon, collapsed sidebar." },
] as const;

function Types() {
  return (
    <div className="flex h-full flex-col gap-4 p-8">
      {types.map(({ type, name, use }) => (
        <div key={name} className="grid flex-1 grid-cols-[300px_1fr] items-center border border-ds-border">
          <div className="grid h-full place-items-center border-r border-ds-border bg-ds-gray">
            <Logo type={type} size={56} />
          </div>
          <div className="p-6">
            <p className="font-bold">{name}</p>
            <p className="mt-1.5">{use}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

const versions = [
  { name: "Full color", use: "On white or light gray", box: "bg-white", logo: "" },
  { name: "Black", use: "One-color print, documents", box: "bg-white", logo: "text-black" },
  { name: "Reverse on black", use: "Dark backgrounds", box: "bg-black", logo: "text-white" },
  { name: "Reverse on brand color", use: "Solid brand fill", box: "bg-ds-action", logo: "text-white" },
];

const mistakes = [
  { name: "Low contrast", box: "bg-black", logo: "" },
  { name: "Stretched", box: "bg-white", logo: "scale-x-150" },
  { name: "New colors", box: "bg-white", logo: "text-[#d81b60]" },
];

function Colors() {
  return (
    <div className="flex h-full flex-col p-8">
      <div className="grid grid-cols-2 gap-x-4 gap-y-5">
        {versions.map(({ name, use, box, logo }) => (
          <div key={name}>
            <div className={cn("grid h-[104px] place-items-center border border-ds-border", box)}>
              <Logo size={40} className={logo} />
            </div>
            <p className="mt-2"><span className="font-bold">{name}.</span> {use}</p>
          </div>
        ))}
      </div>
      <p className="mt-auto mb-2 font-bold">Avoid</p>
      <div className="grid grid-cols-3 gap-4">
        {mistakes.map(({ name, box, logo }) => (
          <div key={name}>
            <div className={cn("grid h-20 place-items-center border border-ds-border", box)}>
              <Logo size={28} className={logo} />
            </div>
            <p className="mt-2">{name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Placement() {
  return (
    <div className="grid h-full grid-cols-2 grid-rows-2 gap-x-6 gap-y-6 p-8">
      <div className="flex flex-col">
        <div className="grid flex-1 place-items-center border border-ds-border">
          <div className="bg-[repeating-linear-gradient(45deg,#dcdcdc_0_1px,transparent_1px_7px)] p-6 outline-1 outline-[#767676] outline-dashed">
            <div className="bg-white"><Logo size={48} /></div>
          </div>
        </div>
        <p className="mt-2"><span className="font-bold">Clear space.</span> Half the icon’s height on every side.</p>
      </div>
      <div className="flex flex-col">
        <div className="flex-1 border border-ds-border">
          <div className="flex h-14 items-center gap-6 border-b border-ds-border px-4">
            <Logo size={24} />
            <span className="font-bold">Projects</span>
            <span>People</span>
          </div>
        </div>
        <p className="mt-2"><span className="font-bold">Top nav.</span> Far left, linked to the home page.</p>
      </div>
      <div className="flex flex-col">
        <div className="flex flex-1 border border-ds-border">
          <div className="flex w-[150px] flex-col gap-4 border-r border-ds-border p-4">
            <Logo size={24} />
            <span className="mt-1 flex items-center gap-3"><House className="size-5" /> Home</span>
            <span className="flex items-center gap-3"><Folder className="size-5" /> Projects</span>
          </div>
          <div className="flex flex-col items-center gap-4 border-r border-ds-border p-4">
            <Logo type="icon" size={24} />
            <House className="mt-1 size-5" />
            <Folder className="size-5" />
            <Users className="size-5" />
          </div>
        </div>
        <p className="mt-2"><span className="font-bold">Side nav.</span> At the top. Collapsed, it becomes the icon.</p>
      </div>
      <div className="flex flex-col">
        <div className="grid flex-1 place-items-center border border-ds-border bg-ds-gray">
          <div className="flex w-[200px] flex-col items-center gap-4 border border-ds-border bg-white p-5">
            <Logo size={32} />
            <span className="h-8 w-full border border-ds-border" />
            <span className="h-8 w-full bg-ds-action" />
          </div>
        </div>
        <p className="mt-2"><span className="font-bold">Centered view.</span> Above the form, once.</p>
      </div>
    </div>
  );
}

const views = [<Types key="types" />, <Colors key="colors" />, <Placement key="placement" />];

export function LogoSlide() {
  return (
    <SlideFrame
      title="One logo, a version for every place"
      states={["Types", "Colors", "Placement"]}
      demo={(state) => <Stage>{views[state]}</Stage>}
    >
      <Rules
        items={[
          "Have three types ready: combined, wordmark and icon.",
          "Have four color versions: full color, black, and white on black or on the brand color.",
          "Show the logo once per screen, with clear space around it.",
          "Never make the icon smaller than 24px. Never stretch or recolor it.",
        ]}
      />
    </SlideFrame>
  );
}
