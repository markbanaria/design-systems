"use client";

import { useState } from "react";
import { ArrowUp, Mic, Paperclip, Square } from "lucide-react";
import { SlideFrame } from "@/components/slide-frame";
import { Stage } from "@/components/stage";
import { Button, Choice, ChoiceGroup, ComboInput, Field, GrayBox, IconButton, TextArea } from "@/design-system";
import { Rules } from "./rules";

function TextAndChoice() {
  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-8">
      <Field label="Text" defaultValue="Maya Okafor" hint="A short answer on one line." />
      <TextArea label="Text area" defaultValue="Please leave the package with the front desk." hint="An answer longer than one line." />
      <ChoiceGroup label="Radio buttons: pick one">
        <Choice type="radio" name="delivery" label="Standard" defaultChecked />
        <Choice type="radio" name="delivery" label="Express" />
        <Choice type="radio" name="delivery" label="Collect in store" />
      </ChoiceGroup>
      <ChoiceGroup label="Checkboxes: pick any">
        <Choice type="checkbox" label="Email" defaultChecked />
        <Choice type="checkbox" label="Text message" defaultChecked />
        <Choice type="checkbox" label="Phone call" />
      </ChoiceGroup>
    </div>
  );
}

function DateAndMedia() {
  const [recording, setRecording] = useState(false);
  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-10">
      <Field label="Date" type="date" defaultValue="2027-03-14" hint="Opens the device's date picker." />
      <Field label="Time" type="time" defaultValue="09:30" hint="Opens the device's time picker." />
      <Field label="File" type="file" accept=".pdf,.png" hint="PDF or PNG, up to 10 MB." />
      <div>
        <p className="mb-1.5 font-bold">Audio</p>
        <Button kind="neutral" onClick={() => setRecording(!recording)}>
          {recording ? <Square /> : <Mic />}
          {recording ? "Stop" : "Record"}
        </Button>
        <p className="mt-1.5" aria-live="polite">{recording ? "Recording (demo only)" : "Offer a file upload as well."}</p>
      </div>
    </div>
  );
}

function Chat() {
  return (
    <div className="flex flex-1 flex-col">
      <GrayBox className="max-w-[380px] self-end">Can I move my Friday booking to Saturday?</GrayBox>
      <p className="mt-5 max-w-[420px]">Yes. Saturday has tables at 18:30 and 20:00. Which one would you like?</p>
      <div className="mt-auto">
        <ComboInput
          id="chat-message"
          label="Message"
          defaultValue="20:00, please."
          actions={
            <>
              <IconButton label="Attach a file"><Paperclip className="size-5" /></IconButton>
              <IconButton label="Record a voice message"><Mic className="size-5" /></IconButton>
            </>
          }
          send={<IconButton label="Send"><ArrowUp className="size-5" /></IconButton>}
        />
      </div>
    </div>
  );
}

const views = [
  { title: "Text and choices", content: <TextAndChoice /> },
  { title: "Dates and media", content: <DateAndMedia /> },
  { title: "Chat", content: <Chat /> },
];

export function InputTypesSlide() {
  return (
    <SlideFrame
      title="Match the input to the answer"
      states={views.map((view) => view.title)}
      demo={(state) => (
        <Stage>
          <div key={state} className="flex h-full flex-col p-8">
            <h2 className="mb-6 text-[32px] font-bold">{views[state].title}</h2>
            {views[state].content}
          </div>
        </Stage>
      )}
    >
      <Rules
        items={[
          "Pick the type that makes the answer easiest to give.",
          "Use radio buttons to pick one, checkboxes to pick any.",
          "Date and time use the device’s own pickers.",
          "A combo input puts text, files and voice in one box, as in a chatbot.",
        ]}
      />
    </SlideFrame>
  );
}
