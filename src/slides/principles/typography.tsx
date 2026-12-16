"use client";

import { PrincipleSlide } from "@/components/principle-slide";
import { BLUE, Box, INK, LINE, QUIET, Text, UiButton } from "./parts";

const SANS = '"Helvetica Neue", Helvetica, Arial, sans-serif';

const lines = [
  { text: "Booking confirmed", many: { x: 110, y: 190, size: 150, font: "'Brush Script MT', cursive" }, one: { x: 60, y: 180, size: 104, weight: 700 } },
  { text: "Harbor Hotel, room 204", many: { x: 60, y: 320, size: 74, font: "Impact, fantasy" }, one: { x: 60, y: 300, size: 40, weight: 700 } },
  { text: "Friday 14 to Sunday 16 March", many: { x: 170, y: 440, size: 54, font: "'Courier New', monospace", weight: 700 }, one: { x: 60, y: 360, size: 40 } },
  { text: "2 guests, breakfast included", many: { x: 60, y: 560, size: 64, font: "'Comic Sans MS', cursive" }, one: { x: 60, y: 420, size: 40 } },
];

export function TypographySlide() {
  return (
    <PrincipleSlide
      title="One typeface can do it all"
      quote="[It] is not the type but what you do with it that counts."
      page={54}
      states={["Five typefaces", "One typeface"]}
      demoLabel="A hotel booking confirmation screen."
      demo={(applied) => (
        <>
          <Box x={0} y={0} w={1200} h={900} />
          {lines.map(({ text, many, one }, i) => (
            <Text key={text} {...(applied ? { ...one, font: SANS, fill: i > 1 ? QUIET : INK } : many)}>
              {text}
            </Text>
          ))}
          <Box x={60} y={690} w={1080} h={2} fill={LINE} />
          <UiButton x={60} y={740} w={320} h={100} fill={BLUE} font={applied ? SANS : "Papyrus, Georgia, serif"}>
            View booking
          </UiButton>
        </>
      )}
    >
      <p>
        The words are the same. Size, weight and a shared left edge do the
        sorting. Vignelli once filled an exhibition with work set in just
        four typefaces: Garamond, Bodoni, Century Expanded and Helvetica.
      </p>
    </PrincipleSlide>
  );
}
