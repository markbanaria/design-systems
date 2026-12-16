"use client";

import { PrincipleSlide } from "@/components/principle-slide";
import { Box, INK, LINE, QUIET, Text, YELLOW } from "./parts";

const PHI = (1 + Math.sqrt(5)) / 2;
const WIDTH = 1200;
const TOP = 90;

const messages = [
  { from: "Maya", subject: "Team offsite" },
  { from: "Jonas", subject: "Budget review" },
  { from: "Priya", subject: "New logo files" },
  { from: "Tom", subject: "Lunch on Friday" },
];

export function GoldenRatioSlide() {
  return (
    <PrincipleSlide
      title="The golden ratio gives one side the lead"
      quote="Proportions are always leading to other nice proportions."
      page={36}
      states={["Half and half", "Golden, 1:1.618"]}
      demoLabel="An inbox with a message list beside an open message."
      demo={(applied) => {
        const split = applied ? WIDTH / (1 + PHI) : WIDTH / 2;
        const detail = WIDTH - split;
        const imageWidth = detail - 80;
        return (
          <>
            <Box x={0} y={TOP} w={WIDTH} h={900 - TOP} />
            <Box x={0} y={TOP - 14} w={split - 6} h={4} fill={INK} />
            <Box x={split + 6} y={TOP - 14} w={detail - 6} h={4} fill={INK} />
            <Text x={0} y={52} size={40} weight={700}>1</Text>
            <Text x={split + 6} y={52} size={40} weight={700}>{applied ? "1.618" : "1"}</Text>

            <Box x={0} y={TOP} w={split} h={150} fill="#eeeeee" />
            {messages.map(({ from, subject }, i) => (
              <g key={from}>
                <Text x={40} y={TOP + 66 + i * 150} weight={700}>{from}</Text>
                <Text x={40} y={TOP + 112 + i * 150} fill={QUIET}>{subject}</Text>
                <Box x={0} y={TOP + 150 + i * 150} w={split} h={2} fill={LINE} />
              </g>
            ))}
            <Box x={split} y={TOP} w={2} h={900 - TOP} fill={LINE} />

            <Text x={split + 40} y={TOP + 90} size={60} weight={700}>Team offsite</Text>
            <Box x={split + 40} y={TOP + 130} w={imageWidth} h={imageWidth / PHI} fill={YELLOW} />
            <Text x={split + 40} y={TOP + 630}>We booked the lake house for</Text>
            <Text x={split + 40} y={TOP + 678}>May. Add your travel dates by</Text>
            <Text x={split + 40} y={TOP + 726}>Friday, please.</Text>
          </>
        );
      }}
    >
      <p>
        Equal halves compete. At 1:1.618 the message leads and the list
        supports it. Treat the ratio as a starting point, then let the content
        decide.
      </p>
      <p className="mt-4">
        The Canon calls A-series paper golden. It isn’t: A4 is 1:1.414, the
        square root of 2.
      </p>
    </PrincipleSlide>
  );
}
