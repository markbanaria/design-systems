"use client";

import { PrincipleSlide } from "@/components/principle-slide";
import { BLUE, Box, QUIET, RED, Text } from "./parts";

const MARGIN = 48;
const GUTTER = 24;
const COL = 164;
const ROW = 183;
const colX = (c: number) => MARGIN + c * (COL + GUTTER);
const rowY = (r: number) => MARGIN + r * (ROW + GUTTER);
const span = (n: number, unit: number) => n * unit + (n - 1) * GUTTER;

const stats = [
  { label: "Visitors", value: "8,204", off: [-18, 20] },
  { label: "Sign-ups", value: "312", off: [14, -22] },
  { label: "Revenue", value: "$9,140", off: [30, 12] },
];
const bars = [150, 210, 180, 290, 250, 340, 390];
const pages = ["Home", "Pricing", "Docs", "Blog"];

export function GridSlide() {
  return (
    <PrincipleSlide
      title="The grid holds the screen together"
      quote="There are infinite kinds of grids, but just one - the most appropriate - for any problem."
      page={40}
      states={["Off the grid", "On the grid"]}
      demoLabel="A dashboard with three figures, a bar chart and a list of pages."
      demo={(applied) => {
        const move = ([x, y]: number[]) => ({ transform: applied ? "translate(0px, 0px)" : `translate(${x}px, ${y}px)` });
        const chartTop = rowY(1);
        const bottom = rowY(3) + ROW;
        return (
          <>
            <Box x={0} y={0} w={1200} h={900} />
            {stats.map(({ label, value, off }, i) => (
              <g key={label} style={move(off)}>
                <Box x={colX(i * 2)} y={rowY(0)} w={span(2, COL)} h={ROW} fill="#eeeeee" />
                <Text x={colX(i * 2) + 24} y={rowY(0) + 52} fill={QUIET}>{label}</Text>
                <Text x={colX(i * 2) + 24} y={rowY(0) + 144} size={76} weight={700}>{value}</Text>
              </g>
            ))}
            <g style={move([24, 26])}>
              <Box x={colX(0)} y={chartTop} w={span(4, COL)} h={span(3, ROW)} fill="#eeeeee" />
              <Text x={colX(0) + 24} y={chartTop + 56} weight={700}>Visitors this week</Text>
              {bars.map((h, i) => (
                <Box key={i} x={colX(0) + 24 + i * 98} y={bottom - 24 - h} w={80} h={h} fill={BLUE} />
              ))}
            </g>
            <g style={move([-16, -14])}>
              <Box x={colX(4)} y={chartTop} w={span(2, COL)} h={span(3, ROW)} fill="#eeeeee" />
              <Text x={colX(4) + 24} y={chartTop + 56} weight={700}>Top pages</Text>
              {pages.map((page, i) => (
                <Text key={page} x={colX(4) + 24} y={chartTop + 140 + i * 70}>{page}</Text>
              ))}
            </g>
            <g fill={RED} style={{ opacity: applied ? 0.14 : 0 }}>
              {Array.from({ length: 24 }, (_, i) => (
                <rect key={i} x={colX(i % 6)} y={rowY(Math.floor(i / 6))} width={COL} height={ROW} />
              ))}
            </g>
          </>
        );
      }}
    >
      <p>
        Six columns and four rows place every card. Shift each one by a few
        pixels and the screen looks careless. Choose the grid to suit the
        content: too fine gives no guidance, too coarse gives no choices.
      </p>
    </PrincipleSlide>
  );
}
