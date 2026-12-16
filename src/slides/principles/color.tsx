"use client";

import { PrincipleSlide } from "@/components/principle-slide";
import { BLUE, Box, INK, LINE, QUIET, RED, Text, UiButton } from "./parts";

const rows = [
  { name: "Acme Studio", date: "Due 28 March", total: "$1,200", status: "Sent", loud: ["#ffd3cf", "#7a1fa2", "#00897b"] },
  { name: "Birch & Co", date: "Due 2 April", total: "$480", status: "Sent", loud: ["#cfe2ff", "#c2185b", "#f57c00"] },
  { name: "Corvo Labs", date: "Due 1 March", total: "$2,950", status: "Overdue", loud: ["#fff0a8", "#00695c", "#3949ab"] },
  { name: "Delta Works", date: "Due 9 April", total: "$760", status: "Sent", loud: ["#d2f4da", "#d84315", "#8e24aa"] },
];

export function ColorSlide() {
  return (
    <PrincipleSlide
      title="Color carries meaning"
      quote="Most of the time we use color as a Signifier, or as an Identifier."
      page={78}
      states={["Color everywhere", "Color with a job"]}
      demoLabel="A list of four invoices, one of them overdue."
      demo={(applied) => (
        <>
          <Box x={0} y={0} w={1200} h={900} />
          <Box x={0} y={0} w={1200} h={180} fill={applied ? "#fff" : "#ffb300"} />
          <Text x={60} y={118} size={76} weight={700} fill={applied ? INK : "#6a1b9a"}>Invoices</Text>
          <UiButton x={860} y={50} w={280} h={84} fill={applied ? BLUE : "#43a047"}>New invoice</UiButton>
          {rows.map(({ name, date, total, status, loud }, i) => {
            const y = 180 + i * 170;
            const overdue = status === "Overdue";
            return (
              <g key={name}>
                <Box x={0} y={y} w={1200} h={i === rows.length - 1 ? 210 : 170} fill={applied ? "#fff" : loud[0]} />
                <Box x={60} y={y} w={1080} h={2} fill={applied ? LINE : "transparent"} />
                <Text x={60} y={y + 78} size={40} weight={700} fill={applied ? INK : loud[1]}>{name}</Text>
                <Text x={60} y={y + 126} fill={applied ? QUIET : loud[2]}>{date}</Text>
                <Box x={620} y={y + 52} w={190} h={64} fill={applied ? (overdue ? RED : "#fff") : loud[2]} />
                <Text x={644} y={y + 96} weight={overdue || !applied ? 700 : 400} fill={applied && !overdue ? QUIET : "#fff"}>{status}</Text>
                <Text x={1140} y={y + 98} size={40} end fill={applied ? INK : loud[1]}>{total}</Text>
              </g>
            );
          })}
        </>
      )}
    >
      <p>
        Which invoice needs attention? Red marks the problem, blue marks the
        main action, and everything else stays neutral. The label still says
        “Overdue” for anyone who can’t see the red.
      </p>
    </PrincipleSlide>
  );
}
