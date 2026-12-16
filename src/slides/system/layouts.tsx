"use client";

import { ChevronRight } from "lucide-react";
import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { Avatar, Button, Card, Field, GrayBox } from "@/design-system";
import { Rules } from "./rules";

const courses = [
  { title: "Design principles", text: "Color, type, space and grids." },
  { title: "Design systems", text: "Build a style guide that lasts." },
  { title: "Product design", text: "From personas to a backlog." },
];

function BannerView() {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-ds-border bg-ds-gray px-8 py-10">
        <h2 className="text-[64px] font-bold tracking-[-0.03em]">Learn by making</h2>
        <p className="mt-4 mb-6">Three hands-on courses for product teams.</p>
        <Button kind="solid">Join a course</Button>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-4 p-8">
        {courses.map(({ title, text }) => (
          <Card key={title}>
            <p className="font-bold">{title}</p>
            <p className="mt-1.5">{text}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

function CenteredView() {
  return (
    <div className="grid h-full place-items-center">
      <Card className="w-[340px] p-8">
        <h2 className="mb-6 text-[24px] font-bold">Sign in</h2>
        <div className="flex flex-col gap-4">
          <Field label="Email" type="email" />
          <Field label="Password" type="password" />
          <Button kind="solid">Sign in</Button>
          <Button>Use a sign-in link</Button>
        </div>
      </Card>
    </div>
  );
}

const sessions = [
  ["Color", "Monday, 9:00"],
  ["Typography", "Monday, 11:00"],
  ["White space", "Tuesday, 9:00"],
  ["Hierarchy", "Tuesday, 11:00"],
  ["Grid", "Wednesday, 9:00"],
];

function ListView() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between">
        <h2 className="text-[32px] font-bold">Sessions</h2>
        <Button kind="solid">Add session</Button>
      </div>
      <ul className="mt-6 border border-ds-border">
        {sessions.map(([name, time]) => (
          <li key={name} className="flex items-center gap-4 border-b border-ds-border px-4 py-5 last:border-0">
            <span className="w-52 font-bold">{name}</span>
            <span className="mr-auto">{time}</span>
            <ChevronRight className="size-5" aria-hidden />
          </li>
        ))}
      </ul>
    </div>
  );
}

function DetailsView() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-5 border-b border-ds-border bg-ds-gray p-8">
        <Avatar initials="MO" />
        <div className="mr-auto">
          <h2 className="text-[40px] font-bold tracking-[-0.02em]">Maya Okafor</h2>
          <p className="mt-1.5">Product designer, Lagos</p>
        </div>
        <Button kind="solid">Message</Button>
      </div>
      <div className="grid flex-1 grid-cols-[1fr_220px] gap-8 p-8">
        <div>
          <h3 className="text-[21px] font-bold">About</h3>
          <p className="mt-2">
            Maya leads design for the payments team and runs the weekly critique. Ask her about forms, tables and
            anything with a lot of states.
          </p>
          <h3 className="mt-7 text-[21px] font-bold">Teaching</h3>
          <p className="mt-2">Color, Monday at 9:00</p>
          <p className="mt-1">White space, Tuesday at 9:00</p>
        </div>
        <GrayBox className="self-start">
          <p className="font-bold">Email</p>
          <p className="mb-4">maya@example.com</p>
          <p className="font-bold">Team</p>
          <p className="mb-4">Payments</p>
          <p className="font-bold">Joined</p>
          <p>March 2024</p>
        </GrayBox>
      </div>
    </div>
  );
}

const views = [<BannerView key="banner" />, <CenteredView key="centered" />, <ListView key="list" />, <DetailsView key="details" />];

export function LayoutsSlide() {
  return (
    <SlideFrame
      title="Four layouts cover most pages"
      states={["Banner", "Centered", "List", "Details"]}
      demo={(state) => <Stage>{views[state]}</Stage>}
    >
      <Rules
        items={[
          "Banner: introduce something and lead to one action.",
          "Centered: finish one short task.",
          "List: scan many items and pick one.",
          "Details: a top banner names the item, the page explains it.",
        ]}
      />
    </SlideFrame>
  );
}
