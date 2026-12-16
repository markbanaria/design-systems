"use client";

/* eslint-disable @next/next/no-img-element -- these demos are about plain CSS image behavior */
import { MapPin } from "lucide-react";
import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { Button } from "@/design-system";
import { cn } from "@/lib/utils";
import { Rules } from "./rules";

const SRC = "/sample-landscape.svg";
const ALT = "Mountains under a yellow sun";

const fits = [
  { name: "Fill", code: "object-fit: cover", use: "Fills the frame and crops the edges. Photos, cards, avatars.", className: "object-cover" },
  { name: "Fit", code: "object-fit: contain", use: "Shows everything and leaves space. Logos, products.", className: "object-contain" },
  { name: "Avoid: stretch", code: "object-fit: fill", use: "The browser default. It distorts the image.", className: "object-fill" },
];

function FillAndFit() {
  return (
    <div className="flex h-full flex-col p-8">
      <div className="flex items-end gap-5">
        <img src={SRC} alt={ALT} className="h-[140px] w-[210px]" />
        <p><span className="block font-bold">Original</span>3:2, going into a tall frame</p>
      </div>
      <div className="mt-auto grid grid-cols-3 gap-5">
        {fits.map(({ name, code, use, className }) => (
          <div key={name}>
            <img src={SRC} alt={ALT} className={cn("h-[220px] w-full border border-ds-border bg-ds-gray", className)} />
            <p className="mt-2 font-bold">{name}</p>
            <p className="font-mono">{code}</p>
            <p className="mt-1">{use}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="flex h-full flex-col">
      <div
        className="flex h-[330px] flex-col items-start justify-end bg-cover bg-center p-8 text-white"
        style={{ backgroundImage: `linear-gradient(rgb(0 0 0 / 0.55), rgb(0 0 0 / 0.55)), url(${SRC})` }}
      >
        <h2 className="text-[40px] font-bold">Walk the high route</h2>
        <p className="mt-1 mb-5">Five days, four huts, one guide.</p>
        <Button kind="solid">See dates</Button>
      </div>
      <pre className="m-8 border border-ds-border bg-ds-gray p-4 font-mono">{`background:
  linear-gradient(rgb(0 0 0 / 55%), rgb(0 0 0 / 55%)),
  url("route.jpg") center / cover;`}</pre>
    </div>
  );
}

function Inline() {
  return (
    <div className="flex h-full flex-col justify-between p-8">
      <section>
        <h2 className="text-[21px] font-bold">Inline</h2>
        <p className="mt-2 max-w-[480px]">
          Meet at <MapPin className="inline size-5 align-middle" aria-hidden /> the north gate, then look for the{" "}
          <img src={SRC} alt="mountain" className="inline h-5 w-[30px] align-middle" /> sign. The image sits in the
          sentence and wraps with it, like a word.
        </p>
      </section>
      <section>
        <h2 className="text-[21px] font-bold">Inline block</h2>
        <div className="mt-2">
          {["Day one", "Day two", "Day three"].map((day) => (
            <figure key={day} className="mr-4 inline-block w-[150px] border border-ds-border p-2 align-top">
              <img src={SRC} alt={ALT} className="block h-[90px] w-full object-cover" />
              <figcaption className="mt-2 font-bold">{day}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-2">Each image and caption is one box. Boxes sit side by side and wrap when space runs out.</p>
      </section>
      <section>
        <h2 className="text-[21px] font-bold">Block</h2>
        <img src={SRC} alt={ALT} className="mt-2 block h-[84px] w-full object-cover" />
        <p className="mt-2">Takes its own line. Use it for most content images.</p>
      </section>
    </div>
  );
}

const views = [<FillAndFit key="fit" />, <Background key="background" />, <Inline key="inline" />];

export function ImagesSlide() {
  return (
    <SlideFrame
      title="Choose how an image fills its space"
      states={["Fill and fit", "Background", "Inline"]}
      demo={(state) => <Stage>{views[state]}</Stage>}
    >
      <Rules
        items={[
          "Fill for photos, fit for anything that must show in full.",
          "Use a background image only for decoration, and darken it behind text.",
          "Write alt text for images that carry meaning.",
        ]}
      />
    </SlideFrame>
  );
}
