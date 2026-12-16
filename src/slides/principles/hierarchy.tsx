"use client";

import { PrincipleSlide } from "@/components/principle-slide";
import { BLUE, Box, INK, LINE, QUIET, Text, UiButton } from "./parts";

export function HierarchySlide() {
  return (
    <PrincipleSlide
      title="Hierarchy shows what matters first"
      quote="Our first rule is to stick to one or two type sizes at the most."
      page={72}
      states={["Flat", "Ranked"]}
      demoLabel="An order status screen with three actions."
      demo={(applied) => {
        const other = applied ? { fill: "#fff", ink: INK } : { fill: "#dedede", ink: INK };
        return (
          <>
            <Box x={0} y={0} w={1200} h={900} />
            <Text x={60} y={applied ? 350 : 150} size={40} fill={applied ? QUIET : INK}>Order 48213</Text>
            <Text x={60} y={applied ? 410 : 220} size={40} fill={applied ? QUIET : INK}>2 items, $64.00</Text>
            <Text x={60} y={applied ? 220 : 290} size={applied ? 122 : 40} weight={applied ? 700 : 400}>Arriving Thursday</Text>
            <Box x={60} y={680} w={1080} h={2} fill={LINE} />
            <UiButton x={60} y={740} w={340} h={100} fill={applied ? BLUE : other.fill} ink={applied ? "#fff" : INK}>Track package</UiButton>
            <UiButton x={430} y={740} w={340} h={100} {...other}>Change address</UiButton>
            <UiButton x={800} y={740} w={340} h={100} {...other}>Cancel order</UiButton>
          </>
        );
      }}
    >
      <p>
        People open this screen to ask when the order arrives. Put that answer
        first and largest, then give one action more weight than the rest. Two
        type sizes are enough.
      </p>
    </PrincipleSlide>
  );
}
