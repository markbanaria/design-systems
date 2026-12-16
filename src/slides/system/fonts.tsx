"use client";

import { DM_Serif_Display, IBM_Plex_Mono, Inter } from "next/font/google";
import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { Button, Card, GrayBox } from "@/design-system";
import { cn } from "@/lib/utils";
import { Rules } from "./rules";

const body = Inter({ subsets: ["latin"], weight: ["400", "700"] });
const accent = DM_Serif_Display({ subsets: ["latin"], weight: "400" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "700"] });

const roles = [
  { font: "Inter", role: "Body", use: "Everything people read or press", className: cn(body.className, "font-bold") },
  { font: "DM Serif Display", role: "Accent", use: "Banner and page headers", className: accent.className },
  { font: "IBM Plex Mono", role: "Mono", use: "Code, IDs and columns of numbers", className: cn(mono.className, "font-bold") },
];

const embed = `<link rel="stylesheet" href="https://fonts.googleapis.com/css2
  ?family=Inter:wght@400;700
  &family=DM+Serif+Display
  &family=IBM+Plex+Mono:wght@400;700&display=swap">`;

function Source() {
  return (
    <>
      <h2 className="text-[32px] font-bold">Three fonts, three jobs</h2>
      <ul className="mt-5 border-t border-ds-border">
        {roles.map(({ font, role, use, className }) => (
          <li key={font} className="flex items-center border-b border-ds-border py-4">
            <span className={cn("w-[340px] text-[32px]", className)}>{font}</span>
            <span>
              <span className="block font-bold">{role}</span>
              {use}
            </span>
          </li>
        ))}
      </ul>
      <GrayBox className="mt-auto">
        <p className="font-bold">Load them from fonts.google.com</p>
        <pre className={cn("mt-2", mono.className)}>{embed}</pre>
      </GrayBox>
    </>
  );
}

function AccentCard({ everywhere }: { everywhere: boolean }) {
  return (
    <div className="flex flex-col">
      <p className="mb-2 font-bold">{everywhere ? "Avoid: accent everywhere" : "Do: accent in the header only"}</p>
      <Card className={cn("flex-1 p-6", everywhere && accent.className)}>
        <p className={cn("text-[40px]", accent.className)}>Slow mornings</p>
        <p className="mt-4 font-bold">Open every day</p>
        <p className="mt-1.5 mb-6">
          Breakfast runs from seven until noon. Bread comes out of the oven at eight, and the garden tables are first
          come, first served.
        </p>
        <Button kind="solid" className={everywhere ? accent.className : body.className}>Book a table</Button>
      </Card>
    </div>
  );
}

const payments = [
  ["INV-00418", "Acme Studio", "1,200.00"],
  ["INV-00419", "Birch & Co", "480.50"],
  ["INV-00420", "Corvo Labs", "12,950.00"],
  ["INV-00421", "Delta Works", "71.25"],
];

function MonoView() {
  return (
    <>
      <h2 className="text-[32px] font-bold">Payments</h2>
      <table className="mt-5 w-full text-left">
        <thead>
          <tr className="border-b border-ds-border">
            <th className="pb-3">Invoice</th>
            <th className="pb-3">Customer</th>
            <th className="pb-3 text-right">Amount, USD</th>
          </tr>
        </thead>
        <tbody>
          {payments.map(([id, customer, amount]) => (
            <tr key={id} className="border-b border-ds-border">
              <td className={cn("py-4", mono.className)}>{id}</td>
              <td className="py-4">{customer}</td>
              <td className={cn("py-4 text-right", mono.className)}>{amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <GrayBox className="mt-auto">
        <p className="font-bold">API key</p>
        <p className={cn("mt-1.5", mono.className)}>demo_0O1lI_8B5S</p>
        <p className="mt-3">In mono, 0 and O or 1, l and I are easy to tell apart.</p>
      </GrayBox>
    </>
  );
}

const views = [
  <Source key="source" />,
  <div key="accent" className="grid flex-1 grid-cols-2 gap-6">
    <AccentCard everywhere={false} />
    <AccentCard everywhere />
  </div>,
  <MonoView key="mono" />,
];

export function FontsSlide() {
  return (
    <SlideFrame
      title="Give each font one job"
      states={["Google Fonts", "Accent", "Mono"]}
      demo={(state) => (
        <Stage>
          <div className={cn("flex h-full flex-col p-8", body.className)}>{views[state]}</div>
        </Stage>
      )}
    >
      <Rules
        items={[
          "Google Fonts are free to use, including in commercial products. There is no license fee.",
          "Start with one body font. Load only regular and bold.",
          "Add an accent font for large headers only. Pick one that clearly contrasts with the body.",
          "Use mono where characters must line up or be told apart.",
        ]}
      />
    </SlideFrame>
  );
}
